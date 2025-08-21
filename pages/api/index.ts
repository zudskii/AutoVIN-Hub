// Next.js API route support: https://nextjs.org/docs/api-routes/introduction


import type { NextApiRequest, NextApiResponse } from "next";

 async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
   ) {

    try{
     res.status(200).json("Cannot GET /");
    }catch(error){
      res.status(500).json( 'Internal server error');
    }
    
}
    


 export default handler;
