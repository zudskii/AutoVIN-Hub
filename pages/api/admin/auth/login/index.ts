import { getDBConnection } from "@/db";
import { Admin } from "@/db/entity/Admin";
import { Request, Response } from "express";
import CryptoJS from "crypto-js";
import jwt from "jsonwebtoken";
import nodemailer from 'nodemailer';
import IP from "ip";





async function login(req: Request, res: Response) {
    if (req.method == "POST") {

        try {
            const connection = await getDBConnection();
            const user = await connection.getRepository(Admin).findOne({ where: { email: req.body?.email } }) as Admin;
            if (!user) {
                res.status(401).json({ status: 401, message: 'Email Wrong credentials!' });
                return;
            }

            const hashedPassword = CryptoJS.AES.decrypt(user.password, process.env.PASS_SEC as string);

            const originalPassword = hashedPassword.toString(CryptoJS.enc.Utf8);

            if (originalPassword !== req.body.password) {
                res.status(401).json({ status: 401, message: 'Password Wrong credentials!' });
                return;
            }


            const ipAddress = IP.address();
            const date = new Date();
            const dataIp = {
                ipAddress,
                date
            }
            user.ip_address = dataIp


            await user.save();



            if (!user.verified_user && user.email) {
                // Send verification email
                const transporter = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: process.env.EMAIL_US,
                        pass: process.env.EMAIL_TOK,
                    },
                });

                const verificationToken = jwt.sign({ userId: user.id }, process.env.JWT_SEC as string, {
                    expiresIn: '1h',
                });

                const mailOptions = {
                    from: process.env.EMAIL_US,
                    to: user.email,
                    subject: 'Email Verification',
                    text: `Please click the following link to verify your email: ${process.env.VERIFIED_URL}/${verificationToken}`,
                };

                const { verified_user } = user;

                transporter.sendMail(mailOptions, (error) => {
                    if (error) {
                        res.status(403).json('Email verification failed');
                        return;
                    } else {
                        res.status(201).json({ status: 201, verifiedEmail: verified_user, message: 'Email sent for verification' });
                        return;
                    }
                });
            } else {
                const accessToken = jwt.sign(
                    {
                        id: user.id,
                        isAdmin: user.isAdmin,
                    },
                    process.env.JWT_SEC as string,
                    { expiresIn: '30d' }
                );

                const { password, ...others } = user;
                res.status(200).json({ ...others, accessToken });
            }
        } catch (err) {
            res.status(500).json(err);
        }
    } else {
        res.status(405).json({ error: "Method not allowed" });
    }
}

export default login;