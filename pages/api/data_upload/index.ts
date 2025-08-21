import { getDBConnection } from "@/db";
import csv from "csv-parser";
import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { Cars } from "./../../../db/entity/Product"; // Adjust the path as necessary


const CHUNK_SIZE = 2500; // Number of records to insert per batch

async function dataUpload(req: Request, res: Response) {
    try {
        const connection = await getDBConnection();
        const carsRepository = connection.getRepository(Cars);

        const csvFilePath = path.join("cars.csv");

        const carsToInsert: any[] = [];
        let chunkCount = 0;
        let totalInserted = 0;



        fs.createReadStream(csvFilePath)
            .pipe(csv())
            .on("data", async (row) => {
                const {
                    name,
                    tag,
                    lot,
                    vin,
                    body_style,
                    engine,
                    fuel_type,
                    cylinder,
                    odometer_to_string,
                    imgUrls,
                    prebid_close_time,
                    secondary_damage,
                    final_bid_formatted,
                    start_code,
                    transmission,
                    drive_type,
                    key_type,
                    primary_damage,
                } = row;
                let imgUrlsArray: string[] = [];
                try {
                    imgUrlsArray = imgUrls.replace(/[{}]/g, '').split(',').map((url:any)=> url.trim());
                } catch (err) {
                    console.error("Error parsing imgUrls:", err);
                }
               
                carsToInsert.push({
                    name: name ,
                    tag: tag ,
                    lot: lot ,
                    vin: vin,
                    body_style: body_style ,
                    primary_damage: primary_damage ,
                    secondary_damage: secondary_damage ,
                    odometer_to_string: odometer_to_string ,
                    start_code: start_code ,
                    cylinder: cylinder ,
                    drive_type: drive_type ,
                    prebid_close_time: prebid_close_time ,
                    final_bid_formatted: final_bid_formatted ,
                    transmission: transmission ,
                    fuel_type: fuel_type,
                    key_type: key_type ,
                    engine: engine ,
                    imgUrls:imgUrlsArray,
                });

          
                if (carsToInsert.length === CHUNK_SIZE) {
                    await connection
                        .createQueryBuilder()
                        .insert()
                        .into(Cars)
                        .values(carsToInsert)
                        .orIgnore() // Prevent errors for duplicate entries
                        .execute()
                        .then(() => {
                            totalInserted += carsToInsert.length;
                            console.log(`Inserted ${totalInserted} records so far`);
                            carsToInsert.length = 0; // Clear the array for the next batch
                            chunkCount++;
                        })
                        .catch((err) => {
                            console.log("Batch size:", carsToInsert.length);
                            console.log("Sample record:", carsToInsert[0]);
                            // console.error("Error inserting cars:", err);
                            res.status(500).json("Internal Server Error"+  err);
                        });
                }
            })
            .on("end", async () => {

                console.log(carsToInsert.length)
                if (carsToInsert.length > 0) {
                    // Insert any remaining records that didn't fill a complete chunk
                    try {
                        await connection
                            .createQueryBuilder()
                            .insert()
                            .into(Cars)
                            .values(carsToInsert)
                            .orIgnore()
                            .execute();

                        totalInserted += carsToInsert.length;
                        console.log(`Inserted ${totalInserted} records`);
                        res.status(200).json("Response Ok: 200");
                    } catch (err:any) {
                        console.log("Batch size:", carsToInsert.length);
                        console.log("Sample record:", carsToInsert[0]);
                        res.status(500).json({ message: "Internal Server Error", error: err.message });
                    }
                } else {
                    res.status(200).json("Response Ok: 200");
                }
            })
            .on("error", (err) => {
                console.error("Error reading CSV file:", err);
                res.status(500).json("Internal Server Error");
            });
    } catch (err) {
        console.error("Database connection error:", err);
        res.status(500).json("Internal Server Error");
    }
}

export default dataUpload;