
import { getDBConnection } from "@/db";
import { Orders } from "@/db/entity/Order";
import { Cars } from "@/db/entity/Product";
import { createOrder } from "@/utils/paypal-utils";
import { Request, Response } from "express";




async function createPaypalOrder(req: Request, res: Response) {
    try {
        const connection = await getDBConnection();
        // use the cart information passed from the front-end to calculate the order amount detals
        const { cart } = req.body;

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
}

export default createPaypalOrder;