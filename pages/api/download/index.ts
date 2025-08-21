import { getDBConnection } from '@/db';
import { NextApiRequest, NextApiResponse } from 'next';
import { Cars } from "@/db/entity/Product";
import { createObjectCsvWriter } from 'csv-writer';
import { Request, Response } from 'express';
import { Readable } from 'stream';
export default async function handler(req: Request, res: Response) {
    try {
        // Create database connection
        const connection = await getDBConnection();

        // Fetch cars data from the database
        const [cars] = await connection.getRepository(Cars).findAndCount({
            take: 10
        });



        const filteredCars = cars.filter(car => !car.folder_name);

        // Create a new array without the createdAt and folder_name fields
        


        // // Convert cars data to CSV format
        // const csvDataMap = cars.map(car => ({
        //     id: car?.id,
        //     vin:car?.vin,
        //     name:car?.name,
        //     lot:car?.lot,
        //     tag:car?.tag,
        //     body_style: car?.body_style,
        //     primary_damage: car?.primary_damage,
        //     secondary_damage:car?.secondary_damage,
        //     odometer_to_string: car?.odometer_to_string,
        //     cylinder: car?.cylinder,
        //     final_bid_formatted: car?.final_bid_formatted,
        //     transmission:car?.transmission,
        //     fuel_type: car?.fuel_type,
        //     key_type: car?.key_type,
        //     engine: car?.engine,
        //     makes: car?.makes,
        //     model: car?.model,
        //     imgUrls: car?.imgUrls,
        //     // Add other columns as needed
        // }));

        // const csvStringifier = createObjectCsvStringifier({
        //     header: [
        //         { id: 'id', title: 'ID' },
        //         { id: 'vin', title: 'VIN' },
        //         { id: 'name', title: 'Name' },
        //         { id: 'lot', title: 'Lot' },
        //         { id: 'tag', title: 'Tag' },
        //         { id: 'body_style', title: 'Body Style' },
        //         { id: 'primary_damage', title: 'Primary Damage' },
        //         { id: 'secondary_damage', title: 'Secondary Damage' },
        //         { id: 'odometer_to_string', title: 'Odometer' },
        //         { id: 'cylinder', title: 'Cylinder' },
        //         { id: 'final_bid_formatted', title: 'Final Bid' },
        //         { id: 'transmission', title: 'Transmission' },
        //         { id: 'fuel_type', title: 'Fuel Type' },
        //         { id: 'key_type', title: 'Key Type' },
        //         { id: 'engine', title: 'Engine' },
        //         { id: 'makes', title: 'Makes' },
        //         { id: 'model', title: 'Model' },
        //         { id: 'imgUrls', title: 'Image URLs' },
        //         // Add other columns as needed
        //     ]
        // });
        // const csvData = csvStringifier.stringifyRecords(csvDataMap);

        // Create a new array without the createdAt field
        const processedCars = filteredCars.map(car => ({
                id: car?.id,
                vin:car?.vin,
                name:car?.name,
                lot:car?.lot,
                tag:car?.tag,
                body_style: car?.body_style,
                primary_damage: car?.primary_damage,
                secondary_damage:car?.secondary_damage,
                odometer_to_string: car?.odometer_to_string,
                cylinder: car?.cylinder,
                final_bid_formatted: car?.final_bid_formatted,
                transmission:car?.transmission,
                fuel_type: car?.fuel_type,
                key_type: car?.key_type,
                engine: car?.engine,
                makes: car?.makes,
                model: car?.model,
                imgUrls: car?.imgUrls,
            }));

        // Create CSV writer
        const csvWriter = createObjectCsvWriter({
            path: 'cars_db.csv',
            header: Object.keys(processedCars[0]).map(column => ({ id: column, title: column }))
        });

        await csvWriter.writeRecords(processedCars);


        // Write CSV data to response
        res.setHeader('Content-Disposition', 'attachment; filename=cars_db.csv');
        res.setHeader('Content-Type', 'text/csv');
        // Send the CSV data as the response
        res.status(200).json(csvWriter)
    } catch (error) {
        console.error('Error exporting cars:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}