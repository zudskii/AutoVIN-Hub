import axios, { AxiosResponse } from "axios";
import puppeteer from "puppeteer-extra";
import fs from "fs";



export async function getCookie_copart(url: string) {
    try {
        const browser = await puppeteer.launch({
            headless: false, // Run browser in non-headless mode for debugging
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-blink-features=AutomationControlled', // Avoid headless detection
            ],
        });

        const page = await browser.newPage();

        // Set user agent to mimic a real browser
        await page.setUserAgent(
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
        );
     
        // Go to the URL
        await page.goto(url, { waitUntil: "networkidle2" });

        // Extract cookies after all JavaScript has run
        const cookies = await page.cookies();


        // Format cookies as a header
        const cookieHeader = cookies.map(c => `${c.name}=${c.value}`).join("; ");

        saveCookiesToFile(cookieHeader,"cookie_copart.txt");
        await browser.close();

        return null;
    } catch (error) {
        console.error('Error fetching cookies:', error);
        return;
    }
}

export async function getCookie_iaai(url: string) {
    try {
        const browser = await puppeteer.launch({
            headless: false, // Run browser in non-headless mode for debugging
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-blink-features=AutomationControlled', // Avoid headless detection
            ],
        });

        const page = await browser.newPage();

        // Set user agent to mimic a real browser
        await page.setUserAgent(
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
        );
     
        // Go to the URL
        await page.goto(url, { waitUntil: "networkidle2" });

        // Extract cookies after all JavaScript has run
        const cookies = await page.cookies();


        // Format cookies as a header
        const cookieHeader = cookies.map(c => `${c.name}=${c.value}`).join("; ");

        saveCookiesToFile(cookieHeader, "cookie-iaai.txt");
        await browser.close();

        return null;
    } catch (error) {
        console.error('Error fetching cookies:', error);
        return;
    }
}

export async function getCookie_bidcars(url: string) {
    try {
        const browser = await puppeteer.launch({
            headless: false, // Run browser in non-headless mode for debugging
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-blink-features=AutomationControlled', // Avoid headless detection
            ],
        });

        const page = await browser.newPage();

        // Set user agent to mimic a real browser
        await page.setUserAgent(
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
        );
     
        // Go to the URL
        await page.goto(url, { waitUntil: "networkidle2" });

        // Extract cookies after all JavaScript has run
        const cookies = await page.cookies();


        // Format cookies as a header
        const cookieHeader = cookies.map(c => `${c.name}=${c.value}`).join("; ");

        saveCookiesToFile(cookieHeader, "cookie-bidcars.txt");
        await browser.close();

        return null;
    } catch (error) {
        console.error('Error fetching cookies:', error);
        return;
    }
}


export async function saveCookiesToFile(cookieHeader: string, filePath: string) {
    fs.writeFileSync(filePath, cookieHeader, 'utf8');
}


export function readCookiesFromFile(filePath: string): string | null {
    try {
        if (fs.existsSync(filePath)) {
            const cookieHeader = fs.readFileSync(filePath, 'utf8');

            return cookieHeader;
        } else {

            return null;
        }
    } catch (error) {
        console.error(`Error reading cookies from file: ${error.message}`);
        return null;
    }
}