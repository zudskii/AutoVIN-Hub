import express from "express";
import { verifyTokenAndAdmin } from "../utils/token-verify";
import { Orders, PaymentStatus } from "../entity/Order";
import { Cars } from "../entity/Product";
import { getHiddenFrom, getPaymentMethod, getPaymentMethodStatus } from "../utils/payment-method";
import { AppDataSource } from "../data-source";
import IP from "ip";

const orderFetching = express.Router();
//get all order for admin 
orderFetching.get("/hidden_cars", verifyTokenAndAdmin, async (_, res) => {
    try {
        const orders = await Orders.createQueryBuilder('order')
            .leftJoinAndSelect('order.hidden_car', 'hidden_car')
            .getMany();

        if (!orders) {
            res.status(404).json("Orders not found");
            return;
        }

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json("Internal Server Error")
    }
})

//get order for only admin
orderFetching.post("/hidden_cars/by_id", verifyTokenAndAdmin, async (req, res) => {
    try {
        const { id } = req.body
        const orders = await Orders.findOne({
            where: { id: id },
            relations: ['hidden_car'],
        });

        if (!orders) {
            res.status(400).json("Orders not found");
            return;
        }

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json("Internal Server Error " + error)
    }
})
//create Order from payment 
orderFetching.post('/hidden_cars', async (req, res) => {
    const body = req.body;
    console.info(body)
    try {
        const hidden_Cars = await Cars.createQueryBuilder().where("id = :id", { id: body?.cart[0]?.id }).getOne();

        if (!hidden_Cars) {
            res.status(404).json({ error: "Hidden Car  not found" });
            return;
        }

        const createOrders = Orders.create({
            ...body,
            email: body.email,
            payer_name: body.payer_name,
            payment_status: getPaymentMethodStatus(body?.payment_status),
            hidden_from: getHiddenFrom(body?.cart[0].hidden_from),
            hidden_car: hidden_Cars,
        })

        await createOrders.save();

        // Update the product fields based on the request body
        const hiddenFromMap: Record<string, Partial<{ auchistory: boolean; damagedcarvin: boolean; checkedvin: boolean }>> = {
            Californiavincheck: {auchistory:true},
            Auchistory: { auchistory: true },
            Damagedcarvin: { damagedcarvin: true },
            Checkedvin: { checkedvin: true },
        };

        // Update the product fields based on the request body
        const hiddenFrom = hiddenFromMap[body?.cart[0]?.hidden_from || ''];
        console.info(hiddenFrom)

        await AppDataSource
            .createQueryBuilder()
            .update(Cars)
            .set({
                car_hidden: true,
                hidden_car_from_web: hiddenFrom ? { ...hidden_Cars?.hidden_car_from_web, ...hiddenFrom } : null
            })
            .where("id = :id", { id: body.cart[0].id })
            .execute()

        res.status(200).json("Orders created successfully")

    } catch (err) {
        res.status(500).json("Iternal Server Error " + err)
    }

})
//create handle order
orderFetching.post("/hidden_cars/by_admin", verifyTokenAndAdmin, async (req, res) => {
    const body = req.body
    try {
        const hidden_Cars = await Cars.createQueryBuilder().where("vin = :vin", { vin: body.vin }).getOne();

        if (!hidden_Cars) {
            res.status(404).json({ error: "Hidden Car  not found" });
            return;
        }
        const existingOrder = await Orders.findOne({
            where: {
                hidden_car: { id: hidden_Cars.id },
                hidden_from: body.hidden_from
                // Add other conditions if needed
            },
        });
        if (existingOrder) {
            res.status(400).json("Order already exist ");
            return;
        }
        const ipAddress = IP.address();
        const createOrders = Orders.create({
            ...body,
            email: body.email,
            payer_name: body.payer_name,
            pay_from: getPaymentMethod(body?.pay_from),
            payment_status: getPaymentMethodStatus(body?.payment_status),
            hidden_from: getHiddenFrom(body?.hidden_from),
            hidden_car: hidden_Cars,
            ip_address: ipAddress,
        })

        await createOrders.save();

        // Update the product fields based on the request body
        const hiddenFromMap: Record<string, Partial<{ auchistory: boolean; damagedcarvin: boolean; checkedvin: boolean }>> = {
            Californiavincheck: {auchistory: true},
            Auchistory: { auchistory: true },
            Damagedcarvin: { damagedcarvin: true },
            Checkedvin: { checkedvin: true },
        };

        // Update the product fields based on the request body
        const hiddenFrom = hiddenFromMap[body?.hidden_from || ''];

        await AppDataSource
            .createQueryBuilder()
            .update(Cars)
            .set({
                car_hidden: true,
                hidden_car_from_web: hiddenFrom ? { ...hidden_Cars?.hidden_car_from_web, ...hiddenFrom } : null
            })
            .where("id = :id", { id: hidden_Cars.id })
            .execute()

        res.status(200).json("Order created by handle successfully !");
    } catch (err) {
        res.status(500).json("Iternal Server Error" + err)
    }
})

//edit order by admin
orderFetching.post("/hidden_cars/edit/:id", verifyTokenAndAdmin, async (req, res) => {
    const body = req.body

    try {
        const ipAddress = IP.address();
        const existingOrder = await Orders.createQueryBuilder().where("id = :id", { id: req.params.id }).getOne();

        if (!existingOrder) {
            res.status(400).json("Order not Exist/Found");
            return;
        }

        await AppDataSource
            .createQueryBuilder()
            .update(Orders)
            .set({ ...body, ip_address: ipAddress })
            .where("id = :id", { id: req.params.id })
            .execute();

        res.status(200).json("Order Created Successfully !")
        
    } catch (err) {
        res.status(500).json("Internal Server Error " + err)
    }
})
//delete order by admin 
orderFetching.delete("/hidden_car/delete/:id", verifyTokenAndAdmin, async (req, res) => {
    const body = req.body;
    const deleteId = req.params.id;

    try {
        const existingOrder = await Orders.findOne({ where: { id: body.id } });

        if (!existingOrder) {
            res.status(400).json("Order not Exist/Found");
            return;
        }

        await AppDataSource
            .createQueryBuilder()
            .delete()
            .from(Orders)
            .where("id = :id", { id: deleteId })
            .execute()

        res.status(200).json("Order Delete successfully with " + existingOrder?.id);
    } catch (err) {
        res.status(500).json("Internal Server Error " + err)
    }
})

export default orderFetching;


