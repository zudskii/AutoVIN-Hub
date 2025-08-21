import { MakeType } from "@/types/types";
import { makeModelRequest, publicRequest } from "./requestMethods";

class requestUtils {
  async _getNewProduct() {
    try {
      const newProductdata = await publicRequest.get("/public/random/product/check");
      return newProductdata.data;
    } catch (err) {
      console.log(err)
    }
  }
  async _getSuggestProduct(name: string) {
    try {
      const SuggestProductdata = await publicRequest.get("/public/recent/product/check");
      return SuggestProductdata.data;
    } catch (err) { return [] }
  }
  async _getRecentProduct() {
    try {
      const SuggestProductdata = await publicRequest.get("/public/recent/product/check");
      return SuggestProductdata.data;
    } catch (err) { return [] }
  }
  async _getOldestYear() {
    try {
      const SuggestProductdata = await publicRequest.get("/public/old/product/check");
      return SuggestProductdata.data;
    } catch (err) { return [] }
  }
  async _getProductById(lot: string) {
    try {
      const productById = await publicRequest.get("/public/product/check/" + lot);
      return productById.data;
    } catch (err) {
      return {};
    }
  }
  async _getProductByVin(vin: string) {
    try {
      const productByVin = await publicRequest.get("/public/get/check/" + vin);
      return productByVin.data;
    } catch (err) {
      return err;
    }
  }
  async getModels(setModels: React.Dispatch<React.SetStateAction<MakeType[]>>, make: string) {
    try {
      const response = await makeModelRequest.get(`/make-models?make=${make}`);
      setModels(response.data);
    } catch (err) {
      console.log(err)
    }
  }

  async getMakes(setMakes: React.Dispatch<React.SetStateAction<MakeType[]>>) {
    try {
      const response = await makeModelRequest.get('/make-models')
      setMakes(response?.data)
    } catch (error) {
      console.log(error)
    }
  }

  async _getProductByQuery(query: string, vehiclePageCount: number | string) {
    try {
      const productByQuery = await publicRequest.get(
        "/public/vehicle?searchVehicle=" + query + "&page=" + vehiclePageCount
      );
      return productByQuery.data;
    } catch (err) {
      return err;
    }
  }

  async _getProductsByVin(make?: string) {
    try {
      const productByQuery = await publicRequest.get(`/public/suggest/check/vin/${make}`);
      return productByQuery?.data;
    } catch (err) {
      return { data: [] }
    }
  }

  async _getProductsByMake(make?: string) {
    try {
      const productByQuery = await publicRequest.get(`/public/suggest/check/vin/card/${make}`);
      return productByQuery?.data;
    } catch (err) {
      return { data: [] }
    }
  }
  async _getProductsByUpdate(make?: string, model?: string, year?: string, vehiclePageCount?: number | string) {
    try {
      const productByQuery = await publicRequest.get(`/public/cars/check?make=${make ? make : "all-makes"}&model=${model ? model : "all-models"}&year=${year ? year : "all-years"}&page=${vehiclePageCount}`);
      return productByQuery?.data;
    } catch (err) {
      return { data: [] }
    }
  }
  async getCarByVin(
    make?: string,
    model?: string,
    vin?: string
  ) {
    try {
      const productById = await publicRequest.get(`/public/cars/check/${make}/${model}/${vin}`);
      return productById.data;
    } catch (err) {
      return []

    }
  }
};


export default new requestUtils();
