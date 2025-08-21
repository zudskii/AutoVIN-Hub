import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";
import { NextApiResponse } from "next";


async function create(req:Request , res:Response) {
  if (req.method == "POST") {
    verifyTokenAndAdmin(req, res ,async() => {
    try {
        const connection = await getDBConnection();
        const newProduct = await connection.getRepository(Cars).createQueryBuilder()
          .insert()
          .values({
            vin: req.body.vin,
            lot: req.body.lot,
            makes: req.body.makes,
            odometer_to_string: req.body.odometer_to_string,
            primary_damage: req.body.primary_damage,
            secondary_damage: req.body.secondary_damage,
            final_bid_formatted: req.body.final_bid_formatted,
            start_code: req.body.start_code,
            body_style: req.body.body_style,
            engine: req.body.engine,
            model: req.body.model,
            name: req.body.name,
            cylinder: req.body.cylindres,
            fuel_type: req.body.fuel_type,
            key_type: req.body.key_type,
            drive_type: req.body.drive_type,
            imgUrls: req.body.imgUrls,
            transmission: req.body.transmission,
          }) 
          .execute();
    
        res.status(200).json({ data: newProduct.generatedMaps[0], message: `${req.body.vin} added successfully` });
      } catch (err) {
        console.error(err)
        res.status(500).json(err);
      }
    })

  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}

export default create