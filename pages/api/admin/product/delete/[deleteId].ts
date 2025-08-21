import { getDBConnection } from "@/db";
import { Cars } from "@/db/entity/Product";
import { verifyTokenAndAdmin } from "@/utils/token-verify";
import { Request, Response } from "express";


async function deleteProduct(req: Request, res: Response) {
  if (req.method == "DELETE") {
    verifyTokenAndAdmin(req, res ,async() => {
    const id = req.query.deleteId
    const connection = await getDBConnection();

    try {
      await connection.createQueryBuilder()
        .delete()
        .from(Cars)
        .where("id = :id", { id: id })
        .execute()
      res.status(200).json({ message: "Product has been deleted..." });
    } catch (err) {
      res.status(500).json(err);
    }
  })
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
    
}

export default deleteProduct;