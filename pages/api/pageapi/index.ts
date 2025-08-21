import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import ExtendedRequest from "@/types/pagination-types";
import { paginationMiddleware } from "@/utils/page-pagination";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";



async function pageProducts(req: Request, res: Response) {
    try {
        const connection = await getDBConnection();
     
            const request = req as unknown as ExtendedRequest;
            paginationMiddleware(2500)(request, res, async () => {
                const qNew = req.query.new;
                // const qCategory = req.query.category;
                const page = parseInt(req.query.page as string) || 1;

                const totalDataLength = await connection.getRepository(Cars).count();

                // Calculate the total number of pages based on the pageSize and totalDataLength
                const totalPages = Math.ceil(totalDataLength / (request?.pagination as any).limit);

                if (page < 1 || page > totalPages) {
                    res.status(400).json({ error: "Invalid page number" });
                    return;
                }

                const productCars = await connection.getRepository(Cars).find({
                    order: { createdAt: "desc" },
                    skip: request?.pagination?.startIndex,
                    take: request?.pagination?.limit,
                });


                const withoutFolderFile = productCars.filter((val) =>  !val.folder_name );

                res.status(200).json({
                    data: withoutFolderFile,
                    totalLength: totalDataLength,
                    currentPage: page,
                    totalPages: totalPages,
                });
            });

    } catch (err) {
        res.status(500).json(err);
    }
}


export default pageProducts;