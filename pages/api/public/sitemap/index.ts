import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import ExtendedRequest from "@/types/pagination-types";
import { paginationMiddleware } from "@/utils/page-pagination";
import { Response } from "express";
export const config = {
    api: {
      responseLimit: '12mb',
    },
  }
async function sitemap(req: ExtendedRequest, res: Response) {
    try {
        paginationMiddleware(5000)(req, res, async () => {
            const connection = await getDBConnection();
            const productCars = await connection.getRepository(Cars)
                .createQueryBuilder('cars')
                .select(["cars.odometer_to_string", "cars.primary_damage", "cars.final_bid_formatted", "cars.id", "cars.name", "cars.imgUrls", "cars.tag", "cars.start_code", "cars.odometer", "cars.vin", "cars.transmission", "cars.lot"])
                .where("cars.car_hidden = null OR cars.car_hidden = 'false'")
                .orderBy("cars.createdAt", "DESC")
                .skip(req.pagination?.startIndex)
                .take(req.pagination?.limit)
                .getMany();

            res.status(200).json(productCars);
        })
    } catch (err) {
        res.status(500).json(err);
    }
}
export default sitemap