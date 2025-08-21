
import express, { Request, Response } from "express";
import { verifyTokenAndAdmin } from "../utils/token-verify";
import { Cars } from "../entity/Product";
import { paginationMiddleware } from "../utils/page-pagination";
import ExtendedRequest from "../types/pagination-types";
import { DataSource, Equal, IsNull, Not } from "typeorm";
import { AppDataSource } from "../data-source";


const productRouter = express.Router();
//create product by admin
productRouter.post("/", verifyTokenAndAdmin, async (req: Request, res: Response) => {

  try {

    const newProduct = await Cars.createQueryBuilder()
      .insert()
      .values({
        vin: req.body.vin,
        lot: req.body.lot,
        makes: req.body.makes,
        odometer_to_string: req.body.odometer,
        primary_damage: req.body.primarydamage,
        secondary_damage: req.body.secondarydamage,
        final_bid_formatted: req.body.price,
        start_code: req.body.startcode,
        body_style: req.body.bodystyle,
        engine: req.body.engine,
        model: req.body.model,
        name: req.body.title,
        cylinder: req.body.cylindres,
        fuel_type: req.body.fuel,
        key_type: req.body.key,
        car_age: req.body.date,
        drive_type: req.body.drive,
        imgUrls: req.body.productPicture,
        transmission: req.body.transmission,
        folder_name: req.body.foldername,
        by_admin: req.body.isAdmin,
      }) // specify columns you want to return
      .execute();

    res.status(200).json({ data: newProduct.generatedMaps[0], message: `${req.body.vin} added successfully` });
  } catch (err) {
    console.error(err)
    res.status(500).json(err);
  }
});
//edit product by admin 
productRouter.put("/:id", verifyTokenAndAdmin, async (req, res) => {
  console.info(req.params.id, req.body)

  try {
    if (req.body.vin) {
      const productvin = await Cars.findOne({
        where: { vin: req.body.vin.toUpperCase() },
      });

      if (productvin) {
        res.status(409).json({ message: "Vincode already exists" });
        return;
      }
    }


    // Check if the productPicture field exists in the request body and it's not an empty array
    if (req.body.imgUrls) {
      const product = await Cars.createQueryBuilder().where("id = :id", { id: req.params.id }).getOne()

      // Push the new productPicture(s) into the productPicture array
      if (req.body.imgUrls) {
        // Push the new productPicture(s) into the productPicture array
        req.body.imgUrls.forEach((imgUrl: string) => {
          product?.imgUrls.push(imgUrl);
        });
      }

      await AppDataSource
        .createQueryBuilder()
        .update(Cars)
        .set({
          ...req.body, imgUrls: product?.imgUrls,by_admin: req.body.by_admin == 'true' ? true : false
        })
        .where("id = :id", { id: req.params.id })
        .execute()


      res.status(200).json(`${product?.vin} updated successfully`);

    } else {
      // If productPicture is not provided or empty array, update other fields using $set operator only

      const existingProduct = await Cars.createQueryBuilder().where("id = :id", { id: req.params.id }).getOne()

      // If the product with the given ID doesn't exist, return a not found response
      if (!existingProduct) {
        res.status(404).json({ message: "Product not found" });
        return;
      }

      // Update the product fields based on the request body
      const hiddenFromMap: Record<string, Partial<{ auchistory: boolean; damagedcarvin: boolean; checkedvin: boolean }>> = {
        Auchistory: { auchistory: true },
        Damagedcarvin: { damagedcarvin: true },
        Checkedvin: { checkedvin: true },
        All: { auchistory: true, checkedvin: true, damagedcarvin: true },
      };
      
      // Update the product fields based on the request body
      const hiddenFrom = hiddenFromMap[req.body?.hidden_car_from_web || ''];
      




      await AppDataSource
        .createQueryBuilder()
        .update(Cars)
        .set({ ...req.body,odometer_to_string: req.body.odometer_to_string, by_admin: req.body.by_admin == 'true' ? true : false, hidden_car_from_web:req.body?.unhide_from === 'unhide' ? null :{...existingProduct?.hidden_car_from_web,   ...hiddenFrom  }})
        .where("id = :id", { id: req.params.id })
        .execute()




      // Save the updated product

      const productvin = await Cars.createQueryBuilder().where("id = :id", { id: req.params.id }).getOne()
      res.status(200).json(productvin);
    }
  } catch (err) {
    console.info(err)
    res.status(500).json(err);
  }
});
// delete product by admin 
productRouter.delete("/:id", verifyTokenAndAdmin, async (req, res) => {
  const id = req.params.id
  try {
    await AppDataSource.createQueryBuilder()
      .delete()
      .from(Cars)
      .where("id = :id", { id: id })
      .execute()
    res.status(200).json({ message: "Product has been deleted..." });
  } catch (err) {
    res.status(500).json(err);
  }
});
//admin deshboard find vin
productRouter.get("/find/:vincode",verifyTokenAndAdmin, async (req, res) => {

  try {
    const product = await Cars.findOne({ where: { vin: req.params.vincode } });

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json(err);
  }
});


//admin db get by admin 
productRouter.get('/byadmin', verifyTokenAndAdmin, async (_, res) => {
  try {
    const productVin = await Cars.find({ where: { by_admin: Equal(true) },order:{id: "desc"} });

    if (!productVin) {
      res.status(404).json("Product not found");
      return;
    }

    res.status(200).json(productVin);
  } catch (err) {
    res.status(500).json(err);
  }
});

//admin db get vin
productRouter.get('/get/:vin', async (req, res) => {
  const { vin } = req.params;

  try {

    const productVin = await Cars.findOne({ where: { vin: vin } });
    if (!productVin) {
      res.status(403).json("Product not Found");
      return;
    }


    res.status(200).json(productVin)


  } catch (err) {
    res.status(500).json(err)
  }
})
//admin db2 get product
productRouter.get("/", paginationMiddleware(50), async (req: ExtendedRequest, res: Response) => {
  const qNew = req.query.new;
  // const qCategory = req.query.category;
  const page = parseInt(req.query.page as string) || 1;
  try {

    const totalDataLength = await Cars.count();

    // Calculate the total number of pages based on the pageSize and totalDataLength
    const totalPages = Math.ceil(totalDataLength / (req.pagination as any).limit);

    if (page < 1 || page > totalPages) {
      res.status(400).json({ error: "Invalid page number" });
      return;
    }



    const productCars = await Cars.find({
      order: { id: "desc" },
      skip: req.pagination?.startIndex,
      take: req.pagination?.limit,

    });

    res.status(200).json({
      data: productCars,
      totalLength: totalDataLength,
      currentPage: page,
      totalPages: totalPages,
    });

  } catch (err) {
    res.status(500).json(err);
  }
});


export default productRouter