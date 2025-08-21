import axios, { AxiosError } from "axios";
import { Request, Response } from "express";
import cheerio from 'cheerio';
import fs from "fs";
import fsPromises from 'fs/promises';
import path, { join } from "path";
import { _generateRandomFolderName } from "@/utils/random-generate";
import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";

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
            const existingCar = await connection.getRepository(Cars).findOne({ where: { vin: result.toUpperCase()} });
            
            console.log(result);
            // Skip if a car with the same vin already exists
            if (existingCar) {
                console.log(`Skipping car with vin ${result} as it already exists.`);
                continue;
            }
            
            const response = await axios.get(`https://www.car-vin-photos.com/vin/${result}`);
           
            const $ = cheerio.load(response.data);
  
            // Select all the img elements
            const imgElements = $('.fotorama img');
            
            // Get the src value of each img element
            const imgSrcs: string[] = [];
            imgElements.each((index, element) => {
                imgSrcs.push($(element).attr('src') as string);
            });
            
            if(imgSrcs.length === 0){
                console.log('No image found');
                continue;
            }
            // Select the table with the specified class name
            const table = $('.table.table-sm.table-bordered.table-striped');
            

            // Get the table header
            const tableHeader = table.find('thead th i');

            // Get the table body
            const tableBody = table.find('tbody tr');

            const nameCar = $('div.pb-5 div.container:first-child div.row div h1').text().trim();
            console.log(nameCar);

            // Initialize an empty array to store the key-value pairs
            const tableData: any = [];

            // Loop over the rows in the table body
            tableBody.each((index, row) => {
                // Get the first cell in the row
                const key = $(row).find('td').text().trim();

                // Get the second cell in the row
                const value = $(row).find('th').text().trim();

                // Add the key-value pair to the array
                tableData.push({
                    [key]: value
                });
            });

                console.log(tableData);
            const folderName = _generateRandomFolderName();
            const folderPath = join("public/images", folderName);
            const imgArray: string[] = [];



            await fsPromises.mkdir(folderPath, { recursive: true });
            let count = 0;
            for (const imgSrc of imgSrcs) {

                try {
                    const imageUrl = `${imgSrc}`;
                    const response = await axios.get(imageUrl, { responseType: "arraybuffer" })


                    const filename = `${result}_${count + 1}.jpg`;
                    const filePath = `${folderPath}/${filename}`;


                    await fsPromises.writeFile(filePath, Buffer.from(response.data));
                    count++;
                    imgArray.push(`public/images/${folderName}/${filename}`)

                } catch (err: AxiosError | any) {
                    console.log("skipping  because:", err.message);
                    continue;
                }

            }
            if (imgArray.length === 0) {
                console.log(`Skipping car with vin ${tableData?.[0].VIN} ,because car images not exists`);
                try {

                    await fsPromises.unlink(folderPath)
                } catch (err) {
                    continue;
                }
                continue;
            } else {
                console.log("images downloaded successfully")
            }

         
          
            const newCars = connection.getRepository(Cars).create({
                name: nameCar,
                vin: result.toUpperCase(),
                lot: `0-${tableData?.[0]?.['Lot Id']}`,
                odometer_to_string: tableData?.[2].Odometer,
                cylinder: tableData?.[12]?.Cylinders,
                primary_damage:  tableData?.[19]?.["Damage Primary"],
                secondary_damage: tableData?.[20]?.["Damage Secondary"],
                start_code: tableData?.[21]?.Status,
                key_type: tableData?.[22].Keys,
                fuel_type: tableData?.[24].Fuel,
                engine: tableData?.[25].Engine,
                drive_type: tableData?.[28]?.['Drive'],
                transmission: tableData?.[29].Transmission,
                imgUrls: imgArray
            });
            // Save each car entity to the database
            await connection.getRepository(Cars).save(newCars);


            console.log(`!done ${result}`);
        }

        res.status(200).json("!done all cars fetched successfully");

    } catch (error) {
        res.status(500).json(error);
    }


}

export default newFetch;