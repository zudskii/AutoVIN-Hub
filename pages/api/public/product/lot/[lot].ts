import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { Request } from "express";
import { NextApiResponse } from "next";

async function lot(req: Request, res: NextApiResponse) {

    const lot = req.query?.lot

    try {
        const connection = await getDBConnection();

        const productId = await connection.getRepository(Cars)
            .createQueryBuilder('cars')
            .select(['cars.id', 'cars.vin', 'cars.lot', 'cars.folder_name', 'cars.primary_damage', 'cars.folder_name', 'cars.imgUrls', 'cars.odometer_to_string', 'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.name', 'cars.tag', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type'])
            .where("lot = :lot", { lot: lot })
            .andWhere("(cars.car_hidden = null OR cars.car_hidden = 'false')")
            .getOne();

        if (!productId) {
            res.status(403).json("Product not Found");
            return;
        }

        res.status(200).json(productId)

    } catch (err) {

        res.status(500).json(err)

    }

}

export default lot;