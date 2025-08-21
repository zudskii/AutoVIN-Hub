import express, { Request, Response } from 'express';
import { verifyTokenAndAdmin } from '../utils/token-verify';
import { _generateRandomFolderName } from '../utils/random-generate';
import multer from 'multer';
import { Cars } from '../entity/Product';

import AWS from 'aws-sdk';
import { AppDataSource } from '../data-source';

const awsuploaderRouter = express.Router();

// Configure AWS SDK with your credentials and bucket region
AWS.config.update({
  accessKeyId: process.env.AWS_SECRET_ID,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: 'us-west-2',
});

const s3 = new AWS.S3();
const bucketName = 'vinhistory';
const userAssetsStorage = multer.memoryStorage();
const uploaduserAssetsStorage = multer({
  storage: userAssetsStorage,
});
// Define multer storage engine for local file uploads
const productAssetsStorage = multer.memoryStorage();
const uploadproductAssetsStorage = multer({
  storage: productAssetsStorage,
}).array('files');

// Define the route for uploading user assets to Amazon S3
awsuploaderRouter.post(
  "/admin/user/assets",
  verifyTokenAndAdmin,
  uploaduserAssetsStorage.single("file"),

  async (req, res) => {
    const file = req.file
    try {
      const s3FilePath = `public/admin/user/${_generateRandomFolderName()}/${Date.now()}_${file?.originalname}`;

      const params = {
        Bucket: bucketName,
        Key: s3FilePath,
        Body: file?.buffer,
        ACL: 'public-read',
        ContentType: file?.mimetype, // Set the Content-Type header based on file type
        ContentDisposition: 'inline',// This makes the uploaded files publicly accessible
      };

      // Upload the file to Amazon S3
      try {
        await s3.upload(params).promise();
      } catch (err) {
        console.error('Error uploading file to S3:', err);
        res.status(500).json('File upload to S3 failed.');
        return;
      }

      res.status(200).json({
        filename: s3FilePath,
        message: "User Image File Uploaded Successfully!",
      });
    } catch (err) {
      console.log(err);
      res.status(500).json("File not Uploaded!");

    }
  }
);

//Define the route for uploading  product assets to Amazon S3
awsuploaderRouter.post(
  '/admin/product/assets',
  verifyTokenAndAdmin,
  uploadproductAssetsStorage,
  async (req, res) => {
    const { vin } = req.query as { vin: string };
    const files = req.files as Express.Multer.File[]
    try {
      const folderName = 'public/images/' + _generateRandomFolderName();
      if (vin) {
        const productvin = await Cars.findOne({
          where: { vin: vin },
        });
        if (productvin) {
          res.status(409).json('Vincode already exists.');
          return;
        }
      }

      files?.forEach(async (file: any) => {
        // Set the S3 file path based on your requirement
        const s3FilePath = `${folderName}/${file.originalname}`;

        const params = {
          Bucket: bucketName,
          Key: s3FilePath,
          Body: file.buffer,
          ACL: 'public-read',
          ContentType: file.mimetype, // Set the Content-Type header based on file type
          ContentDisposition: 'inline',// This makes the uploaded files publicly accessible
        };

        // Upload the file to Amazon S3
        try {
          await s3.upload(params).promise();
        } catch (err) {
          console.error('Error uploading file to S3:', err);
          res.status(501).json('File upload to S3 failed.');
          return;
        }
      });

      const filenames = files?.map((file: any) => file.originalname);

      res.status(200).json({
        folder: folderName,
        filenames: filenames,
        message: 'Files uploaded successfully!',
      });
    } catch (err) {
      console.error('Error uploading files:', err);
      res.status(500).json(err);
    }
  }
);

// Define the route for editing product assets and saving them to Amazon S3
awsuploaderRouter.post(
  '/admin/product/assets/edit',
  verifyTokenAndAdmin,
  uploadproductAssetsStorage,
  async (req, res) => {
    const { exfolder, vin } = req.query as { exfolder: string; vin: string };
    const files = req.files as Express.Multer.File[]

    try {

      if (vin) {
        const productvin = await Cars.findOne({
          where: { vin: vin },
        });
        if (productvin) {
          res.status(409).json('Vincode already exists.');
          return;
        }
      }
      let filenames: string[] = [];
      files.forEach(async (file: any) => {
        // Set the S3 file path based on your requirement
        const s3FilePath = `${exfolder}/${Date.now()}_${file.originalname}`;

        const params = {
          Bucket: bucketName,
          Key: s3FilePath,
          Body: file.buffer,
          ACL: 'public-read', // This makes the uploaded files publicly accessible
          ContentType: file.mimetype, // Set the Content-Type header based on file type
          ContentDisposition: 'inline',
        };
        filenames.push(s3FilePath);
        // Upload the file to Amazon S3
        try {
          await s3.upload(params).promise();
        } catch (err) {
          console.error('Error uploading file to S3:', err);
          res.status(500).json('File upload to S3 failed.');
          return;
        }
      });

      res.status(200).json({
        filename: filenames,
        message: 'Files edited successfully!',
      });
    } catch (err) {
      console.error('Error editing files:', err);
      res.status(500).json(err);
    }
  }
);

// Define the route for deleting product assets from Amazon S3
awsuploaderRouter.delete(
  '/admin/product/assets/delete/:id',
  verifyTokenAndAdmin,
  async (req, res) => {
    const { vin, filename, item } = req.query as { vin: string; filename: string; item: string };
    const productId = req.params.id;

    try {
      // Construct the S3 file path for the file
      const s3FilePath = filename;

      const params = {
        Bucket: bucketName,
        Key: s3FilePath,
      };

      // Delete the file from Amazon S3
      try {
        await s3.deleteObject(params).promise();
      } catch (err) {
        console.error('Error deleting file from S3:', err);
        res.status(500).json('File deletion from S3 failed.');
        return;
      }

      // Remove the filename from the product's picture array in the database
      const cars = await Cars.findOne({ where: { vin } })

      if (!cars) {
        res.status(404).json("Products/cars not found")
      }

      const updatedImgUrls = cars?.imgUrls.filter((url) => url !== item);

      await AppDataSource.createQueryBuilder()
        .update(Cars)
        .set({ imgUrls: updatedImgUrls })
        .where("id  = :id", { id: productId })
        .execute()

      res.status(200).json({
        message: 'File deleted successfully!',
      });
    } catch (err) {

      res.status(500).json({
        error: 'File deletion failed.',
      });
    }
  }
);

export default awsuploaderRouter;
