import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";
import { NextApiResponse } from "next";


async function product(req: Request, res: Response) {
    const { vin } = req.query as {vin :string};
   
  try {
    
     verifyTokenAndAdmin(req, res ,async() => {
         const connection = await getDBConnection();
         const productVin = await connection.getRepository(Cars).findOne({ where: { vin: vin } });
         if (!productVin) {
           res.status(403).json("Product not Found");
           return;
         }
         res.status(200).json(productVin)
     })

  } catch (err) {
    res.status(500).json(err)
  }   
}
export default product;