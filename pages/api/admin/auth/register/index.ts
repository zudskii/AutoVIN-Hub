import { Admin } from "@/db/entity/Admin";
import { Request, Response } from "express";
import nodemailer from 'nodemailer';
import IP from 'ip';
import CryptoJS from 'crypto-js';
import jwt from 'jsonwebtoken';
import { getDBConnection } from "@/db";


async function register(req: Request, res: Response) {
  if (req.method == "POST") {
    try {
      const connection = await getDBConnection();

      const userByUsername = await connection.getRepository(Admin).findOne({ where: { user_name: req.body.username } });
      if (userByUsername) {
        res.status(401).json('Username already registered!');
        return;
      }

      const userByEmail = await connection.getRepository(Admin).findOne({ where: { email: req.body.email } });
      if (userByEmail) {
        res.status(401).json('Email already registered!');
        return;
      }
      const newUser = connection.getRepository(Admin).create({
        user_name: req.body.username,
        email: req.body.email,
        phone: req.body.phone,
        isAdmin: req.body.isAdmin,
        verified_user: req.body.verified,
        first_name: req.body.name,
        last_name: req.body.lastname,
        password: CryptoJS.AES.encrypt(req.body.password, process.env.PASS_SEC as string).toString(),
      });

      const savedUser = await connection.getRepository(Admin).save(newUser);

      // Send verification email
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_US,
          pass: process.env.EMAIL_TOK,
        },
      });

      const verificationToken = jwt.sign({ userId: savedUser?.id }, process.env.JWT_SEC as string, {
        expiresIn: '1h',
      });

      const mailOptions = {
        from: process.env.EMAIL_US,
        to: savedUser?.email,
        subject: 'Email Verification',
        text: `Please click the following link to verify your email: ${process.env.VERIFIED_URL}/${verificationToken}`,
      };

      transporter.sendMail(mailOptions, (error, _) => {
        if (error) {
          res.status(403).json('Email verification failed');
        } else {
          res.status(200).json({ status: 200, message: 'Email sent for verification' });
        }
      });
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }

}


export default register;