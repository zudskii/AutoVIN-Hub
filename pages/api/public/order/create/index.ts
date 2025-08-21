import { getDBConnection } from "@/db";
import { Orders } from "@/db/entity/Order";
import { Cars } from "@/db/entity/Product";
import { getPaymentMethodStatus } from "@/utils/payment-method";
import { Request } from "express";
import { NextApiResponse } from "next";


async function createOrder(req: Request, res: NextApiResponse) {
    if (req.method == "POST") {
        const body = req.body;

        try {
            const connection = await getDBConnection();

            const hidden_Cars = await connection.getRepository(Cars).createQueryBuilder().where("id = :id", { id: body?.cart[0]?.id }).getOne();

            if (!hidden_Cars) {
                res.status(404).json({ error: "Hidden Car  not found" });
                return;
            }

            const createOrders =  connection.getRepository(Orders).create({
                ...body,
                email: body.email,
                payer_name: body.payer_name,
                payment_status: getPaymentMethodStatus(body?.payment_status),
                hidden_car: hidden_Cars,
            })

            await connection.getRepository(Orders).save(createOrders);

              await connection.getRepository(Cars) .createQueryBuilder()
              .update(Cars)
              .set({
                car_hidden: body?.gross_amount ? true : false ,
              })
              .where("id = :id", { id: body.cart[0].id })
              .execute()
  

            res.status(200).json("Orders created successfully")

        } catch (err) {
            res.status(500).json("Iternal Server Error " + err)
        }

    } else {
        res.status(405).json({ error: "Method not allowed" });
    }


}


export default createOrder