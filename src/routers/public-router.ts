import express, { Response } from 'express';
import useragent from 'express-useragent';
import ExtendedRequest from '../types/pagination-types';
import { paginationMiddleware } from '../utils/page-pagination';
import publicController from '../controllers/public-controller';

//setup router for public
const public_router = express.Router();
public_router.use(useragent.express());

//californiaincheck router
public_router.get("/random/product/auc", async (req, res) => {
  publicController.randomCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))")
});
public_router.get("/vehicle/auc", paginationMiddleware(15), async (req: ExtendedRequest, res: Response) => {
  publicController.publicCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))")
});
public_router.get('/cars/auc/:make/:model/:year/:vin', async (req, res) => {
  publicController.publicByNameAndModelAndYearAndVin(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))")
})
public_router.get("/cars/auc", paginationMiddleware(15), async (req: ExtendedRequest, res: Response) => {
  publicController.publicByNameAndModelAndYear(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))");
});
public_router.get('/suggest/auc/vin/:name', async (req, res) => {
  publicController.suggestModels(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))")
})
public_router.get('/suggest/auc/vin/card/:name', async (req, res) => {
  publicController.suggestHomeModels(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))")
})
public_router.get('/vins/auc/:name', async (req, res) => {
  publicController.recentVins(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))")
})
public_router.get('/suggest/auc/:name', async (req, res) => {
  publicController.vinDecoder(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))")
})
public_router.get('/get/auc/:vin', async (req, res) => {
  publicController.searchByVin(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))")
})

//checkedvin router
public_router.get('/get/check/:vin', async (req, res) => {
  publicController.searchByVin(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
})
public_router.get("/random/product/check", async (req, res) => {
  publicController.randomCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
})
public_router.get('/product/check/:lot', async (req, res) => {
  publicController.searchByLot(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
})

public_router.get("/newest/product/check", async (req, res) => {
  publicController.newestCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
});
public_router.get('/suggest/check/:name', async (req, res) => {
  publicController.vinDecoder(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
})

public_router.get('/suggest/check/vin/:name', async (req, res) => {
  publicController.suggestModels(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
})
public_router.get('/suggest/check/vin/card/:name', async (req, res) => {
  publicController.suggestHomeModels(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
})
public_router.get("/old/product/check", async (req, res) => {
  publicController.oldCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
});
public_router.get("/recent/product/check", async (req, res) => {
  publicController.recentCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
});
public_router.get('/cars/check/:make/:model/:vin', async (req, res) => {
  publicController.publicByNameAndModelAndYearAndVinCheck(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
})
public_router.get("/vehicle/checkedvin", paginationMiddleware(15), async (req: ExtendedRequest, res: Response) => {
  publicController.publicCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))")
});
public_router.get("/cars/check", paginationMiddleware(15), async (req: ExtendedRequest, res: Response) => {
  publicController.publicByNameAndModelAndYearCheck(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'checkedvin'))");
});

//damagedcarvin
public_router.get("/random/product/dcv", async (req, res) => {
  publicController.randomCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
});
public_router.get("/recent/product/dcv", async (req, res) => {
  publicController.recentCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
});
public_router.get("/popular/product/dcv", async (req, res) => {
  publicController.popularCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
});
public_router.get("/newest/product/dcv", async (req, res) => {
  publicController.newestCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
});
public_router.get("/old/product/dcv", async (req, res) => {
  publicController.oldCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
});
public_router.get('/get/dcv/:vin', async (req, res) => {
  publicController.searchByVin(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
})
public_router.get('/get/dcv/:make/:vin', async (req, res) => {
  publicController.searchByVinAndMakes(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
})
public_router.get('/get/dcv/product/make/:make', paginationMiddleware(30), async (req: ExtendedRequest, res: Response) => {
  publicController.searchByMakes(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
})
public_router.get('/product/auc/:lot', async (req, res) => {
  publicController.searchByLot(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'auchistory'))")
})
public_router.get('/product/dcv/:lot', async (req, res) => {
  publicController.searchByLot(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
})
public_router.get("/vehicle/dcv", paginationMiddleware(10), async (req: ExtendedRequest, res: Response) => {
  publicController.publicCars(req, res, "(cars.hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(cars.hidden_car_from_web, 'damagedcarvin'))")
});

export default public_router;