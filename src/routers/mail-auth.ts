import express from "express";
import  jwt, { JwtPayload }  from "jsonwebtoken";
import { Admin } from "../entity/Admin";

//connect and send mail auth
const mailAuth = express.Router();
mailAuth.get('/auth_user/:token', async (req, res) => {
    try {
      const token = req.params.token;
      const decoded= jwt.verify(token, process.env.JWT_SEC as string)as JwtPayload ;
      const userId = decoded?.userId ;
  
      const user = await Admin.findOne({where:{id:userId}});
      if (!user) {
        res.status(404).json('User not found');
        return;
      }
  
      user.verified_user = true;
      await user.save();
  
      res.status(200).json("User verifed Successfully!");
    } catch (error) {
     
      res.status(500).json('Internal Server Errorr');
    
    }
  });


export default mailAuth;