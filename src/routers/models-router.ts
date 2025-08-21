import express from 'express';
import { Makes_Models } from '../entity/Makes';


const modelRouter = express.Router();


//models router for get all make and models
modelRouter.get("/make-models", async (req, res) => {
  try {
    const selectedMake = req.query.make;

    let models;

    if (selectedMake) {
      models = await Makes_Models.createQueryBuilder("makes_models")
        .where("LOWER(makes_models.make) = LOWER(:make)", { make: selectedMake })
        .andWhere("makes_models.type = :type", { type: 'Automobile' })
        .getMany();

    } else {
      const unfilteredModels = await Makes_Models.find({ where: { type: 'Automobile' } });
      models = unfilteredModels.filter(
        (value, index, self) => self.findIndex((m) => m.make === value.make) === index
      );
    }

    models?.sort((a, b) => {
      if (a.make !== b.make) {
        return a.make.localeCompare(b.make);
      }
      return a.model.localeCompare(b.model);
    });
    if (!models) {
      res.status(400).json("Make/Models not found");
      return;
    }
    res.status(200).json(models);
  } catch (err) {
    res.status(500).json("Internal Server Error");
  }



})


export default modelRouter