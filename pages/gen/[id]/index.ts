import axios from "axios";
import fs from "fs/promises";
import { NextApiResponse } from "next";

async function generateSiteMap(posts: any) {
    let arrUrls : string[] = [];
    posts.map((item: any) => {
        arrUrls.push(`${process.env.NEXT_PUBLIC_BASE_URL}/product/${item?.lot}/${item?.tag ? item?.tag?.replace(/ /g, "-") : item?.name?.replace(/ /g, "-")}`);
    });
    // Join the URLs with newline characters to write them properly in the file
    const sitemapContent = arrUrls.join('\n');
    // Write the URLs to the file
    await fs.writeFile('file.txt', sitemapContent);
    console.log("done all !");
}

export async function getServerSideProps({params, res }: { params: { id: string},res: NextApiResponse }) {
    // We make an API call to gather the URLs for our site
    const {id}=params;
    const result = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/public/sitemap?page=${id}`);
    const posts = result?.data;
    // We generate the XML sitemap with the posts data
    await generateSiteMap(posts);
  
    return {
      props: {},
    };
  }
  
  function SiteMap() {
    // getServerSideProps will do the heavy lifting
  }
  

  export default SiteMap;