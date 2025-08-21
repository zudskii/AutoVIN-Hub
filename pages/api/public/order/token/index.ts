import { generateClientToken } from "@/utils/paypal-utils";
import { Request } from "express";
import { NextApiResponse } from "next";






async function token(req:Request, res:NextApiResponse) {
    if(req.method == "POST"){
        try {
            const { jsonResponse, httpStatusCode } = await generateClientToken();
            res.status(httpStatusCode).json(jsonResponse);
          } catch (error) {
            console.error("Failed to generate client token:", error);
            res.status(500).send({ error: "Failed to generate client token." });
          }
    } else {
        res.status(405).json({ error: "Method not allowed" });
    }
}


export default token