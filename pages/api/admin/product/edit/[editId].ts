import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";

async function edit(req: Request, res:Response) {
    if (req.method == "PUT") {
        verifyTokenAndAdmin(req, res ,async() => {
        try {
            const connection = await getDBConnection();
            if (req.body.vin) {
                const productvin = await connection.getRepository(Cars).findOne({
                    where: { vin: req.body.vin.toUpperCase() },
                });
                if (productvin) {
                    res.status(409).json({ message: "Vincode already exists" });
                    return;
                }
            }

            // Check if the productPicture field exists in the request body and it's not an empty array
            if (req.body.imgUrls) {
                const product = await connection.getRepository(Cars).createQueryBuilder().where("id = :id", { id: req.query.editId }).getOne()

                // Push the new productPicture(s) into the productPicture array
                if (req.body.imgUrls) {
                    // Push the new productPicture(s) into the productPicture array
                    req.body.imgUrls.forEach((imgUrl: string) => {
                        product?.imgUrls?.push(imgUrl);
                    });
                }

                await connection
                    .createQueryBuilder()
                    .update(Cars)
                    .set({
                        ...req.body, car_hidden: req.body?.car_hidden == "true"  ? true : req.body?.car_hidden == "false" ? false : product?.car_hidden , odometer_to_string: req.body.odometer_to_string, imgUrls: product?.imgUrls,
                    })
                    .where("id = :id", { id: req.query.editId })
                    .execute()


                res.status(200).json(`${product?.vin} updated successfully`);

            } else {
                // If productPicture is not provided or empty array, update other fields using $set operator only
                const existingProduct = await Cars.createQueryBuilder().where("id = :id", { id: req.query.editId }).getOne();

                // If the product with the given ID doesn't exist, return a not found response
                if (!existingProduct) {
                    res.status(404).json({ message: "Product not found" });
                    return;
                };
                await connection.getRepository(Cars)
                    .createQueryBuilder()
                    .update(Cars)
                    .set({...req.body,car_hidden: req.body?.car_hidden == "true"  ? true : req.body?.car_hidden == "false" ? false : existingProduct?.car_hidden , odometer_to_string: req.body.odometer_to_string})
                    .where("id = :id", { id: req.query.editId })
                    .execute();

                // Save the updated product
                const productvin = await connection.getRepository(Cars).createQueryBuilder().where("id = :id", { id: req.query.editId }).getOne();

                res.status(200).json(productvin);
            }
        } catch (err) {
            console.log(err)
            res.status(500).json(err);
        }
        
    }) 
 } else {
    res.status(405).json({ message: "Method not allowed" });
 }

}

export default edit;