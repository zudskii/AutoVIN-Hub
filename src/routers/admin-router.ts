import { AppDataSource } from "../data-source";
import { Admin } from "../entity/Admin";
import { verifyTokenAndAdmin } from "../utils/token-verify";
import express from "express";
import CryptoJS from "crypto-js"

const adminRouter = express.Router();

//admin user get by id 
adminRouter.get("/find/:id", verifyTokenAndAdmin, async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await Admin.createQueryBuilder().where("id  = :id", { id: userId }).getOne();
    if (!user) {
      res.status(404).json('User not found');
      return;
    }

    const { password, ...others } = user;
    res.status(200).json(others);
  } catch (err) {
    res.status(500).json(err);
  }
});

//admin user get all
adminRouter.get("/", verifyTokenAndAdmin, async (req, res) => {
  const query = req.query.new;
  try {
    const users = query
      ? await Admin.find({ order: { id: "ASC" }, take: 5 })
      : await Admin.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});

//admin user edit by id
adminRouter.put("/:id", verifyTokenAndAdmin, async (req, res) => {
  const userId = req.params.id;
  
  try {
    // Find the user by ID
    const user = await Admin.createQueryBuilder().where("id = :id", { id: userId }).getOne();

    if (!user) {
      res.status(404).json("User not found");
      return;
    }

    // Check if the provided email is already taken by another user
    if (req.body?.email && req.body.email !== user.email) {
      const userByEmail = await Admin.findOne({ where: { email: req.body.email } });

      if (userByEmail) {
        res.status(409).json(`${req.body.email} Email already taken`);
        return;
      }
    }
    if (req.body.password) {
      req.body.password = CryptoJS.AES.encrypt(
        req.body.password,
        process.env.PASS_SEC as string
      ).toString();
    }
    // Update the user with the new data
    await AppDataSource
      .createQueryBuilder()
      .update(Admin)
      .set({
        user_name: req.body.username,
        last_name: req.body.lastname,
        first_name: req.body.name,
        isAdmin: req.body.isAdmin,
        email: req.body.email,
        phone: req.body.phone,
        password: req.body.password,
        imgName: req.body.imgName
      })
      .where("id = :id", { id: userId })
      .execute()

    res.status(200).json("user updated succcessfully");
  } catch (err) {
    console.info(err)
    res.status(500).json(err);
  }
});

//admin user deactive by admin
adminRouter.delete("/delete/:id", verifyTokenAndAdmin, async (req, res) => {
  try {
    await Admin.delete(req.params.id);
    res.status(200).json({ message: "User has been deleted..." });
  } catch (err) {
    res.status(500).json(err);
  }
});


export default adminRouter