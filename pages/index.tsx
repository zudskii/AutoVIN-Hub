import Blog from "@/components/blog/blog";
import Head from "next/head";
import Image from "next/image";


export default function Home() {

  const ltdJson = {
    "@context": "http://schema.org",
    "@type": "Organization",
    "name": "vin-history.info",
    "url": "https://vin-history.info",
    "logo": "https://vin-history.info/vinhistory_main.svg",
    "contactPoint": [{
      "@type": "ContactPoint",
      "email": "infovinhistory@gmail.com",
      "contactType": "customer service",
      "availableLanguage": ["English"]
    }]
  }
  return (
    <div className=" ">
      {<Head>
        <title key={"title"}>VINHISTORY.INFO</title>
        <meta name="meta:title" content='VIN-HISTORY.INFO' key='title' />
        <meta key={"description"} name="description" content="Find the perfect vehicle for your needs with our wide selection of new and used cars. Discover top brands, latest releases, and great deals on cars at VIN-HISTORY.INFO" />

        <meta key={"og:title"} property="og:type" content={"website"} />
        <meta key={"og:url"} property="og:url" content={`https://vin-history.info`} />
        <meta key={"og:title"} property="og:title" content={`VIN-HISTORY.INFO`} />
        <meta key={"og:description"} property="og:description" content={` Find the perfect vehicle for your needs with our wide selection of new and used cars. Discover top brands, latest releases, and great deals on cars at VIN-HISTORY.INFO .`} />
        <meta key={"og:image"} property="og:image" content={`https://vin-history.info/vinhistory_main.svg`} />


        <meta key={"twitter:card"} property="twitter:card" content={"summary_large_image"} />
        <meta key={"twitter:url"} property="twitter:url" content={`https://vin-history.info`} />
        <meta key={"twitter:title"} property="twitter:title" content={` VIN-HISTORY.INFO`} />
        <meta key={"twitter:description"} property="twitter:description" content={` Find the perfect vehicle for your needs with our wide selection of new and used cars. Discover top brands, latest releases, and great deals on cars at VIN-HISTORY.INFO .`} />
        <meta key={"twitter:image"} property="twitter:image" content={`https://vin-history.info/vinhistory_main.svg`} />
        <link rel="icon" href="https://vin-history.info/vinhistory_main.svg" key='icon' />
        <meta name="google-site-verification" content="5gsjX4fuPtOwlvwh3Aj94SQSoHKqNR1_THuE5QjS8sA" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ltdJson) }} content="5" />

      </Head>}

      <div className="image-container  ">
        <Image
          src="/vinhistory_main.svg"
          alt="Vinhistory_Main_Logo" 
          height={1080}
          width={1920}
          priority={false}
          className="w-[1920px] h-[300px] md:h-[600px] object-cover object-center"
        />
        <div className="overlay"></div>
      </div>
      <Blog />
      <style jsx>{`
        .image-container {
          position: relative;
          width: 100%;
          height: 600px;
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.35);
        }
      `}</style>
    </div>
  );
}
