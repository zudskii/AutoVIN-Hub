
import express from "express";
import fs from "fs/promises";
import morgan from 'morgan';
import multer from "multer";
import path from "path";
import { AppDataSource } from "../data-source";
import { Cars } from "../entity/Product";
import { _generateRandomFolderName } from "../utils/random-generate";
import { verifyTokenAndAdmin } from "../utils/token-verify";

const app = express();
const assets_upload_router = express.Router();

app.use(morgan("common"));

const userAssetsStorage = multer.diskStorage({
  destination: (_, __, cb) => {
    cb(null, "public/admin/user");
  },
  filename: (req, _, cb) => {
    cb(null, req.body.name);
  },
});

const uploaduserAssetsStorage = multer({ storage: userAssetsStorage });
const productAssetsStorage = multer.memoryStorage();
const uploadproductAssetsStorage = multer({
  storage: productAssetsStorage,
}).array("files");

const productEditAssets = multer.memoryStorage();

const uploadproductEditAssetsStorage = multer({
  storage: productEditAssets,
}).array("files");

assets_upload_router.post(
  "/admin/product/assets/edit",
  verifyTokenAndAdmin,
  uploadproductEditAssetsStorage,
  async (req, res) => {
    const { exfolder, vin } = req.query;
    const files = req.files as Express.Multer.File[];
    console.info(vin)
    if (vin) {
      const productvin = await Cars.findOne({
        where: { vin: vin as string },
      });
      if (productvin) {
        res.status(409).json('Vincode already exists');
        return
      }
    }
    try {
      // Use an absolute path for the destination folder
      const folderpath = path.join(__dirname, '..', `../public/images/${exfolder as string}`);
      console.log(exfolder)
      // Handle each file separately
      files.forEach((file: any) => {
        const filePath = path.join(folderpath, file.originalname);
        console.log(file.originalname)
        // Use fs.writeFileSync to ensure the file is written before continuing
        fs.writeFile(filePath, file.buffer);
      });

      const filenames = files.map((file: any) => file.originalname);
      res.status(200).json({ filename: filenames, message: 'Files Edited Successfully' });
    } catch (err) {
      res.status(500).json(err);

    }
  }
);

assets_upload_router.post(
  "/admin/product/assets",
  verifyTokenAndAdmin,
  uploadproductAssetsStorage,
  async (req, res) => {
    const { vin } = req.query;

    try {
      const folderName = `../public/images/${_generateRandomFolderName()}`;
      const folderPath = path.join(__dirname, '..', folderName);
      const files = req.files as Express.Multer.File[];
      const productvin = await Cars.findOne({
        where: { vin: vin as string },
      });
      if (productvin) {
        res.status(409).json("Vincode already exist ");
        return;
      }

      files.forEach((file) => {
        const filePath = path.join(folderPath, file.originalname);
        fs.writeFile(filePath, file.buffer);
      });

      const filenames = files.map((file) => file.originalname);

      res.status(200).json({
        folder: folderName,
        filenames: filenames,
        message: "Files uploaded successfully!",
      });
    } catch (err) {
      res.status(500).json(err);
    }
  }
);

assets_upload_router.post(
  "/admin/user/assets",
  verifyTokenAndAdmin,
  uploaduserAssetsStorage.single("file"),

  async (req, res) => {
    try {
      const filename = req.file?.filename;
      return res.status(200).json({
        filename: filename,
        message: "User Image File Uploaded Successfully!",
      });
    } catch (err) {
      console.log(err);
      return res.status(500).json("File not Uploaded!");
    }
  }
);

assets_upload_router.delete(
  "/admin/product/assets/delete/:id",
  verifyTokenAndAdmin,
  async (req, res) => {

    const { filename, vin } = req.query;
    const productId = req.params.id

    try {
      // Construct the file path to the file in the folder
      const filePath = path.join(__dirname, "..", `../public${filename}`);

      // Check if the file exists before attempting to delete it
      try {
        await fs.access(filePath, fs.constants.F_OK);
      } catch (error) {
        if (error.code === 'ENOENT') {
          res.status(404).json({
            message: 'File not found.',
          });
          return;
        }
        throw error; // For other errors, rethrow the error
      }

      const car = await Cars.findOne({ where: { vin: vin as string } });

      if (!car) {
        res.status(400).json("Product not found!");
        return;
      }

      const updatedImgUrls = car?.imgUrls.filter((url) => url !== filename);
      console.log(updatedImgUrls);
      fs.unlink(filePath);
      
      await AppDataSource.createQueryBuilder()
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
  }
);

export default assets_upload_router;
