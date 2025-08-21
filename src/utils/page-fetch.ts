import cheerio from "cheerio";
import puppeteer from 'puppeteer-extra';
import SleathPlugin from 'puppeteer-extra-plugin-stealth';
import { Cars } from "../entity/Product";
import copartIaaiFetch from "./copart-iaai-fetch";
import { scrapeCarDetails } from "./singlepage-scraping";
puppeteer.use(SleathPlugin());



export async function fetchAndSaveData(
    page: number, yearFrom?: number, yearTo?: number, auctype?: string, make?: string, model?: string, orderBy?: string,
): Promise<void> {
    try {
        console.log(`https://bid.cars/app/search/archived/request?search-type=filters&type=Automobile&make=${make ? make : `All`}&model=${model ? model : `All`}&year-from=${yearFrom}&year-to=${yearTo}${auctype ? `&auction-type=${auctype}` : ""}${orderBy ? `&order-by=${orderBy}` : ""}&page=${page}`);
        const cutoffDate = new Date('2023-01-01');

        const url = `https://bid.cars/app/search/archived/request?search-type=filters&type=Automobile&make=${make ? make : `All`}&model=${model ? model : `All`}&year-from=${yearFrom}&year-to=${yearTo}${auctype ? `&auction-type=${auctype}` : ""}${orderBy ? `&order-by=${orderBy}` : ""}&page=${page}`;

        const browser = await puppeteer.launch({ headless: true });
        const pages = await browser.newPage();


        await pages.goto(url, { waitUntil: 'networkidle2' });

        const apiResponsePromise = new Promise((resolve) => {
            pages.on('response', async (response) => {
                if (response.url().includes('api-endpoint')) { // Adjust this to match the API URL
                    const jsonResponse = await response.json();
                    resolve(jsonResponse);
                }
            });
        });





        // Wait for API response
        const apiResponse = await apiResponsePromise;

        // Log the JSON response
        console.log(apiResponse);

        // for (const carData of parsedData) {
        //     console.log(carData?.vin)

        //     const existingCar = await Cars.findOne({ where: { vin: carData.vin } });

        //     // Skip if a car with the same vin already exists
        //     if (existingCar) {
        //         console.log(`Skipping car with vin ${carData.vin} as it already exists.`);
        //         continue;
        //     }

        //     const prebidCloseTime = new Date(carData.prebid_close_time);
        //     if (prebidCloseTime < cutoffDate) {
        //         console.log(`Skipping car with vin ${carData.vin} as prebid_close_time is earlier than 2022.`);
        //         continue;
        //     }

        //     // Ensure the folder exists

        //     // const imgArray: string[] = [];

        //     // const response = await axios.get(`https://vins.doctor/lots/2023_gmc_terrain_${carData?.vin.toUpperCase()}`);

        //     // const $ = cheerio.load(response.data);
        //     // const parentDivImg = $('.owl-carousel.car-page-carousel.owl-theme');

        //     // // Loop over each child div within the parent div
        //     // parentDivImg.children('.item.car-img-wrap').each((_, div) => {
        //     //     // Find the img element within the current div and get its src attribute
        //     //     const src = $(div).find('img').attr('src');

        //     //     // Add the src to the array
        //     //     imgArray.push(src as any);
        //     // });





        //     // if (imgArray.length === 0) {
        //     //     console.log(`Skipping car with vin ${carData.vin} ,because car images not exists`);
        //     //     continue;
        //     // }





        //     const newCar = Cars.create({
        //         ...carData,
        //         // imgUrls: imgArray,

        //     });

        //     // Save the new car entity to the database
        //     await newCar.save();

        //     console.log(`!done ${carData.tag}, ${carData.lot}`)






        // }
        await browser.close();

        console.log(`Data from page ${page} fetched and saved successfully`);
    } catch (error) {
        console.log(`Error fetching and saving data for page ${page}:` + error);
    }
}

export async function scarp_from_bid(pages: number, yearFrom?: number, yearTo?: number, auctype?: string, make?: string, model?: string, orderBy?: string,): Promise<void> {
    try {
        const browser = await puppeteer.launch({ headless: false });
        const [page] = await browser.pages();

        const cutoffDate = new Date('2023-01-01');

        const url = `https://bid.cars/app/search/archived/request?search-type=filters&type=Automobile&year-from=${yearFrom}&year-to=${yearTo}&make=${make ? make : `All`}&model=${model ? model : `All`}${auctype ? `&auction-type=${auctype}` : ""}${orderBy ? `&order-by=${orderBy}` : ""}&page=${pages}`;

        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');

        await page.goto(url, { waitUntil: "networkidle2", });

        await page.waitForSelector('body');
        const content = await page.content();

        const $ = cheerio.load(content);

        const htmltoJson = $('body').html();
        const dataJson = JSON.parse(htmltoJson as string)

        const arr = [];
        arr.push(dataJson);




        for (const item of arr) {

            for (const product of item?.data) {
                try {


                    const existingCar = await Cars.findOne({ where: { vin: product?.vin } });

                    // Skip if a car with the same vin already exists
                    if (existingCar) {
                        console.log(`Skipping car with vin ${product?.vin} as it already exists.`);
                        continue;
                    }

                    // const { carmainDataObject, carSecondaryDataObject, cartertiaryDataObject } = await scrapeCarDetails(product?.lot, product?.tag);

                    // if (Object.values(carmainDataObject).length === 0 || Object.values(carSecondaryDataObject).length === 0 || Object.values(cartertiaryDataObject).length === 0) {

                    //     console.log(`Skipping car with vin ${product?.vin} as carDataObject or conditionDataObject is empty.`);
                    //     continue;
                    // }

                    // console.log(carmainDataObject, carSecondaryDataObject, cartertiaryDataObject);

                    // const client = new ZenRows("82ce6f03752ae2512f1ed403f4074c8740db6e97");
                    // const url = `https://auctionauto.org/api/lot/${lotNumber}`;
                    // const request = await client.get(url, {

                    //     "premium_proxy": true
                    // });
                    // const imgData = await request?.json();
                    // console.log(imgData);




                    // const response = await axios.post(`https://bid.cars/app/set-timezone?url=/en/lot/${product?.lot}/${product?.tag}?archived=true&timezone=Pacific/Samoa`, {
                    //     headers: {
                    //         'Authority': 'httpbin.org',
                    //         'Cache-Control': 'max-age=0',
                    //         'Sec-Ch-Ua': '"Chromium";v="92", " Not A;Brand";v="99", "Google Chrome";v="92"',
                    //         'Sec-Ch-Ua-Mobile': '?0',
                    //         'Upgrade-Insecure-Requests': '1',
                    //         'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.107 Safari/537.36',
                    //         'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9',


                    //     },
                    //    maxRedirects:5
                    // })
                    // const imgData = response;
                    // console.log(imgData)

                    const lotNumber = product?.lot?.replace(`${product?.lot?.startsWith("1-") ? "1-" : "0-"}`, "");


                    // const response = await axios.get(`https://www.copart.com/public/data/lotdetails/solr/lot-images/${lotNumber}`, {
                    //     headers: {
                    //         'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
                    //         "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36`,
                    //         "Content-Type": "application/x-www-form-urlencoded",
                    //         // "Cookie": "g2usersessionid=00e648793e99ec9ad97b9aae07e39a09; G2JSESSIONID=CFA97B121D4507F615716E7ABE716369-n1; incap_ses_1083_242093=zv4aUM61om8ARgEO9JYHDz7PgGcAAAAA+Q1knGNhYlcH0uuJAvOXNQ==; nlbi_242093=T+0WF8seFhI1Keagie/jegAAAACuL398D2i0bcP5ilIWoUjf; visid_incap_242093=oVV4msQfT5KzAK+zazeaoTjPgGcAAAAAQUIPAAAAAABRJtAzNybszdqAOxilin0T"
                    //     },
                    //     maxRedirects:0,
                    // })
                    // const imgData = response?.data;


                    //  console.log(imgData)

                    // var imgData: any = [];

                    if (product?.lot?.startsWith("0")) {
                        try {

                            // const dataMap = await copartIaaiFetch?.from_iaai(`https://www.iaai.com/Search?keyword= ${lotNumber}`, lotNumber);


                            // if (Object.values(dataMap).length === 0 || dataMap?.imgUrls.length === 0) {
                                const carName = product?.name?.split(" ");
                                const { single_data_bidcars, imgUrls } = await scrapeCarDetails(product?.lot, product?.tag, lotNumber);

                                if (Object.values(single_data_bidcars).length === 0 || Object.values(imgUrls).length === 0) {
                                    console.log("Error Fetch from Iaai with bidcars" + lotNumber);
                                    continue;
                                }


                                // const newCar = Cars.create({
                                //     ...product,
                                //     imgUrls: imgUrls,
                                //     prebid_close_time: product?.prebid_close_time_lang?.en,
                                //     name: product?.name,
                                //     key_type: product?.specs?.key_info,
                                //     makes: carName?.[1],
                                //     model: single_data_bidcars?.model,
                                //     car_age: carName?.[0],
                                //     cylinder: single_data_bidcars?.cylinder,
                                //     engine: single_data_bidcars?.engine,
                                //     fuel_type: single_data_bidcars?.fuel_type,
                                //     transmission: single_data_bidcars?.transmission,
                                //     secondary_damage: single_data_bidcars?.secondary_damage,
                                //     body_style: single_data_bidcars?.body_style,
                                //     exterior_type: single_data_bidcars?.exterior_type,
                                //     drive_type: single_data_bidcars?.drive_type

                                // });
                                // await newCar.save();
                                console.log('Done from Iaai with bidcars result: ' + lotNumber);

                            // } else {
                            //     const newCar = Cars.create({
                            //         ...product,
                            //         imgUrls: dataMap?.imgUrls,
                            //         name: `${dataMap?.car_age} ${dataMap?.makes} ${dataMap?.model}` || product?.name,
                            //         prebid_close_time: product?.prebid_close_time_lang?.en,
                            //         key_type: product?.specs?.key_info,
                            //         makes: dataMap?.makes,
                            //         model: dataMap?.model,
                            //         car_age: dataMap?.car_age,
                            //         cylinder: dataMap?.cylinder,
                            //         engine: dataMap?.engine,
                            //         fuel_type: dataMap?.fuel_type,
                            //         transmission: dataMap?.transmission,
                            //         secondary_damage: dataMap?.secondary_damage,
                            //         body_style: dataMap?.bodyStyle,
                            //         exterior_type: dataMap?.exterior_type,
                            //         drive_type: dataMap?.drive_type

                            //     });
                            //     // // // Save the new car entity to the database
                            //     await newCar.save();
                            //     console.log('Done from Iaai: ' + lotNumber);
                            // }


                        } catch (err) {
                            console.log("Error from Main iaai fetcher: ", lotNumber);
                            continue;
                        }

                    } else if (product?.lot?.startsWith("1")) {
                        try {

                            const dataMap = await copartIaaiFetch.from_copart(`https://www.copart.com/public/data/lotdetails/solr/lot-images/${lotNumber}`);


                            if (dataMap?.imgUrls?.length === 0 || Object.values(dataMap?.data)?.length === 0) {
                                console.error(`No images/Data found for lot number: ${lotNumber}`);
                                continue;
                            }
                            const newCar = Cars.create({
                                ...product,
                                imgUrls: dataMap?.imgUrls,
                                name: `${dataMap?.data?.car_age} ${dataMap?.data?.makes} ${dataMap?.data?.model}` || product?.name,
                                prebid_close_time: product?.prebid_close_time_lang?.en,
                                key_type: product?.specs?.key_info,
                                makes: dataMap?.data?.makes,
                                model: dataMap?.data?.model,
                                car_age: dataMap?.data.car_age,
                                cylinder: dataMap?.data?.cylinder,
                                engine: dataMap?.data?.engine,
                                fuel_type: dataMap?.data?.fuel_type,
                                transmission: dataMap?.data?.transmission,
                                secondary_damage: dataMap?.data?.secondary_damage,
                                body_style: dataMap?.data?.bodyStyle,
                                exterior_type: dataMap?.data?.exterior_type,
                                drive_type: dataMap?.data?.drive_type

                            });

                            // // // Save the new car entity to the database
                            await newCar.save();
                            console.log('Done from Copart: ' + lotNumber);


                        } catch (err) {
                            console.log("Error fetch from copart", err);
                            continue;

                        }
                    }

                } catch (error) {
                    console.log(`Error fetching and saving data for page:` + error);
                    continue;
                }
            }
        };

        await browser.close();

    } catch (error) {
        console.log(`Error fetching and saving data for page:` + error);
        return error;
    }
}