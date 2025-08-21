import axios, { AxiosError } from "axios";
import { Request, Response } from "express";
import cheerio from 'cheerio';
import fs from "fs";
import fsPromises from 'fs/promises';
import path, { join } from "path";
import { _generateRandomFolderName } from "@/utils/random-generate";
import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { Test } from "@/db/entity/Test";

async function newFetch(req: Request, res: Response) {

    try {
      
        const connection = await getDBConnection();

        const filePath = path.join('filename.txt'); // Adjust the path as per your file structure
         
        // Read the content of the text file
        const content = fs.readFileSync(filePath, 'utf-8');

         
        const dataArray = content.split(' ');

        // Remove empty strings from the array
        const cleanedArray = dataArray.filter(item => item !== '');

        // Log or return the array
        for (const result of cleanedArray) {


            try{
            const existingCar = await connection.getRepository(Cars).findOne({ where: { vin: result.toUpperCase()} });
            
            console.log(result);
            // Skip if a car with the same vin already exists
            if (existingCar) {
                console.log(`Skipping car with vin ${result} as it already exists.`);
                continue;
            }
            
            const response = await axios.get(`https://vins.doctor/lots/2023_gmc_terrain_${result.toUpperCase()}`);
           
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
            
           
        
            if(imageSources.length === 0){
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
               
            // const folderName = _generateRandomFolderName();
            // const folderPath = join("public/images", folderName);
            // const imgArray: string[] = [];
            // await fsPromises.mkdir(folderPath, { recursive: true });
            // let count = 0;
            // for (const imgSrc of imgSrcs) {

            //     try {
            //         const imageUrl = `${imgSrc}`;
            //         const response = await axios.get(imageUrl, { responseType: "arraybuffer" })


            //         const filename = `${result}_${count + 1}.jpg`;
            //         const filePath = `${folderPath}/${filename}`;


            //         await fsPromises.writeFile(filePath, Buffer.from(response.data));
            //         count++;
            //         imgArray.push(`public/images/${folderName}/${filename}`)

            //     } catch (err: AxiosError | any) {
            //         console.log("skipping  because:", err.message);
            //         continue;
            //     }

            // }
            // if (imgArray.length === 0) {
            //     console.log(`Skipping car with vin ${divData?.[0].VIN} ,because car images not exists`);
            //     try {

            //         await fsPromises.unlink(folderPath)
            //     } catch (err) {
            //         continue;
            //     }
            //     continue;
            // } else {
            //     console.log("images downloaded successfully")
            // }

         
          
            const newCars = connection.getRepository(Cars).create({
                name: nameCar,
                vin: result.toUpperCase(),
                tag:`${nameCar}-${result.toUpperCase()}`,
                lot: `0-${divData?.[0]?.['Lot number']}`,
                odometer_to_string: divData?.[1]?.Mileage,
                primary_damage:  divData?.[4]?.["Primary damage"],
                secondary_damage: divData?.[5]?.["Secondary damage"],
                key_type: divData?.[6]?.Key,
                fuel_type: divData?.[7]?.['Fuel Type'],
                transmission: divData?.[8]?.Transmission,
                engine: divData?.[11]?.Engine,
                imgUrls: imageSources,
            });
            // Save each car entity to the database
            await connection.getRepository(Cars).save(newCars);


            console.log(`!done ${result}`);
         } catch(err){
            console.log(err);
               continue;
            }
        }

        res.status(200).json("!done all cars fetched successfully");

    } catch (error) {
        res.status(500).json(error);
    }


}

export default newFetch;