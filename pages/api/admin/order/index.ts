import { getDBConnection } from "@/db";
import { Orders } from "@/db/entity/Order";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";


async function _gethidden(req: Request, res: Response) {
    
    try {
        verifyTokenAndAdmin(req, res, async () => {
            const connection = await  getDBConnection();
            const orders = await connection.getRepository(Orders).createQueryBuilder('order')
                .leftJoinAndSelect('order.hidden_car', 'hidden_car')
                .getMany();

            if (!orders) {
                res.status(404).json("Orders not found");
                return;
            }

            res.status(200).json(orders);
        })

    } catch (error) {
        res.status(500).json("Internal Server Error")
    }


}

export default _gethidden;