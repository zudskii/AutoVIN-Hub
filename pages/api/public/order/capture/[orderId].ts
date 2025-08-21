import { getDBConnection } from "@/db";
import { Orders } from "@/db/entity/Order";
import { Cars } from "@/db/entity/Product";
import { captureOrder } from "@/utils/paypal-utils";
import { Request } from "express";
import { NextApiResponse } from "next";
import IP from 'ip';
import axios from "axios";




async function capture(req: Request, res: NextApiResponse) {
   if(req.method == "POST"){

    try {
        const { cart } = req.body;
        const { orderId } = req.query as { orderId: string };

        console.log(cart)
        console.log(orderId)
        const connection = await getDBConnection();

        const hidden_car = await connection.getRepository(Cars).findOne({ where: { id: cart?.[0]?.id } });
        if (!hidden_car) {
            res.status(401).json("Car with that ID  not found");
            return;
        }
        const existingOrder = await Orders.findOne({
            where: {
                hidden_car: { id: cart[0].id },
            },
        });

        if (existingOrder) {
            res.status(401).json("Order with " + cart[0].id + " already exist");
            return;
        }

        const { jsonResponse, httpStatusCode } = await captureOrder(orderId);

        console.log(jsonResponse);


        const ipAddress = IP.address();
        // Access the result of the transaction
        const transactionResult = jsonResponse.status;
        if (transactionResult === 'COMPLETED') {

            const createCarsOrder = await axios.post(`https://vin-history.info/api/public/order/create`, {
                cart,
                payer_name: jsonResponse?.payer?.name?.given_name + jsonResponse?.payer?.name?.surname,
                email: jsonResponse?.payer?.name?.email_address,
                payment_status: jsonResponse?.status,
                gross_amount: jsonResponse?.purchase_units[0].payments.captures[0]?.seller_receivable_breakdown?.gross_amount?.value,
                paypal_fee: jsonResponse?.purchase_units[0].payments.captures[0]?.seller_receivable_breakdown?.paypal_fee?.value,
                net_amount: jsonResponse?.purchase_units[0].payments.captures[0]?.seller_receivable_breakdown?.net_amount?.value,
                ip_address: ipAddress,
            });

            console.log(createCarsOrder.data)

            res.status(httpStatusCode).json(jsonResponse);
        } else {
            // If there was an error, send the error reason to the client
            res.status(httpStatusCode).json({ error: transactionResult });
        }
    } catch (error) {
        console.error("Failed to create order:", error);
        res.status(500).json({ error: "Failed to capture order." });
    }
 } else{
    res.status(405).json({ error: "Method not allowed." });
 }

}


export default capture 