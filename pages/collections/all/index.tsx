import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import { Assistant } from 'next/font/google'
import Link from 'next/link';
import Head from 'next/head';

const assistantSans = Assistant({
  subsets: ['latin'],
})
const CollectionPage = () => {
  const [productData, setProductData] = useState<any>([]);
  const [onlyOnceRender, setOnlyOnceRender] = useState<boolean>(true);


  const splitImageSrc = (src: string) => {
    const parts = src.split('public');
    if (parts.length === 2) {
      return parts[1];
    }
    return src;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_COLLCETIONS_API_URL}`);
        setProductData(res.data.data);
        setOnlyOnceRender(false);
      } catch (err) {
        console.log(err);
      }
    }
    if (onlyOnceRender) {

      fetchData();
    }
  }, []);

  return (
    <>
          { <Head>
           <title>Collections | List | VIN-HISTORY.INFO</title>
            
           <meta property="og:type" content={"website"} />
            <meta property="og:url" content={`https://vin-history.info/collections/all`} />
            <meta property="og:title" content={`Collections | List | VIN-HISTORY.INFO`} />
            <meta property="og:description" content={`Explore our diverse collection of cars from various makes and models. Find the perfect vehicle for your needs with our wide selection of new and used cars. Discover top brands, latest releases, and great deals on cars at VIN-HISTORY.INFO .`} />
            <meta property="og:image" content={`https://vin-history.info/vinhistory_main.svg`} />


            <meta property="twitter:card" content={"summary_large_image"} />
            <meta property="twitter:url" content={`https://vin-history.info/collections/all`} />
            <meta property="twitter:title" content={`Collections | List | VIN-HISTORY.INFO`} />
            <meta property="twitter:description" content={`Explore our diverse collection of cars from various makes and models. Find the perfect vehicle for your needs with our wide selection of new and used cars. Discover top brands, latest releases, and great deals on cars at Your VIN-HISTORY.INFO.`} />
            <meta property="twitter:image" content={`https://vin-history.info/vinhistory_main.svg`} />
            <link rel="icon" href="https://vin-history.info/vinhistory_main.svg" />
           </Head>
         }
      <div className='w-full flex flex-col justify-center items-center'>
        <h1>Collection Page </h1>
        <div className='w-[70%] grid grid-cols-2 md:grid-cols-4   gap-y-1 px-2 p-2 animate-slide-in'>
          {productData?.map((product: any, index: number) => (
          <div key={index} className=' w-full p-2'>
            <Image src={product?.imgUrls?.[0]?.startsWith("public") ? `${process.env.NEXT_PUBLIC_AWS_S3}${product?.imgUrls?.[0]}`: product?.imgUrls?.[0]} alt={product?.name} className='w-full h-auto  object-cover object-center' width={500} height={350} />
              <div className='mt-2 w-full'>
                <Link href="/product/[lot]/[tag]" as={`/product/${product?.lot}/${product?.tag ? product?.tag?.replace(/ /g, '-') : product?.name.replace(/ /g, '-')}`} >
                  <p className={`${assistantSans.className} w-full whitespace-nowrap text-nowrap cursor-pointer hover:border-b-2 hover:border-black overflow-hidden text-ellipsis text-[12px] font-[400] font-serif`}>{product?.name}</p>
                </Link>
                <p className={`${assistantSans.className} w-full whitespace-nowrap text-nowrap overflow-hidden text-ellipsis text-[13px]`}>{product?.final_bid_formatted === "0" || product?.final_bid_formatted === "---" || !product?.final_bid_formatted
                  ? "$ 0.00"
                  : `${product?.final_bid_formatted}`}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
  
  @keyframes slideIn {
  0% {
    opacity: 0;
    transform: translateY(100%);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}


.animate-slide-in {
  animation: slideIn 1.2s ease forwards;
}
  
  `}

      </style>
    </>
  )
}

export default CollectionPage;
