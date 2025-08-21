import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import axios, { Axios, AxiosError } from "axios";
import cheerio from 'cheerio';
import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import https from "https";
 
async function newFetch(req: Request, res: Response) {
    try {
        const connection = await getDBConnection();
        const filePath = path.join('filename.txt'); // Adjust the path as per your file structure

        // Read the content of the text file
        const content = fs.readFileSync(filePath, 'utf-8');
        // Remove empty strings from the array
            const cleanedArray =content.split(/\r?\n/).filter(Boolean);  

 
        for (const result of cleanedArray) {
            try {
                const existingCar = await connection.getRepository(Cars).findOne({ where: { vin: result.toUpperCase() } });

                // Skip if a car with the same vin already exists
                if (existingCar) {
                   
                    continue; 
                }
                  
                  // At request level
                  const agent = new https.Agent({  
                    rejectUnauthorized: false
                  });
                 const response = await  axios.get(`https://vins.doctor/lots/2023_gmc_terrain_${result.toUpperCase()}`, { httpsAgent: agent   });
         
                const $ = cheerio.load(response.data);
                const parentDivImg = $('.owl-carousel.car-page-carousel.owl-theme');

                // Initialize an empty array to store the image sources
                const imageSources: string[] | any = [];

                // Loop over each child div within the parent div
                parentDivImg.children('.item.car-img-wrap').each((index, div) => {
                    // Find the img element within the current div and get its src attribute
                    const src = $(div).find('img').attr('src');

                    // Add the src to the array
                    imageSources.push(src as any);
                });



                if (imageSources.length === 0 || imageSources.length < 3) {
           
                    continue;
                }
                // Initialize an empty array to store the key-value pairs
                const parentDiv = $('.row.row-gap-4');

                // Initialize an empty array to store the key-value pairs
                const divData: any = [];

                // Loop over each child div within the parent div
                parentDiv.children('.col-6').each((index, div) => {
                    // Get the key from the div with class "car-page-name"
                    const key = $(div).find('.car-page-name').text().trim();

                    // Get the value from the div with class "car-page-value"
                    const value = $(div).find('.car-page-value').text().trim();

                    // Add the key-value pair to the array
                    divData.push({
                        [key]: value
                    });
                });

                const divDateParts = divData?.[14]?.Date.split('.'); // Splitting the date string by '.' to get day, month, and year
                // Parsing the date parts into a JavaScript Date object
                const divDateObject = new Date(`${divDateParts[2]}-${divDateParts[1]}-${divDateParts[0]}`);

                // Creating a cutoffDate object representing January 1, 2022
                const cutoffDate = new Date('2022-01-01');

                if (divDateObject < cutoffDate || divData?.[9]?.Year < "2013") {
                   
                    continue;
                }



                // Select the table with the specified class name
                const nameCar = $('.car-page-title').text().trim();

                const priceText = $('.car-page-bid').text().trim();
                const price = priceText?.replace(/[^\d]/g, '');


                const newCars = connection.getRepository(Cars).create({ 
                    name: nameCar?.replace(/\s/g, " "),
                    vin: result.toUpperCase(),
                    tag: `${nameCar}-${result.toUpperCase()}`,
                    lot: `0-${divData?.[0]?.['Lot number']}`,
                    odometer_to_string: divData?.[1]?.Mileage,
                    final_bid_formatted: price ?? null,
                    primary_damage: divData?.[4]?.["Primary damage"],
                    secondary_damage: divData?.[5]?.["Secondary damage"],
                    key_type: divData?.[6]?.Key,
                    fuel_type: divData?.[7]?.['Fuel Type'],
                    transmission: divData?.[8]?.Transmission,
                    engine: divData?.[11]?.Engine,
                    prebid_close_time: divDateObject?.toString() ?? null,
                    imgUrls: imageSources,
                });
                // Save each car entity to the database
                await connection.getRepository(Cars).save(newCars);


                console.log(`!done  ${divData?.[9]?.Year} - ${result} - ${divDateObject}`);
            } catch (err:AxiosError|any) {
                console.log("Error fetching  with status: " + err?.response?.status);
                continue;
            }
        }

        res.status(200).json({ message: "!done all cars fetched successfully" });

    } catch (error : AxiosError | any) {
        console.log("Error fetching  with status: " + error?.response?.status);
        res.status(500).json(error);  
    }


}

export default newFetch;