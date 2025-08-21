import { makeModelRequest, publicRequest } from "./requestMethods";

class requestUtils  {
 async _getMakes() {
    try {
      const newProductdata = await makeModelRequest.get("/make-models");
      return newProductdata.data;
    } catch (err) { }
  }
  async _getNewProduct ()  {
    try {
      const newProductdata = await publicRequest.get("/public/random/product/dcv");
      return newProductdata.data;
    } catch (err) { }
  }
 async _getRecentProduct ()  {
    try {
      const newProductdata = await publicRequest.get("/public/recent/product/dcv");
      return newProductdata.data;
    } catch (err) { }
  }
 async  _getPopularProduct () {
    try {
      const newProductdata = await publicRequest.get("/public/popular/product/dcv");
      return newProductdata.data;
    } catch (err) { }
  }
  async _getNewestProduct () {
    try {
      const newProductdata = await publicRequest.get("/public/newest/product/dcv");
      return newProductdata.data;
    } catch (err) { }
  }
  async _getoldProduct () {
    try {
      const newProductdata = await publicRequest.get("/public/old/product/dcv");
      return newProductdata.data;
    } catch (err) { }
  }

 async _getSuggestProduct() {
    try {
      const SuggestProductdata = await publicRequest.get("/public/random/product/dcv");
      return SuggestProductdata.data;
    } catch (err) { }
  }
  async _getProductById (lot: string)  {
    try {
      const productById = await publicRequest.get("/public/product/dcv/" + lot);
      return productById.data;
    } catch (err) {
      return err;
    }
  }
 async _getProductByVin(vin: string) {
    try {
      const productByVin = await publicRequest.get("/public/get/dcv/" + vin);
      return productByVin.data;
    } catch (err) {
      return err;
    }
  }
 async _getProductByQuery(query: string, vehiclePageCount: number | string)  {
    try {
      const productByQuery = await publicRequest.get(
        "/public/vehicle?searchVehicle=" + query + "&page=" + vehiclePageCount
      );
      return productByQuery.data;
    } catch (err) {
      return err;
    }
  }
  async _getProductsByUpdate(vehiclePageCount:number|string)  {
    try {
      const productByQuery = await publicRequest.get("/public/vehicle/dcv/?page=" + vehiclePageCount);
      return productByQuery.data;
    } catch (err) {
      return err;
    }
  }
};


export default new requestUtils();
