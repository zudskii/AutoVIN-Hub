import axios from "axios";
import { AppDataSource } from "../data-source";
import { Makes_Models } from "../entity/Makes";
import cheerio from "cheerio";
import fs from "fs/promises";
import puppeteer from 'puppeteer-extra';
import SleathPlugin from 'puppeteer-extra-plugin-stealth';


puppeteer.use(SleathPlugin());
export async function scrap_models() {
    try {
     
        const browser = await puppeteer.launch({ headless: false });
        const [page] = await browser.pages();

        const cutoffDate = new Date('2023-01-01');

        const url = `https://bid.cars/app/search/toolbar-type/automobile`;

        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');

        await page.goto(url, { waitUntil: "networkidle2", });

        await page.waitForSelector('body');
        const content = await page.content();

        const $ = cheerio.load(content);

        const htmltoJson = $('body').html();
        const data = JSON.parse(htmltoJson as string)

       for (const item of data) {

        const { make, model } = item;

        // Save to database
        const makeModel = new Makes_Models();
        makeModel.make = make;
        makeModel.model = model;

        await AppDataSource.manager.save(makeModel);
       }
      console.log('done');
    }
    catch (err) {
        console.log(err);
    }
}