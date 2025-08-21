import { getDBConnection } from "@/db";
import { Orders } from "@/db/entity/Order";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";



async function deleteOrder(req: Request, res: Response) {
    if (req.method == "DELETE") {
        verifyTokenAndAdmin(req, res, async () => {
            const id = req.query.deleteId
            const connection = await getDBConnection();
            const body = req.body;
            try {
                const existingOrder = await connection.getRepository(Orders).findOne({ where: { id: body.id } });

                if (!existingOrder) {
                    res.status(400).json("Order not Exist/Found");
                    return;
                }

                await connection
                    .createQueryBuilder()
                    .delete()
                    .from(Orders)
                    .where("id = :id", { id: id })
                    .execute()

                res.status(200).json("Order Delete successfully with " + existingOrder?.id);
            } catch (err) {
                res.status(500).json("Internal Server Error " + err)
            }
        })
    } else {
        res.status(405).json({ message: "Method not allowed" });
    }

}


export default deleteOrder;