import { getDBConnection } from "@/db";
import { Orders } from "@/db/entity/Order";
import { Cars } from "@/db/entity/Product";
import { createOrder } from "@/utils/paypal-utils";
import { Request } from "express";
import { NextApiResponse } from "next";





async function orders(req: Request, res: NextApiResponse) {
    if (req.method == "POST") {
        try {
            // use the cart information passed from the front-end to calculate the order amount detals
            const { cart } = req.body;
            const connection = await getDBConnection();

            const hidden_car = await connection.getRepository(Cars).findOne({ where: { id: cart[0].id } });
            if (!hidden_car) {
                res.status(401).json("Car with that ID  not found");
                return;
            }
            const existingOrder = await connection.getRepository(Orders).findOne({
                where: {
                    hidden_car: { id: cart[0].id },
                },
            });

            if (existingOrder) {
                res.status(401).json("Order with " + cart[0]?.id + " already exist");
                return;
            }
            const { jsonResponse, httpStatusCode } = await createOrder(cart);

            console.log(cart, jsonResponse)

            res.status(httpStatusCode).json(jsonResponse);
        } catch (error) {
            console.error("Failed to create order:", error);
            res.status(500).json({ error: "Failed to create order." });
        }
    } else {
        res.status(405).json({ message: "Method not allowed" });
    }
}


export default orders