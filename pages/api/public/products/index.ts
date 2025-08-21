import ExtendedRequest from "@/types/pagination-types";
import { paginationMiddleware } from "@/utils/page-pagination";
import { getDBConnection } from "@/db";
import { Response } from "express";
import { Cars } from "@/db/entity/Product";



//Get all products From Cars Entity
async function products(req: ExtendedRequest, res: Response) {

    try {
        // Apply pagination middleware
           paginationMiddleware(50)(req, res, async () => {
            const page = parseInt(req.query.page as string) || 1;
            if (page > 50) {

                res.status(403).json( "Access denied. Maximum 50 pages allowed." );
                return;
            }
            //Connection database  and get Repository
            const connection = await getDBConnection();
            const totalDataLength = await connection.getRepository(Cars).count();

            // Calculate total pages
            const totalPages = Math.ceil(totalDataLength / req.pagination.limit);

            if (page < 1) {
                res.status(400).json( "Invalid page number" );
                return;
            }

            // Fetch paginated data
            const productCars = await connection.getRepository(Cars)
                .createQueryBuilder("cars")
                .select(["cars.odometer_to_string", "cars.primary_damage", "cars.folder_name", "cars.final_bid_formatted", "cars.id", "cars.name", "cars.imgUrls", "cars.tag", "cars.start_code", "cars.odometer", "cars.vin", "cars.transmission", "cars.lot"])
                .where("cars.car_hidden = null OR cars.car_hidden = 'false'")
                .orderBy("cars.id", "DESC")
                .skip(req.pagination?.startIndex)
                .take(req.pagination?.limit)
                .getMany();

            // console.log(productCars);

            res.status(200).json({
                data: productCars,
                totalLength: totalDataLength,
                currentPage: page,
                totalPages: totalPages,
            });
         
        });


    } catch (error) {

        res.status(500).json("Internal server error" );

    }
}

export default products;
