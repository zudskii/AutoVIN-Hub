import axios from "axios";
import { NextApiResponse,NextApiRequest } from "next";
import xml from 'xml';

function generateSiteMap() {
  const urls = Array.from({ length: 300 }).map((item: any,index) => ({
    sitemap: [
      { loc: `${process.env.NEXT_PUBLIC_BASE_URL}/sitemap/cars/${index + 1}` },
      { lastmod: new Date().toISOString() },
    ]
  }));

  const sitemapObject = {
    sitemapindex: [
      { _attr: { xmlns: "http://www.sitemaps.org/schemas/sitemap/0.9" } },
      ...urls
    ]
  };

  return xml(sitemapObject, true);
}

function SiteMap() {
  // getServerSideProps will do the heavy lifting
}

export async function getServerSideProps({params, res }: { params: { id: string},res: NextApiResponse }) {
  // We make an API call to gather the URLs for our site
 

  // We generate the XML sitemap with the posts data
  const sitemap = generateSiteMap();

  res.setHeader('Content-Type', 'text/xml');
  // we send the XML to the browser
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default SiteMap;