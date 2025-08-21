import { NextApiRequest, NextApiResponse } from 'next';
import { getDBConnection } from '@/db';
import { verifyTokenAndAdmin } from '@/utils/token-verify';
import fs from 'fs/promises';
import path from 'path';
import { Request, Response } from 'express';
import multer from 'multer';
import AWS from 'aws-sdk';

AWS.config.update({
    accessKeyId: process.env.AWS_SECRET_ID,
    secretAccessKey: process.env.AWS_SECRET_KEY,
    region: 'us-west-2',
});

const s3 = new AWS.S3();
const bucketName = 'vin-history';
const upload = multer({ storage: multer.memoryStorage() }); // Destination folder for uploaded files

export const config = {
    api: {
        bodyParser: false, // Disabling default bodyParser
    },
};
export default async function handler(req: Request, res: Response) {
    if (req.method === 'PUT') {

        verifyTokenAndAdmin(req, res, async (err) => {
            if (err) {
                res.status(401).json({ message: 'Unauthorized' });
                return;
            }
        });
        try {
            upload.array('files')(req, res, async (err: any) => {
                if (err) {
                    console.error('Error uploading files:', err);
                    return res.status(500).json({ error: 'Error uploading files' });
                }

                const { exfolder } = req.query;
                const files = req.files as Express.Multer.File[];

                files.map(async (file: any) => {
                    const s3FilePath = `public/images/${exfolder}/${file.originalname}`;
                    const params = {
                        Bucket: bucketName,
                        Key: s3FilePath,
                        Body: file.buffer,
                        ACL: 'public-read', // This makes the uploaded files publicly accessible
                        ContentType: file.mimetype, // Set the Content-Type header based on file type
                        ContentDisposition: 'inline',
                    };

                    try {
                        await s3.upload(params).promise();
                    } catch (err) {
                        console.error('Error uploading file to S3:', err);
                        res.status(500).json('File upload to S3 failed.');
                        return;
                    }
                })


                res.status(200).json({
                    filenames: files.map((file) => `public/images/${exfolder}/` + file.originalname),
                    message: 'Files Edited Successfully',
                });
            });
        } catch (error) {
            console.error('Error processing files:', error);
            res.status(500).json({ error: 'Error processing files', details: error });
        }

    } else {
        res.status(405).json({ message: 'Method not allowed' });
    }
}