import { _generateRandomFolderName } from "@/utils/random-generate";
import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { join } from "path";
import * as fs from 'fs/promises';
import request from "request";
import { promisify } from "util";
import { NextApiResponse } from "next";
import { Request } from "express";
import axios, { AxiosError } from "axios";


const promiseRequest = promisify(request);

type propDataType = {
    page: number;
    yearFrom?: number;
    yearTo?: number;
}


async function fetch(
    req: Request,
    res: NextApiResponse
) {
    const { page } = req.query;
    const cutoffDate = new Date('2022-01-01');
    const url = `https://bid.cars/app/search/archived/request?search-type=filters&type=Automobile&make=All&model=All&year-from=2016&year-to=2025&page=${page}`;

    // request options
    var options = {
        method: 'GET',
        url: 'https://api.ujeebu.com/scrape',
        qs: {
            'js': "true",
            'proxy_type': "advanced",
            'response_type': "html",
            'url': url,
            'extra_header_active': "true",
            'extra_cookie_active': "true",
            'window_width': "1920",
            'window_height': "1080",
            'device': "desktop"
        },
        'headers': {
            'ApiKey': "L48lEko3JFOduHoTOg5EMAZYEsdQwe2A"
        },
    };

    const response = await promiseRequest(options);
    const jsonStartIndex = response.body.indexOf('[');
    const jsonEndIndex = response.body.indexOf(']');
    const jsonData = response.body.substring(jsonStartIndex, jsonEndIndex + 1);
    const parsedData = JSON.parse(jsonData);

    const connection = await getDBConnection();
    for (const carData of parsedData) {


        const existingCar = await connection.getRepository(Cars).findOne({ where: { vin: carData.vin } });

        // Skip if a car with the same vin already exists
        if (existingCar) {
            console.log(`Skipping car with vin ${carData.vin} as it already exists.`);
            continue;
        }

        const prebidCloseTime = new Date(carData.prebid_close_time);
        if (prebidCloseTime < cutoffDate) {
            console.log(`Skipping car with vin ${carData.vin} as prebid_close_time is earlier than 2022.`);
            continue;
        }

        console.log(`start fetching ${carData.tag}, ${carData.lot} ,${carData.prebid_close_time}`)

        const folderName = _generateRandomFolderName();
        const folderPath = join("public/images", folderName);

        // Ensure the folder exists
        const imgArray: string[] = [];

        if (carData.lot.startsWith("0-")) {
            await fs.mkdir(folderPath, { recursive: true });
            for (let i = 1; i < 11; i++) {

                try {

                    const base_url = `https://pluto.bid.car/${carData.lot}/${carData.tag}-${i}.jpg`;


                    const response = await axios.get(base_url, { responseType: "arraybuffer", headers: { 'Content-Type': 'image/apng' } })

                    const filename = `${carData.tag}_${i}.jpg`;
                    const filePath = `${folderPath}/${filename}`;


                    await fs.writeFile(filePath, Buffer.from(response.data));
                    imgArray.push(`public/images/${folderName}/${filename}`)
                } catch (err: AxiosError | any) {
                    console.log("skipping  because:", err.message);
                    continue;
                }

            }



            if (imgArray.length === 0) {
                console.log(`Skipping car with vin ${carData.vin} ,because car images not exists`);
                try {

                    await fs.unlink(folderPath)
                } catch (err) {
                    continue;
                }
                continue;
            } else {
                console.log("images downloaded successfully")
            }


            const newCars =  connection.getRepository(Cars).create({
                    ...carData,
                    imgUrls: imgArray 
                });
       
            
            // Save each car entity to the database
            await connection.getRepository(Cars).save(newCars);

            console.log(`!done ${carData.tag}, ${carData.lot}`)

        }

    }
}

export default fetch;