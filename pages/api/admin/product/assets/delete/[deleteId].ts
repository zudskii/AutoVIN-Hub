import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";
import fs from "fs/promises";
import path from "path";
import AWS from 'aws-sdk';

AWS.config.update({
  accessKeyId: process.env.AWS_SECRET_ID,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: 'us-west-2',
});

const s3 = new AWS.S3();
const bucketName = 'vin-history';


async function deleteAssets(req: Request, res: Response) {
  if (req.method == "DELETE") {
    verifyTokenAndAdmin(req, res, async () => {

      const productId = req.query.deleteId
      const connection = await getDBConnection();

      const { filename, vin } = req.query;



      try {
        // Construct the file path to the file in the folder
        const s3FilePath = filename;

        const params = {
          Bucket: bucketName,
          Key: s3FilePath as string,
        };
  
        // Delete the file from Amazon S3
        try {
          await s3.deleteObject(params).promise();
        } catch (err) {
          console.error('Error deleting file from S3:', err);
           res.status(500).json('File deletion from S3 failed.');
           return;
        }


        const car = await connection.getRepository(Cars).findOne({ where: { vin: vin as string } });

        if (!car) {
          res.status(400).json("Product not found!");
          return;
        }
        const updatedImgUrls = car?.imgUrls?.filter((url) => url !== filename);

     
      

        await connection.createQueryBuilder()
          .update(Cars)
          .set({ imgUrls: updatedImgUrls })
          .where("id  = :id", { id: productId })
          .execute()

        res.status(200).json({
          message: "File deleted successfully!",
        });

      } catch (err) {
        console.error("Error deleting file:", err);
        res.status(500).json({
          error: "File deletion failed.",
        });
      }

    })
  } else {
    res.status(405).json({ message: "Method not allowed" })
  }

}

export default deleteAssets;


