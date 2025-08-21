import BlogComponents from "@/components/blog/blog-component";
import CarCarousel from "@/components/carousel/car-carousel";
import MakeModelSelect from "@/components/make/make-model";
import MakeModelEnum from "@/components/make/make-model-enum";
import { CarType } from "@/types/types";
import requestUtils from "@/utils/requestUtils";
import Head from "next/head";

const Home = ({ carData }: { carData: { newCarData: CarType[], suggestData: CarType[], oldYearData: CarType[] } }) => {

  return (
    <div className="  bg-gradient-to-r from-[#0f5156] via-[#0f4144]  to-gray-900 flex flex-col items-center gap-4 text-white">
      <Head>
        <title>CheckedVin | Check VIN before Buy Car  </title>
        <meta name="description" content="Explore VIN History - VIN Lookup, Auction Results, and Vehicle Details" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://checkedvin.com" />
        <meta property="og:title" content=" Check VIN before Buy Car  | Checkedvin" />
        <meta property="og:description" content="Explore VIN History - VIN Lookup, Auction Results, and Vehicle Details" />
        <meta property="og:image" content="https://vinhistory.s3.amazonaws.com/public/admin/checkedvinweb1-2.png" />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://checkedvin.com" />
        <meta property="twitter:title" content=" Check VIN  before Buy Car   | Checkedvin" />
        <meta property="twitter:description" content="Explore VIN History - VIN Lookup, Auction Results, and Vehicle Details" />
        <meta property="twitter:image" content="https://vinhistory.s3.amazonaws.com/public/admin/checkedvinweb1-2.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "http://schema.org",
            "@type": "Organization",
            "name": "Checkedvin",
            "url": "https://checkedvin.com",
            "logo": "https://vinhistory.s3.amazonaws.com/public/admin/checkedvinweb1-2.png",
            "contactPoint": [{
              "@type": "ContactPoint",
              "email": "checkedvininfo@gmail.com",
              "contactType": "customer service",
              "availableLanguage": ["English"]
            }]
          })}
        </script>
      </Head>
      <section className="container mx-auto  relative w-full h-[80vh] flex items-center justify-center " >
        <div className="absolute inset-0 bg-gradient-to-l from-gray-900 via-[#0f4144] to-gray-900  rounded-md "></div>
        <div className="relative z-10 text-center">
          <span className="text-6xl font-serif text-gold-400 tracking-wide glow-effect">
            Welcome to <span className="text-gold-600">CheckedVin</span>
          </span>
          <p className="text-2xl text-gray-300 mt-4">
            Discover the finest vehicles with detailed histories tailored for you.
          </p>
          <div className=" mt-10 w-full px-6">
            <MakeModelSelect />
          </div>
        </div>
      </section>

      <div className=" container mx-auto  w-full px-8 py-12 flex flex-col items-center bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-100 rounded-lg shadow-xl">
        <div className="w-full max-w-5xl space-y-6 text-left">
          <span className="text-4xl font-extrabold text-gold-500 tracking-wide mb-4">
            VIN Codes, Car History, and Vehicle History Records
          </span>
          <span className="text-lg leading-relaxed">
            Whether you're buying or selling a car, the <span className="font-semibold text-gold-400">CheckedVin</span> website is your go-to resource for all important information and data on used vehicles. Here's what you can find:
          </span>
          <ul className="pl-6 space-y-3 text-gray-300 list-disc">
            <li>
              <span className="text-xl font-semibold text-gold-400">Detailed History:</span> View detailed records of past accidents, maintenance, repairs, and lot prices.
            </li>
            <li>
              <span className="text-xl font-semibold text-gold-400">Damage Insights:</span> View and download images showing damages on various parts of the car.
            </li>
            <li>
              <span className="text-xl font-semibold text-gold-400">Vehicle Chronicle:</span> Get an in-depth overview of the car of your interest to help you make informed buying decisions.
            </li>
          </ul>
          <span className="text-lg leading-relaxed">
            <span className="font-semibold text-gold-400">CheckedVin</span> is the best tool for understanding a vehicle's history with a large database of used cars. You can use our website to compare different cars and assess their value accurately. Both for buyers and sellers (including past car owners), it helps determine the fair price by revealing how much information is available about a specific model or VIN code.
          </span>
        </div>
      </div>



      <CarCarousel CarData={carData?.newCarData} label="Popular Cars" />

      <section className="container relative w-full py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className=" mx-auto px-6 lg:px-12 flex flex-col gap-8 items-center">
          {/* Content Wrapper */}
          <div className="relative z-10 bg-gray-800 bg-opacity-70 shadow-xl rounded-lg p-8 lg:p-12 text-center ">
            <h2 className="text-3xl md:text-4xl font-bold text-gold-400 drop-shadow-lg">
              Verifiable And Affordable Used Cars
            </h2>
            <p className="mt-4 text-lg leading-7 text-gray-200">
              When making an online purchase, understanding the history of the vehicle is crucial as it reveals a wide range of issues, repairs, and safety aspects ensuring you are making the right decision.
            </p>
            <p className="mt-4 text-lg leading-7 text-gray-200">
              Likewise, CheckedVin allows you to access ‘not so readily available’ details such as maintenance schedules or previous ownership to help uncover underlying issues. As a result, you can access or offer a price that is fair or even avoid problematic vehicles altogether.
            </p>
            <p className="mt-4 text-lg leading-7 text-gray-200">
              It is crucial to look for red flags such as repairs, accidents and mileage as they might indicate serious underlying issues. These repairs can result in hefty amounts and even safety hazards in the future.
            </p>
            <p className="mt-4 text-lg leading-7 text-gray-200">
              This investment can be incredibly beneficial for you or your business overall. Always check the vehicle history report beforehand as it may save you a lot of hassle and money in the future.
            </p>
          </div>

          {/* Carousel Sections */}

        </div>
      </section>
      <CarCarousel CarData={carData?.suggestData} label="Luxury Cars" />
      <CarCarousel CarData={carData?.oldYearData} label="Popular Cars from 2013-2015" />

      <MakeModelEnum />
      <BlogComponents />
    </div>
  );
};

export default Home;


export const getServerSideProps = async () => {
  try {
    const newCarData = await requestUtils._getNewProduct();
    const suggestData = await requestUtils._getRecentProduct();
    const oldYearData = await requestUtils._getOldestYear();

    const carData = {
      newCarData: newCarData,
      suggestData: suggestData,
      oldYearData: oldYearData
    }

    return {
      props: {
        carData
      }
    } as any;
  } catch (error) {
    console.error("Error fetching data:", error);
    return {
      props: {
        carData: {
          newCarData: [],
          suggestData: [],
          oldYearData: []
        }
      }
    } as any;
  }
};