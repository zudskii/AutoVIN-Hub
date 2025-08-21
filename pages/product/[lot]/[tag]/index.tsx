import Modal from '@/components/modal';
import PaymentForm from '@/components/paypal/paypal-method';
import { Button } from '@/components/ui/button';
import { useModal } from '@/provider/useModal';
import { PayPalScriptProvider } from '@paypal/react-paypal-js';
import axios from 'axios';
import { Trash } from 'lucide-react';
import { Assistant } from 'next/font/google';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import * as React from 'react';


const assistantSans = Assistant({
  subsets: ['latin'],
})


export default function App({ singleProduct }: { singleProduct: any }) {
  const router = useRouter();
  const { pathname, query } = router;
  const { isOpen, openModal, closeModal } = useModal();

  const [clientToken, setClientToken] = React.useState(null);
  const [loadingPage, setLoadingPage] = React.useState<boolean>(true);

  React.useEffect(() => {
    if (!singleProduct?.vin) {
      setLoadingPage(false);
    }
  }, [singleProduct?.vin]);

  React.useEffect(() => {
    const handleEscKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };

    window.addEventListener('keydown', handleEscKeyDown);

    return () => {
      window.removeEventListener('keydown', handleEscKeyDown);
    };
  }, [closeModal]);

  React.useEffect(() => {
    if (isOpen) {
      (async () => {
        const response = await fetch(`/api/public/order/token`, {
          method: "POST",
        });
        const { client_token } = await response.json();
        setClientToken(client_token);
      })();

    }
  }, [isOpen]);

  const initialOptions = {
    "client-id": process.env.NEXT_PUBLIC_PAYPAL_ID,
    "enable-funding": "",
    "disable-funding": "paylater,venmo",
    "data-sdk-integration-source": "integrationbuilder_ac",
    dataClientToken: clientToken,
    components: "hosted-fields,buttons",
  };



  const ltdJsonList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Automobile",
        "item": "https://vin-history.info/collections/all"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": `${singleProduct?.tag ? singleProduct?.tag : singleProduct?.name?.replace(/ /g, '-')}`,
        "item": `https://vin-history.info/product/${singleProduct?.lot}/${singleProduct?.tag ? singleProduct?.tag : singleProduct?.name?.replace(/ /g, '-')}`
      }
    ]
  }
  const ltdJson = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    "url": `https://vin-history.info/product/${singleProduct?.lot}/${singleProduct?.tag ? singleProduct?.tag : singleProduct?.name?.replace(/ /g, '-')}`,
    "name": `${singleProduct?.name?.replace(/ /g, '-')} | ${singleProduct?.vin} | VIN-HISTORY.INFO`,
    "description": `Find details for ${singleProduct?.name} with VIN ${singleProduct?.vin} from Lot ${singleProduct?.lot}. Explore now!`,
    "vehicleIdentificationNumber": `${singleProduct?.vin}`,
    "sku": `${singleProduct?.vin}`,
    "mpn": `${singleProduct?.vin}`,
    "image": singleProduct?.imgUrls?.[0]?.startsWith("public") ? `${process.env.NEXT_PUBLIC_AWS_S3}${singleProduct?.imgUrls?.[0]}` : singleProduct?.imgUrls?.[0],
    "offers": {
      "@type": "Offer",
      "url":`https://checkedvin.info/product/vehicle/${singleProduct?.lot}/${singleProduct?.tag ? singleProduct?.tag : singleProduct?.name?.replace(/ /g, '-')}`,
     "itemCondition": "https://schema.org/UsedCondition",
      "availability": "https://schema.org/InStock",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": singleProduct?.final_bid_formatted ? singleProduct?.final_bid_formatted : "00.00",
        "priceCurrency": "USD"
      },
    }
  }



  return (
    <div className=" flex flex-col justify-center items-center pt-2 p-4">
      {(!loadingPage && !singleProduct?.vin) && <div className="flex justify-center flex-col-reverse w-[60%]   md:flex-row  p-4 ">
        <div className='flex flex-col justify-center gap-y-10'>
          <h2>{query?.tag}</h2>
          <h3>Access to this vin code is restricted or does not exist</h3>
        </div>
      </div>}
      {singleProduct?.vin && (<>
        <Head>
          <link rel="icon" href="https://vin-history.info/vinhistory_main.svg" />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ltdJsonList) }} content="1" />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ltdJson) }} content="2" />
          <meta property="og:type" content={"website"} />
          <meta property="og:url" content={`https://vin-history.info/product/${singleProduct?.lot}/${singleProduct?.tag ? singleProduct?.tag?.replace(/ /g, '-') : singleProduct?.name?.replace(/ /g, '-')}`} />
          <meta property="og:title" content={`${singleProduct?.name?.replace(/ /g, '-')} | ${singleProduct?.vin} | VIN-HISTORY.INFO`} />
          <meta property="og:description" content={`Find details for ${singleProduct?.name} with VIN ${singleProduct?.vin} from Lot ${singleProduct?.lot}. Explore now!`} />
          <meta property="og:image" content={singleProduct?.imgUrls?.[0]?.startsWith("public") ? `${process.env.NEXT_PUBLIC_AWS_S3}${singleProduct?.imgUrls?.[0]}` : singleProduct?.imgUrls?.[0]} />
          <meta property="twitter:card" content={"summary_large_image"} />
          <meta property="twitter:url" content={`https://vin-history.info/product/${singleProduct?.lot}/${singleProduct?.tag ? singleProduct?.tag?.replace(/ /g, '-') : singleProduct?.name?.replace(/ /g, '-')}`} />
          <meta property="twitter:title" content={`${singleProduct?.name?.replace(/ /g, '-')} | ${singleProduct?.vin} | VIN-HISTORY.INFO`} />
          <meta property="twitter:description" content={`Find details for ${singleProduct?.name} with VIN ${singleProduct?.vin} from Lot ${singleProduct?.lot}. Explore now!`} />
          <meta property="twitter:image" content={singleProduct?.imgUrls?.[0]?.startsWith("public") ? `${process.env.NEXT_PUBLIC_AWS_S3}${singleProduct?.imgUrls?.[0]}` : singleProduct?.imgUrls?.[0]} />
          <title>{`${singleProduct?.name?.replace(/ /g, '-')}| ${singleProduct?.vin} | VIN-HISTORY.INFO`}</title>
          <meta name="title" content={`${singleProduct?.name?.replace(/ /g, '-')} | ${singleProduct?.vin} | VIN-HISTORY.INFO`} />
          <meta name="description" content={`Find details for ${singleProduct?.name} with VIN ${singleProduct?.vin} from Lot ${singleProduct?.lot}. Explore now!`} />
          <link rel="alternate" hrefLang="en" href={`https://vin-history.info/product/${singleProduct?.lot}/${singleProduct?.tag ? singleProduct?.tag?.replace(/ /g, '-') : singleProduct?.name?.replace(/ /g, '-')}`} />
          <link rel="alternate" hrefLang="x-default" href={`https://vin-history.info/product/${singleProduct?.lot}/${singleProduct?.tag ? singleProduct?.tag?.replace(/ /g, '-') : singleProduct?.name?.replace(/ /g, '-')}`} />
          <link rel="canonical" href={`https://vin-history.info/product/${singleProduct?.lot}/${singleProduct?.tag ? singleProduct?.tag?.replace(/ /g, '-') : singleProduct?.name?.replace(/ /g, '-')}`} />

        </Head>

        <h1>{singleProduct?.vin}</h1>
        <div className='flex justify-center flex-col-reverse w-[60%]   md:flex-row  p-4 animate-slide-in'>
          {/* Render the first image larger */}
          <div className='w-full  flex flex-col  gap-1'>
            {singleProduct?.imgUrls.slice(0, 1).map((img: any, index: number) => (
              <div key={index}>
                <Image src={img?.startsWith("public") ? `${process.env.NEXT_PUBLIC_AWS_S3}${img}` : img} alt={`${singleProduct?.name}_${index}`} className="w-full object-cover object-center" width={350} height={600} />
              </div>
            ))}

            <div className="grid grid-cols-2  gap-x-1 gap-y-1 ">
              {singleProduct?.imgUrls.slice(1).map((img: any, index: number) => (
                <div key={index}>
                  <Image src={img?.startsWith("public") ? `${process.env.NEXT_PUBLIC_AWS_S3}${img}` : img} alt={`${singleProduct?.name}_${index}`} className="w-full object-cover object-center" width={350} height={300} />
                </div>
              ))}
            </div>
          </div>
          <div className='w-[50%] md:pt-10 md:p-10 m-2 md:h-screen  md:sticky md:top-0'>
            <span className={`${assistantSans.className} text-[8px]`}>VINHISTORY.INFO</span>
            <h2 className={`${assistantSans.className} md:text-2xl`}>{singleProduct?.name}</h2>
            <p className="">{singleProduct?.vin}</p>
            <br />
            <div className="w-full flex flex-col  ">
              <h4>Details</h4>
              <div className='flex flex-col '>
                <span className={`${assistantSans.className} text-[18px] whitespace-nowrap`}>VIN: {singleProduct?.vin}</span>
                <span className={`${assistantSans.className} text-[17px] flex`}>Odometer: {singleProduct?.odometer ? singleProduct?.odometer : singleProduct?.odometer_to_string}</span>
                <span className={`${assistantSans.className} text-[16px] flex`} >LOT: {singleProduct?.lot}</span>
                <span className={`${assistantSans.className} text-[18px] whitespace-nowrap`}> {singleProduct?.vin}</span>
                <span className={`${assistantSans.className} text-[18px] whitespace-nowrap`}> {singleProduct?.vin}</span>
                <span className={`${assistantSans.className} text-[18px] whitespace-nowrap`}> {singleProduct?.vin}</span>
                <span className={`${assistantSans.className} text-[18px] whitespace-nowrap`}> {singleProduct?.vin}</span>
              </div>
              <br />
              <div className='flex flex-col w-[100%]'>
                <Button onClick={openModal} className='flex items-center md:justify-center w-[200px] md:w-auto  bg-red-600 rounded-md text-white gap-2'>
                  <Trash color={'white'} size={30} /> Delete Information just $49.99
                </Button>

                {clientToken && <Modal isOpen={isOpen} closeModal={closeModal}>
                  <PayPalScriptProvider options={initialOptions as any}>
                    <PaymentForm setPaypal={closeModal} carId={singleProduct?.id} />
                  </PayPalScriptProvider>
                </Modal>}
              </div>

            </div>
          </div>
        </div>
      </>
      )}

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


    </div>

  );
}



export async function getServerSideProps({ params }: { params: any }) {
  try {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_PRODUCT_URL}/api/public/product/lot/${params?.lot}`);
    const singleProduct = response.data;
    return {
      props: {
        singleProduct,
      },
    };
  } catch (error) {
    return {
      props: {
        singleProduct: null,
      },
    };
  }
}