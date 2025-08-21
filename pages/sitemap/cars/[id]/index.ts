import axios from "axios";
import { NextApiResponse,NextApiRequest } from "next";
import xml from 'xml';

function generateSiteMap(posts: any) {
  const urls = posts.map((item: any) => ({
    url: [
      { loc: `${process.env.NEXT_PUBLIC_BASE_URL}/product/${item?.lot}/${item?.tag ? item?.tag?.replace(/ /g, "-") : item?.name?.replace(/ /g, "-")}` },
      { lastmod: new Date().toISOString() },
      { priority: '0.8' }
    ]
  }));

  const sitemapObject = {
    urlset: [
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
  const {id}=params;
  const result = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/public/sitemap?page=${id}`);
  const posts = result?.data;
  // We generate the XML sitemap with the posts data
  const sitemap = generateSiteMap(posts);

  res.setHeader('Content-Type', 'text/xml');
  // we send the XML to the browser
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default SiteMap;