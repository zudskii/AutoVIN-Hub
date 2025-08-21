import { getDBConnection } from "@/db";
import { Admin } from "@/db/entity/Admin";
import { Request, Response } from "express";
import jwt,{ JwtPayload } from "jsonwebtoken";


 async function mailAuth ( req: Request, res: Response) {
    try {
        const connection = await getDBConnection();
        const token = req.query.token;
        const decoded= jwt.verify(token as string, process.env.JWT_SEC as string)as JwtPayload ;
        const userId = decoded?.userId ;
    
        const user = await connection.getRepository(Admin).findOne({where:{id:userId}});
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
 }


 export default mailAuth;