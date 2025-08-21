import axios from "axios";
import { readCookiesFromFile } from "./cookie-get";
import cheerio from "cheerio";



class CopartIaaiFetch {
    private async makeRequestWithRetry(url: string, cookie: string, maxRetries = 5) {
        let attempt = 0;
        let response = null;
        // Retry loop
        while (attempt < maxRetries) {
            try {

                // Make the request
                response = await axios.get(url, {
                    headers: {

                        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
                        "Accept-Encoding": "gzip, deflate, br, zstd",
                        "Host": "www.copart.com",
                        "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36`,
                        "Content-Type": "application/x-www-form-urlencoded",
                        "Cookie": `${cookie}`,
                        
                    },
                    maxRedirects: 0

                }
                );

                // If request is successful, break out of the loop
                break;
            } catch (error) {
                if (error.response && (error.response.status === 403 || error.response.status === 503 || error.response.status === 302)) {
                    // If the error is 403, retry the request
                    attempt++;
                    console.log(`Attempt ${attempt} failed with status 403. Retrying...`);
                    if (attempt >= maxRetries) {
                        console.log('Max retries reached. Request failed.');
                        throw error; // Throw error after maximum retries
                    }
                } else {
                    // For other errors, throw them immediately
                    console.error('Request failed:', error);
                    throw error;
                }
            }
        }
        return response;
    }
    public async from_copart(url: string) {
        try {

            const cookie = readCookiesFromFile("cookie_copart.txt") as string;
     
            const response = await this.makeRequestWithRetry(url, cookie);
            const data = response?.data?.data;
            const mapNonMissingFields = (source: any, mappings: any) => {
                const result: any = {};
                for (const [key, path] of Object.entries(mappings)) {
                    const value = (path as any).split('.').reduce((acc: any, curr: any) => acc && acc[curr], source);
                    if (value !== undefined && value !== null) {
                        result[key] = value;
                    }
                }
                return result;
            };

            const dataMappings = {
                model: "lotDetails.lmg",
                makes: "lotDetails.mkn",
                car_age: "lotDetails.lcy",
                engine: "lotDetails.egn",
                drive_type: "lotDetails.drv",
                exterior_type: "lotDetails.clr",
                secondary_damage: "lotDetails.sdd",
                cylinder: "lotDetails.cy",
                transmission: "lotDetails.tsmn",
                imgUrls: "imagesList.IMAGE",
                fuel_type: "lotDetails.ft",
            }



            const dataMap = mapNonMissingFields(data, dataMappings)
            return { data: dataMap, imgUrls: dataMap.imgUrls?.map((img: any) => img?.highResUrl) };
        } catch (err) {
            console.log(err);
            return { data: {}, imgUrls: [] };
        }

    }


    public async from_iaai(url: string, lotNumber: string) {

        try {
            const cookie = readCookiesFromFile("cookie-iaai.txt");
            const response = await axios.get(url, {
                headers: {
                    'Accept': '*/*',
                    "Host": "www.iaai.com",
                    "Accept-Encoding": "gzip, deflate, br",
                    "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36`,
                    "Content-Type": "text/css",
                    "Cookie": `${cookie}`
                },
                maxRedirects: Infinity,
            })

            const $_1 = cheerio?.load(response?.data);
            const values = $_1('#GBPSeachVehicleSalvageIds').val() as string;
            const lotNumbers = values?.split(" ");

            // If the array has more than one value, return null
            if (lotNumbers?.length > 1) {
                return null;
            }
            const value = lotNumbers?.[0];
            const response_vehicle = await axios.get(`https://www.iaai.com/VehicleDetail/${value}~US`, {
                headers: {
                    'Accept': '*/*',
                    "Host": "www.iaai.com",
                    "Accept-Encoding": "gzip, deflate, br",
                    "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36`,
                    "Content-Type": "text/css",
                    "Cookie": `${cookie}`
                },
                maxRedirects: Infinity,
            })

            const $ = cheerio?.load(response_vehicle?.data);
            const pageTitle = $?.('script#ProductDetailsVM')?.text();

            const parsedData = JSON?.parse(pageTitle); // Parse the JSON string

            // Extract data from parsed JSON
            const inventoryImage = parsedData?.inventoryView?.imageDimensions;
            const inventory = parsedData?.inventoryView?.attributes;
            const carData = {
                stock: inventory?.StockNumber,
                model: inventory?.Model || "N/A",
                makes: inventory?.Make || "N/A",
                car_age: inventory?.Year || "N/A",
                engine: inventory?.EngineInformation || "N/A",
                drive_type: inventory?.DriveLineTypeDesc || "N/A",
                exterior_type: inventory?.ExteriorColor || "N/A",
                secondary_damage: inventory?.SecondaryDamageDesc || "N/A",
                cylinder: inventory?.Cylinders || "N/A",
                transmission: inventory?.Transmission || "N/A",
                imgUrls: inventoryImage?.keys?.$values?.map((item: any) => `https://vis.iaai.com/resizer?imageKeys=${item?.k}&width=845&height=633`) || [],
                fuel_type: inventory?.FuelTypeDesc || "N/A",
                body_style: inventory?.BodyStyleName || "N/A",
            };

            if (carData?.stock !== lotNumber) {

                return null;
            }

            return carData;
        } catch (err) {

            return err;
        }
    }
}


export default new CopartIaaiFetch;