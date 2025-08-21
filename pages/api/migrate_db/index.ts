import { getDBConnection, getDBConnection2 } from "@/db";
import { Cars } from "@/db/entity/Product";
import { Request, Response } from "express";

async function migrateDB(req: Request, res: Response) {
    try {
        const sourceDB = await getDBConnection();
        const targetDB = await getDBConnection2();
        const carsRepo = sourceDB.getRepository(Cars);
        const pageSize = 1000;
        let page = req.query.page ? parseInt(req.query.page as string) : 1;
        let totalRecordsTransferred = 0;



        while (true) {
            // Fetch rows based on the current page
            const carsData = await carsRepo.find({
                order: { id: "DESC" },
                skip: (page - 1) * pageSize,
                take: pageSize,

            });

            if (carsData.length === 0) {
                break; // No more rows to fetch, exit the loop
            }

            // Bulk insert the fetched rows into the target database
            await targetDB.createQueryBuilder()
                .insert()
                .into(Cars)
                .values(carsData)
                .orIgnore()
                .execute();

            totalRecordsTransferred += carsData.length;
            console.log(`Page ${page} transferred ${carsData.length} rows.`);
            page++; // Move to the next page
        }



        res.status(200).send(`Data migration completed successfully. ${totalRecordsTransferred} records transferred.`);
    } catch (error) {
        console.error("Error during data migration:", error);
        res.status(500).send("Data migration failed.");
    }
}

export default migrateDB;