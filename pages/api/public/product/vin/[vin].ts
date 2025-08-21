import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { Request } from "express";
import { NextApiResponse } from "next";

//get Product By Vin Code from Cars Entity
async function vin(req: Request, res: NextApiResponse) {
   const { vin } = req?.query as { vin: string };

   try {
      //Get Connection and get Repository
      const connection = await getDBConnection();

      //Find Car without car_hidden 
      const productVin = await connection.getRepository(Cars)
         .createQueryBuilder('cars')
         .select(['cars.id', 'cars.vin', 'cars.lot', 'cars.primary_damage', 'cars.imgUrls', 'cars.odometer_to_string', 'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.name', 'cars.tag', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type']) // Specify the fields you want
         .where(vin.startsWith('0-') || vin.startsWith('1-') ? 'lot = :lot' : 'vin = :vin', {
            lot: vin.startsWith('0-') || vin.startsWith('1-') ? vin : null,
            vin: vin.startsWith('0-') || vin.startsWith('1-') ? null : vin.toUpperCase()
         })
         .andWhere("(cars.car_hidden = null OR cars.car_hidden = 'false')")
         .getOne();

      if (!productVin) {   
         console.log( await connection.getRepository(Cars).createQueryBuilder().where("id = :id" ,{id: vin}).getOne())
         res.status(403).json("Product not Found");
         return;
      }

      res.status(200).json(productVin)

   } catch (err) {

      res.status(500).json("Iternal Server Error")

   }
}

export default vin;