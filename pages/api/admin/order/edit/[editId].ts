import { getDBConnection } from "@/db";
import { Orders } from "@/db/entity/Order";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";
import IP from "ip";


 async function editOrderByAdmin(req: Request, res: Response) {
    if(req.method == "POST"){

        
        try {
           const body = req.body; 
         verifyTokenAndAdmin(req,res,async()=>{
              const connection = await getDBConnection();
             const ipAddress = IP.address();
             const existingOrder = await  connection.getRepository(Orders).createQueryBuilder().where("id = :id", { id: req.query.id }).getOne();
     
             if (!existingOrder) {
                 res.status(400).json("Order not Exist/Found");
                 return;
             }
     
     
     
     
     
             await connection
                 .createQueryBuilder()
                 .update(Orders)
                 .set({ ...body, ip_address: ipAddress })
                 .where("id = :id", { id: req.params.id })
                 .execute();
     
     
     
             res.status(200).json("Order Created Successfully !")
         })
        } catch (err) {
            res.status(500).json("Internal Server Error " + err)
        }
    }

 }

 export default editOrderByAdmin;