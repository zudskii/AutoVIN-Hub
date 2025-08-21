

import { getDBConnection } from "@/db";
import csv from "csv-parser";
import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { Cars } from "./../../../db/entity/Product"; // Adjust the path as necessary




async function dataUpload(req: Request, res: Response) {
    try {
      const connection = await getDBConnection();
      const carsRepository = connection.getRepository(Cars);
  
      // Query to find duplicate VINs
      const duplicates = await connection
        .createQueryBuilder()
        .select("VIN")
        .from(Cars, "cars")
        .groupBy("VIN")
        .having("COUNT(VIN) > 1")
        .getRawMany();
  
      // Extract VINs from the result
      const duplicateVINs = duplicates.map((item: { VIN: string }) => item.VIN);
  
      // Respond with the list of duplicate VINs
      res.status(200).json({
        success: true,
        data: duplicateVINs,
      });
    } catch (err) {
      console.error("Error fetching duplicate VINs:", err);
      res.status(500).json({
        success: false,
        message: "Error fetching duplicate VINs.",
      });
    }
  }

export default dataUpload;