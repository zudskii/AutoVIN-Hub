import { Request, Response } from "express";
import publicService from "../services/public-service";
import ExtendedRequest from "../types/pagination-types";
import { Cars } from "../entity/Product";
import countService from "../services/count-service";


class publicController {
    async randomCars(_: Request, res: Response, filter: string) {
        try {
            const randomCars = await publicService.getRandomCar(15, filter);
            res.status(200).json(randomCars);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
    async recentCars(_: Request, res: Response, filter: string) {
        try {
            const randomCars = await publicService.getRecentCar(20, filter);
            res.status(200).json(randomCars);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
    async popularCars(_: Request, res: Response, filter: string) {
        try {
            const randomCars = await publicService.getPopularCar(20, filter);
             
            const sanitizedCars = randomCars.map(({ by_admin, ...other }) => other);

            res.status(200).json(sanitizedCars);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
    async newestCars(_: Request, res: Response, filter: string) {
        try {
            const randomCars = await publicService.getNewestCar(20, filter);
            res.status(200).json(randomCars);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
    async oldCars(_: Request, res: Response, filter: string) {
        try {
            const randomCars = await publicService.getOldCar(20, filter);
            res.status(200).json(randomCars);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
    async vinDecoder(req: Request, res: Response, filter: string) {
        try {
            const name = req.params.name;
            const randomCars = await publicService.getvinDecoder(15, name, filter);
            res.status(200).json(randomCars);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    async recentVins(req: Request, res: Response, filter: string) {
        try {
            const name = req.params.name;
            const randomCars = await publicService.getRecentvinDecoder(15, name, filter);
            res.status(200).json(randomCars);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }


    async searchByVin(req: Request, res: Response, filter: string) {
        const { vin } = req.params;
        try {
            const productVin = await
                publicService.getCarByVinOrLot(vin.toUpperCase(), filter);
            if (!productVin) {
                res.status(403).json("Product not Found");
                return;
            }

            const {by_admin,car_hidden,hidden_car_from_web,...other}:any = productVin;
            res.status(200).json(other)
        } catch (err) {
            res.status(500).json(err)
        }
    }
    async searchByVinAndMakes(req: Request, res: Response, filter: string) {
        const { make,vin} = req.params;
        try {
            const productVin = await
                publicService.getCarByVinAndMakes(vin.toUpperCase(),make, filter);
            if (!productVin) {
                res.status(403).json("Product not Found");
                return;
            }
            res.status(200).json(productVin)
        } catch (err) {
            res.status(500).json(err)
        }
    }
    
    async searchByMakes(req: ExtendedRequest, res: Response, filter: string) {
        try {
            const { make } = req.params;
            const page = parseInt(req.query.page as string) || 1;
            console.info(make)
            if (page > 50) {
                res.status(403).json({ error: "Access denied. Maximum 50 pages allowed." });
                return;
            }
   
            if (page < 1 || !make) {
                res.status(400).json({ error: "Invalid page number" });
                return;
            }
            
            const productVin = await
                publicService.getCarByMakes(req.pagination?.startIndex as number, req.pagination?.limit as number,make, filter);
            if (!productVin) {
                res.status(403).json("Product not Found");
                return;
            }
            res.status(200).json(productVin)
        } catch (err) {
            res.status(500).json(err)
        }
    }

    async searchByLot(req: Request, res: Response, filter: string) {
        const lot = req.params.lot;

        const source = req.useragent?.source;
        const isMobile = req.useragent?.isMobile;
        const isDesktop = req.useragent?.isDesktop;
        const isBot = req.useragent?.isBot;

        console.info(req?.clientIp, req?.url);
        console.info('User-Agent:', source);
        console.info('Is Mobile:', isMobile);
        console.info('Is Desktop:', isDesktop);
        console.info('Is Bot:', isBot);

        try {
            const productId = await publicService.getProductByLot(lot, filter);

            if (!productId) {
                res.status(403).json("Product not Found");
                return;
            }

            res.status(200).json(productId)
        } catch (err) {
            res.status(500).json(err)
        }
    }

    async publicCars(req: ExtendedRequest, res: Response, filter: string) {
        try {
            const page = parseInt(req.query.page as string) || 1;

            if (page > 50) {
                res.status(403).json({ error: "Access denied. Maximum 50 pages allowed." });
                return;
            }
            // const totalDataLength = await countService.countCars(filter);
            // Calculate the total number of pages based on the pageSize and totalDataLength
            // const totalPages = Math.ceil(totalDataLength / (req.pagination as any).limit);
            if (page < 1 ) {
                res.status(400).json({ error: "Invalid page number" });
                return;
            }
            const productCars = await publicService.getPublicCars(req.pagination?.startIndex as number, req.pagination?.limit as number, filter);
            const filteredCars = productCars.filter(car => car.hidden_car_from_web == null || car.hidden_car_from_web.auchistory == false);
            res.status(200).json({
                data: filteredCars,
                totalLength: 0,
                currentPage: page,
                totalPages: 0,
            });
        } catch (err) {
            res.status(500).json(err);
        }
    }

    async publicByNameAndModelAndYear(req: ExtendedRequest, res: Response, filter: string) {
        const { make, model, year }: { make?: string, model?: string, year?: string } = req.query;

        if (!make || !year || !model) {
            res.status(400).json({ error: "Please provide name, year and model" });
            return;
        }

        if(make === undefined || year === undefined || model === undefined) {
            res.status(400).json({error:"Invalid query parameters"});
            return;
        }
        if(make === "undefined" || year === "undefined"|| model === "undefined") {
            res.status(400).json({error:"Invalid query parameters"});
            return;
        }
        const page = parseInt(req.query.page as string) || 1;

        if (page < 1) {
            res.status(400).json({ error: "Invalid page number" });
            return;
        }
        if (page > 50) {
            res.status(403).json({ error: "Access denied. Maximum 25 pages allowed." });
            return;
        }
        try {
   
            let totalDataLength;
            let productCars: Cars[] = [];

            if (make == 'all-makes' && year == "all-years" && model == "all-models") {
                // totalDataLength = await countService.countCars(filter);
                productCars = await publicService.getPublicCars(req.pagination?.startIndex as number, req.pagination?.limit as number, filter);
            } else if (make !== 'all-makes' && year == "all-years" && model == "all-models") {
                // totalDataLength = await countService.countCarsByName(make, filter);
                productCars = await publicService.getCarsByName(req.pagination?.startIndex as number, req.pagination?.limit as number, make, filter);
            } else if (make !== 'all-makes' && model !== "all-models" && year == "all-years") {
                // totalDataLength = await countService.countCarsByNameAndModel(make, model, filter);
                productCars = await publicService.getCarsByNameAndModel(req.pagination?.startIndex as number, req.pagination?.limit as number, make, model, filter);
            } else if (make !== 'all-makes' && year !== "all-years" && model !== "all-models") {
                // totalDataLength = await countService.countCarsByNameAndModelAndYear(make, model, year, filter);
                productCars = await publicService.getCarsByNameAndModelAndYear(req.pagination?.startIndex as number, req.pagination?.limit as number, make, model, year, filter);
            } else {
                throw new Error("Invalid parameters");
            }
            
            if (productCars.length === 0) {
                res.status(403).json("Product not Found");
                return;
            }
     
            // Calculate the total number of pages based on the pageSize and totalDataLength
            // const totalPages = Math.ceil(totalDataLength as number / (req.pagination as any).limit);
            const filteredCars = productCars.filter(car => car.hidden_car_from_web == null || car.hidden_car_from_web.auchistory == false);
            res.status(200).json({
                data: filteredCars,
                totalLength: totalDataLength,
                currentPage: page,
                totalPages: 0,
            });
        } catch (err) {
            res.status(500).json(err);
        }
    }

    async publicByNameAndModelAndYearCheck(req: ExtendedRequest, res: Response, filter: string) {
        const { make, model, year }: { make?: string, model?: string, year?: string } = req.query;

        if (!make || !year || !model) {
            res.status(400).json({ error: "Please provide name, year and model" });
            return;
        }

        if(make === undefined || year === undefined || model === undefined) {
            res.status(400).json({error:"Invalid query parameters"});
            return;
        }
        if(make === "undefined" || year === "undefined"|| model === "undefined") {
            res.status(400).json({error:"Invalid query parameters"});
            return;
        }
        const page = parseInt(req.query.page as string) || 1;

        if (page < 1) {
            res.status(400).json({ error: "Invalid page number" });
            return;
        }
        if (page > 50) {
            res.status(403).json({ error: "Access denied. Maximum 25 pages allowed." });
            return;
        }
        try {
   
            let totalDataLength;
            let productCars: Cars[] = [];

            if (make == 'all-makes' && year == "all-years" && model == "all-models") {
                // totalDataLength = await countService.countCars(filter);
                productCars = await publicService.getPublicCars(req.pagination?.startIndex as number, req.pagination?.limit as number, filter);
            } else if (make !== 'all-makes' && year == "all-years" && model == "all-models") {
                // totalDataLength = await countService.countCarsByName(make, filter);
                productCars = await publicService.getCarsByName(req.pagination?.startIndex as number, req.pagination?.limit as number, make, filter);
            } else if (make !== 'all-makes' && model !== "all-models" && year == "all-years") {
                // totalDataLength = await countService.countCarsByNameAndModel(make, model, filter);
                productCars = await publicService.getCarsByNameAndModel(req.pagination?.startIndex as number, req.pagination?.limit as number, make, model, filter);
            } else if (make !== 'all-makes' && year !== "all-years" && model !== "all-models") {
                // totalDataLength = await countService.countCarsByNameAndModelAndYear(make, model, year, filter);
                productCars = await publicService.getCarsByNameAndModelAndYear(req.pagination?.startIndex as number, req.pagination?.limit as number, make, model, year, filter);
            } else {
                throw new Error("Invalid parameters");
            }
            
            if (productCars.length === 0) {
                res.status(403).json("Product not Found");
                return;
            }
     
            // Calculate the total number of pages based on the pageSize and totalDataLength
            // const totalPages = Math.ceil(totalDataLength as number / (req.pagination as any).limit);
            const filteredCars = productCars.filter(car => car.hidden_car_from_web == null || car.hidden_car_from_web.checkedvin == false);
            res.status(200).json({
                data: filteredCars,
                totalLength: totalDataLength,
                currentPage: page,
                totalPages: 0,
            });
        } catch (err) {
            res.status(500).json(err);
        }
    }

    async publicByNameAndModelAndYearAndVin(req: Request, res: Response, filter: string) {
        const { make, model, year, vin } = req.params;
        if((make  && year && model  && vin) === "undefined" || vin === "undefined" || (make && model && year) === "undefined") {
            res.status(400).json({error:"Invalid query parameters"});
            return;
        }

        try {
            const source = req.useragent?.source;
            const isMobile = req.useragent?.isMobile;
            const isDesktop = req.useragent?.isDesktop;
            const isBot = req.useragent?.isBot;
            console.info(req?.clientIp, req?.url);
            console.info('User-Agent:', source);
            console.info('Is Mobile:', isMobile);
            console.info('Is Desktop:', isDesktop);
            console.info('Is Bot:', isBot);
            

            const productVin = await
                publicService.getCarsByNameAndModelAndYearAndVin(make, model, year, vin.toUpperCase(), filter);
            if (!productVin) {
                res.status(403).json("Product not Found");
                return;
            }
            const {by_admin,car_hidden,hidden_car_from_web,...other}:any = productVin;
            res.status(200).json(other);
        } catch (err) {
            res.status(500).json(err)
        }
    }

    async publicByNameAndModelAndYearAndVinCheck(req: Request, res: Response, filter: string) {
        const { make, model,  vin } = req.params;
        if((make   && model  && vin) === "undefined" || vin === "undefined" || (make && model ) === "undefined") {
            res.status(400).json({error:"Invalid query parameters"});
            return;
        }

        try {
            const source = req.useragent?.source;
            const isMobile = req.useragent?.isMobile;
            const isDesktop = req.useragent?.isDesktop;
            const isBot = req.useragent?.isBot;
            console.info(req?.clientIp, req?.url);
            console.info('User-Agent:', source);
            console.info('Is Mobile:', isMobile);
            console.info('Is Desktop:', isDesktop);
            console.info('Is Bot:', isBot);
            

            const productVin = await
                publicService.getCarsByNameAndModelAndYearAndVin("", "", "", vin.toUpperCase(), filter);
            if (!productVin) {
                res.status(403).json("Product not Found");
                return;
            }
            const {by_admin,car_hidden,hidden_car_from_web,...other}:any = productVin;
            res.status(200).json(other);
        } catch (err) {
            res.status(500).json(err)
        }
    }

    async suggestModels(req: Request, res: Response, filter?: string) {
        const name = req.params.name;
     
         if(name.includes("undefined") ) {
            res.status(400).json({error:"Invalid query parameters"});   
            return;
         }; 

        try {
            const randomCars = await publicService.getModelsByvinDecoder(15, name, filter as string);
            res.status(200).json(randomCars);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
    async suggestHomeModels(req: Request, res: Response, filter?: string) {
        const name = req.params.name;
     
         if(name.includes("undefined") ) {
            res.status(400).json({error:"Invalid query parameters"});   
            return;
         }; 

        try {
            const randomCars = await publicService.getHomeModelsByvinDecoder(15, name, filter as string);
            res.status(200).json(randomCars);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
}

export default new publicController();