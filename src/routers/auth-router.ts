import express, { Request, Response } from 'express';
import { Admin } from '../entity/Admin';
import CryptoJS from 'crypto-js';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import IP from 'ip';
import dotenv from 'dotenv';

dotenv.config();


const auth = express.Router();
//register
auth.post('/admin/register', async (req: Request, res: Response) => {
  try {

    const userByUsername = await Admin.findOne({ where: { user_name: req.body.username } });
    if (userByUsername) {
      res.status(401).json('Username already registered!');
      return;
    }

    const userByEmail = await Admin.findOne({ where: { email: req.body.email } });
    if (userByEmail) {
      res.status(401).json('Email already registered!');
      return;
    }
    
    const newUser = Admin.create({
      user_name: req.body.username,
      email: req.body.email,
      phone: req.body.phone,
      isAdmin: req.body.isAdmin,
      verified_user: req.body.verified,
      imgName: req.body.imgName,
      first_name: req.body.name,
      last_name: req.body.lastname,
      password: CryptoJS.AES.encrypt(req.body.password, process.env.PASS_SEC as string).toString(),
    });

    const savedUser = await newUser.save();

    // Send verification email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_US,
        pass: process.env.EMAIL_TOK,
      },
    });

    const verificationToken = jwt.sign({ userId: savedUser.id }, process.env.JWT_SEC as string, {
      expiresIn: '1h',
    });

    const mailOptions = {
      from: process.env.EMAIL_US,
      to: savedUser.email,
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
});
//login
auth.post('/admin/login', async (req: Request, res: Response) => {
  try {
    const user = await Admin.findOne({ where: { email: req.body.email } }) as Admin;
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
        { expiresIn: '100d' }
      );

      const { password, ...others } = user;
      res.status(200).json({ ...others, accessToken });
    }
  } catch (err) {
    res.status(500).json(err);
  }
});

export default auth;