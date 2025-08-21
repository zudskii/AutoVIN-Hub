import axios, { AxiosError } from "axios";
import { Request, Response } from "express";
import cheerio from 'cheerio';
import { _generateRandomFolderName } from "@/utils/random-generate";
import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { promisify } from "util";
import request from "request";

const promiseRequest = promisify(request);
async function newFetch(req: Request, res: Response) {

    const { pagefrom, pageto }: { pagefrom?: number, pageto?: number } = req.query;
    if (!pagefrom || !pageto) {
        res.status(400).json("start page number or end page number  is missing ");
        return;
    }
    const cutoffDate = new Date('2022-01-01');

     console.log(pagefrom, pageto)


    try {
        for (let page = pagefrom; page <= pageto; page++) {
            const connection = await getDBConnection();
            const url = `https://bid.cars/app/search/archived/request?search-type=filters&type=Automobile&make=BMW&model=7+series&year-from=2016&year-to=2025&order-by=yearDesc&page=${page}`;
           console.log(url) 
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
                    'ApiKey': "fYR561MyjBX0DvfdADzvCBNqwfjWZVyU"
                },
            };

            const response = await promiseRequest(options);
            const jsonStartIndex = response.body.indexOf('[');
            const jsonEndIndex = response.body.indexOf(']');
            const jsonData = response.body.substring(jsonStartIndex, jsonEndIndex + 1);
            const parsedData = JSON.parse(jsonData);
            
            // Log or return the array
            for (const result of parsedData) {

               console.log(result?.vin)
                try {
                    const existingCar = await connection.getRepository(Cars).findOne({ where: { vin: result?.vin?.toUpperCase() } });

                    // Skip if a car with the same vin already exists
                    if (existingCar) {
                        console.log(`Skipping car with vin ${result?.tag} as it already exists.`);
                        continue;
                    }
                    console.log(`Processing car with vin ${result?.vin?.toUpperCase()}`);
                      
                    const prebidCloseTime = new Date(result?.prebid_close_time);
                    if (prebidCloseTime < cutoffDate) {
                        console.log(`Skipping car with vin ${result?.vin} as prebid_close_time is earlier than 2022.`);
                        continue;
                    }
        
                    const response = await axios.get(`https://vins.doctor/lots/2023_gmc_terrain_${result?.vin?.toUpperCase()}`);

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



                    if (imageSources.length === 0) {
                        console.log('No image found');
                        continue;
                    }
                    // Select the table with the specified class name
                    const nameCar = $('.car-page-title').text().trim();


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

                    const newCars = connection.getRepository(Cars).create({
                        name: nameCar,
                        vin: result?.vin?.toUpperCase(),
                        tag: result?.tag,
                        lot: result?.lot,
                        odometer_to_string: divData?.[1]?.Mileage,
                        primary_damage: result?.primary_damage,
                        secondary_damage: divData?.[5]?.["Secondary damage"],
                        key_type: divData?.[6]?.Key,
                        fuel_type: divData?.[7]?.['Fuel Type'],
                        transmission: divData?.[8]?.Transmission,
                        engine: divData?.[11]?.Engine,
                        imgUrls: imageSources,
                    });
                    // Save each car entity to the database
                    await connection.getRepository(Cars).save(newCars);


                    console.log(`!done ${result?.tag} fetched successfully`);
                } catch (err) {
                    console.log(err);
                    continue;
                }
            }

            res.status(200).json("!done all cars fetched successfully");
        }
    } catch (error) {
        res.status(500).json(error);
    }


}

export default newFetch;