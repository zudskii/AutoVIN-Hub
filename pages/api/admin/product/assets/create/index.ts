import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { _generateRandomFolderName } from "@/utils/random-generate";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";
import fs from "fs/promises";
import multer from "multer";
import path from "path";
import AWS from 'aws-sdk';


AWS.config.update({
    accessKeyId: process.env.AWS_SECRET_ID,
    secretAccessKey: process.env.AWS_SECRET_KEY,
    region: 'us-west-2',
});

const s3 = new AWS.S3();
const bucketName = 'vin-history';
const uploadproductAssetsStorage = multer({
    storage: multer.memoryStorage()
});

export const config = {
    api: {
        bodyParser: false, // Disabling default bodyParser
    },
};
async function createAssets(req: Request, res: Response) {

    if (req.method == "POST") {
        try {
            verifyTokenAndAdmin(req, res, async () => {
                uploadproductAssetsStorage.array('files')(req, res, async (err) => {

                    const { vin } = req.query;
                    const connection = await getDBConnection();

                    try {
                        const folderName = `public/images/${_generateRandomFolderName()}`;
                        const files = req.files as Express.Multer.File[];
                        const productvin = await connection.getRepository(Cars).findOne({
                            where: { vin: vin as string },
                        });

                        if (productvin) {
                            res.status(409).json("Vincode already exist");
                            return;
                        }

                        files.forEach( async (file) => {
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

                const filenames = files.map((file) => folderName + "/" + file.originalname.trim());


                res.status(200).json({
                    filenames: filenames,
                    message: "Files uploaded successfully!",
                });
            } catch (err) {
                res.status(500).json(err);
            }
        })

    });
} catch (err) {
    res.status(500).json(err);
}
    } else {
    res.status(405).json({ message: "Method not allowed" });
}
}

export default createAssets;