import { getDBConnection } from "@/db";
import { Orders } from "@/db/entity/Order";
import { Cars } from "@/db/entity/Product";
import { getPaymentMethod, getPaymentMethodStatus } from "@/utils/payment-method";
import { Request, Response } from "express";
import IP from "ip";


async function createOrderByAdmin(req: Request, res: Response) {
    if (req.method == "POST") {
        const body = req.body;

        try {
            const connection = await getDBConnection();
            const hidden_Cars = await connection.getRepository(Cars).createQueryBuilder().where("vin = :vin", { vin: body?.vin }).getOne();

            if (!hidden_Cars) {
                res.status(404).json({ error: "Hidden Car  not found" });
                return;
            }

            const existingOrder = await connection.getRepository(Orders).findOne({
                where: {
                    hidden_car: { id: hidden_Cars.id },
                },
            });
      
            if (existingOrder) {
                res.status(400).json("Order already exist ");
                return;
            }

            const ipAddress = IP.address();
            const createOrders =  connection.getRepository(Orders).create({
                ...body,
                email: body?.email,
                payer_name: body?.payer_name,
                pay_from: getPaymentMethod(body?.pay_from),
                payment_status: getPaymentMethodStatus(body?.payment_status),
                hidden_car: hidden_Cars,
                ip_address: ipAddress,
            })

            await connection.getRepository(Orders).save(createOrders);

            await connection
                .createQueryBuilder()
                .update(Cars)
                .set({
                    car_hidden: true,
                })
                .where("id = :id", { id: hidden_Cars.id })
                .execute()
            res.status(200).json("Order created by handle successfully !");
        } catch (err) {
            res.status(500).json("Iternal Server Error" + err)
        }

    } else {
        res.status(405).json({ message: "Method not allowed" });
    }

}


export default createOrderByAdmin;