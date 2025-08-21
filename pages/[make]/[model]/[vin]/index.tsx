
import CustomSingleSlider from "@/components/_customcarSlider/CustomSingleSlider";
import BlogComponents from "@/components/blog/blog-component";
import { DynamicBreadcrumb } from "@/components/breadcrumb/bread-crumb";
import CarCarousel from "@/components/carousel/single-car-carousel";
import { custom, customAdd } from "@/components/customs/custom";
import PaymentModal from "@/components/modal/HidePayment";
import MakeModelSearch from "@/components/search/makemodel-search";
import VinSearchComponent from "@/components/search/vin-search";
import { Badge } from "@/components/ui/badge";
import { useMyContext } from "@/context/useMyContext";
import { typeofundefinedprice } from "@/typeofundefined";
import { CarType } from "@/types/types";
import { renderEngineRendered } from "@/utils/genearet-utils";
import { pictureSrcForProduct, pictureSrcUpdate } from "@/utils/imgsrc-utils";
import requestUtils from "@/utils/requestUtils";
import { GetServerSideProps } from "next";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { AiFillCopy, AiOutlineDelete } from "react-icons/ai";


export default function VinPage({ carData }: { carData: { singleProductData: CarType, suggestData?: CarType[], vinData?: CarType[] } }) {
    const singleProductData = carData?.singleProductData;
    const suggestData = carData?.suggestData as CarType[];
    const vinData = carData?.vinData as CarType[];
    const router = useRouter();
    const { make, model, vin } = router.query as { make: string, model: string, vin: string };

    const [swtichImage, setSwitchImage] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const handleCopyVin = async () => {
        if (singleProductData?.vin) {
            await navigator.clipboard.writeText(singleProductData?.vin)
                .then(() => {
                    console.log('Text copied to clipboard successfully');
                })
                .catch((error) => {
                    console.error('Error copying text to clipboard:', error);
                });

        }
    };

    const handleSwitchImage = (index: number) => {
        setSwitchImage(index);
    };

    const { carId, updateData } = useMyContext();

    useEffect(() => {
        if (isModalOpen) {
            updateData(singleProductData?.id)
        }
    }, [isModalOpen])

    const formattedPrice = `${/^\d+(\.\d{1,2})?$/.test(singleProductData?.final_bid_formatted) ? singleProductData?.final_bid_formatted === "0.00" ? "111" : singleProductData?.final_bid_formatted : "999"}`;
    const result = singleProductData?.odometer?.toString()?.match(/^(\d+)(.*)$/);
    const odometerValue = result ? `${result[1]}` : '9999';

    const ltdJsonList = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://checkedvin.com/"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": `${singleProductData?.makes}`,
                "item": `https://checkedvin.com/${singleProductData?.makes?.toLowerCase()}?page=1`
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": `${singleProductData?.makes} ${singleProductData?.model}`,
                "item": `https://checkedvin.com/${singleProductData?.makes?.toLowerCase()}/${singleProductData?.model?.toLowerCase()}?page=1`
            },
            {
                "@type": "ListItem",
                "position": 4,
                "name": `${singleProductData?.tag ? singleProductData?.tag : singleProductData?.name?.replace(/ /g, '-')}`,
                "item": `https://checkedvin.com/${singleProductData?.makes?.toLowerCase()}/${singleProductData?.model?.toLowerCase()}/${singleProductData?.vin}`
            }
        ]
    }
    const ltdJson = {
        "@context": "https://schema.org",
        "@type": "Car",
        "url": `https://checkedvin.com/${singleProductData?.makes?.toLowerCase()}/${singleProductData?.model?.toLowerCase()}/${singleProductData?.vin}`,
        "name": `${singleProductData?.name} | ${singleProductData?.vin} | checkedvin.com`,
        "description": `VIN: ${singleProductData?.vin} | ${singleProductData?.name}   Lot: ${singleProductData?.lot}   Odometer: ${singleProductData?.odometer}  start code: ${singleProductData?.start_code}  key type: ${singleProductData?.key_type} | checkedvin.com`,
        "vehicleIdentificationNumber": `${singleProductData?.vin}`,
        "sku": `${singleProductData?.vin}`,
        "mpn": `${singleProductData?.vin}`,
        "image": pictureSrcUpdate(singleProductData),
        "brand": { "@type": "Brand", "name": `${make?.toLowerCase()}` },
        "vehicleModelDate": `${singleProductData?.car_age}`,
        "itemCondition": "https://schema.org/UsedCondition",
        "model": `${model}`,
        "mileageFromOdometer": {
            "@type": "QuantitativeValue",
            "value": odometerValue,
            "unitText": "miles",
            "unitCode": "SMI",
        },
        "offers":
        {
            "@type": "Offer",
            "priceCurrency": "USD",
            "price": formattedPrice,
            "availability": "https://schema.org/InStock",

        },
    }



    const crumbs = [
        { label: 'Home', href: '/' },
        { label: `${make}`, href: `/${make?.toLowerCase()}?page=1` },
        { label: `${model}`, href: `/${make?.toLowerCase()}/${model?.toLowerCase()}?page=1` },
        { label: `${vin}`, },
    ];





    return (
        <div className="bg-gradient-to-r from-[#0f5156] via-[#0f4144]  to-gray-900 flex flex-col items-center  p-5   min-h-screen">

            {singleProductData?.vin && (
                <>
                    <Head>
                        <title>{`${singleProductData?.name} | ${singleProductData?.vin}| Checkedvin.com`}</title>
                        <meta name="description" content={`VIN: ${singleProductData?.vin}| ${singleProductData?.name}   Lot: ${singleProductData?.lot}   Odometer: ${singleProductData?.odometer ?? singleProductData?.odometer_to_string ?? ""}  start code: ${singleProductData?.start_code}  key type: ${singleProductData?.key_type} | checkedvin.com`} />
                        <meta name="title" content={`${singleProductData?.name} || ${singleProductData?.vin} | Checkedvin.com`} />

                        <meta property="og:type" content={"website"} />
                        <meta property="og:url" content={`https://checkedvin.com/${singleProductData?.makes?.toLowerCase()}/${singleProductData?.model?.toLowerCase()}/${singleProductData?.vin}`} />
                        <meta property="og:title" content={`${singleProductData?.name} | ${singleProductData?.vin} | Checkedvin`} />
                        <meta property="og:description" content={`VIN: ${singleProductData?.vin} | ${singleProductData?.name}   Lot: ${singleProductData?.lot}   Odometer: ${singleProductData?.odometer}  start code: ${singleProductData?.start_code}  key type: ${singleProductData?.key_type} | checkedvin.com`} />
                        <meta property="og:image" content={pictureSrcUpdate(singleProductData)} />


                        <meta property="twitter:card" content={"summary_large_image"} />
                        <meta property="twitter:url" content={`https://checkedvin.com/${singleProductData?.makes?.toLowerCase()}/${singleProductData?.model?.toLowerCase()}/${singleProductData?.vin}`} />
                        <meta property="twitter:title" content={`${singleProductData?.name} | ${singleProductData?.vin} | Checkedvin`} />
                        <meta property="twitter:description" content={`VIN: ${singleProductData?.vin}| ${singleProductData?.name}   Lot: ${singleProductData?.lot}   Odometer: ${singleProductData?.odometer}  start code: ${singleProductData?.start_code}  key type: ${singleProductData?.key_type} | checkedvin.com`} />
                        <meta property="twitter:image" content={pictureSrcUpdate(singleProductData)} />

                        <link rel="alternate" hrefLang="en" href={`https://checkedvin.com/${singleProductData?.makes?.toLowerCase()}/${singleProductData?.model?.toLowerCase()}/${singleProductData?.vin}`} />
                        <link rel="alternate" hrefLang="x-default" href={`https://checkedvin.com/${singleProductData?.makes?.toLowerCase()}/${singleProductData?.model?.toLowerCase()}/${singleProductData?.vin}`} />
                        <link rel="canonical" href={`https://checkedvin.com/${singleProductData?.makes?.toLowerCase()}/${singleProductData?.model?.toLowerCase()}/${singleProductData?.vin}`} />
                        <script type="application/ld+json">{JSON.stringify(ltdJson)}</script>
                        <script type="application/ld+json">{JSON.stringify(ltdJsonList)}</script>
                    </Head>

                    <div className="container mx-auto bg-gradient-to-r from-gray-900 via-[#0f4144] to-gray-900 p-4 rounded-2xl shadow-transparent">

                        <div className="p-8 ">
                            <DynamicBreadcrumb items={crumbs} />
                        </div>
                        <div className="flex  flex-col md:flex-row  items-center md:justify-between gap-10">
                            <VinSearchComponent />
                            <MakeModelSearch />
                        </div>
                        <div className="flex items-center justify-between px-2 py-8 ">
                            <h1 className="text-3xl font-bold   text-white ">{singleProductData?.name}</h1>
                            <Badge className="p-4 bg-gray-900 rounded-2xl whitespace-nowrap text-xl">Price: {typeofundefinedprice?.includes(singleProductData?.final_bid_formatted) ? "999" : singleProductData?.final_bid_formatted}</Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


                            {/* Car Information Section */}
                            <div className="bg-gray-900 text-white shadow-lg rounded-lg p-6">
                                <span className="text-xl font-semibold mb-4">Car Information</span>
                                <ul className="space-y-3">
                                    <li className="pt-2 p-3 m-1 flex justify-between items-center">
                                        <span>VIN:</span>
                                        <span className="flex items-center gap-2">
                                            <h2>   {singleProductData?.vin} </h2>
                                            <AiFillCopy
                                                onClick={handleCopyVin}
                                                className="cursor-pointer text-gray-400 hover:text-white transition"
                                            />
                                        </span>
                                    </li>
                                    {custom.span("Body Style", singleProductData?.body_style)}
                                    {custom.span("Primary Damage", singleProductData?.primary_damage)}
                                    {custom.span("Secondary Damage", singleProductData?.secondary_damage)}
                                    {custom.span("Key", singleProductData?.key_type?.toUpperCase())}
                                    {custom.span("Engine", singleProductData?.engine)}
                                    {custom.span("Fuel", singleProductData?.fuel_type)}
                                    {custom.span("Start Code", singleProductData?.start_code)}
                                    {(singleProductData?.makes || make) && custom.span("Make", singleProductData?.makes || make)}
                                    {(singleProductData?.model || model) && custom.span("Model", singleProductData?.model || model)}
                                    {(singleProductData?.car_age) && custom.span("Year", singleProductData?.car_age)}
                                    {custom.span("Drive", singleProductData?.drive_type)}
                                    {custom.span("Transmission", singleProductData?.transmission)}
                                    {custom.span("Cylinder", singleProductData?.cylinder === "0" ? "-" : singleProductData?.cylinder)}
                                </ul>
                            </div>
                            <div className="flex flex-col items-center">
                                <CustomSingleSlider item={singleProductData} currentImage={swtichImage} />
                                <div className="grid grid-cols-3 gap-4 mt-4">
                                    {singleProductData?.imgUrls?.map((item, index) => (
                                        <Image
                                            key={index}
                                            onClick={() => handleSwitchImage(index)}
                                            src={pictureSrcForProduct(singleProductData, item)}
                                            alt={`${singleProductData?.name} ${index + 1}`}
                                            width={400}
                                            height={300}
                                            priority
                                            className="rounded-md shadow-md cursor-pointer transform hover:scale-105 transition duration-200"
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        {/* Image Section */}
                        {/* Auction Information */}
                        <div className="mt-10 bg-gray-900 text-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-4">Auction Information</h3>
                            <div className="flex justify-between">
                                <span>Auction Date:</span>
                                <span>{singleProductData?.prebid_close_time || "N/A"}</span>
                            </div>
                            <div className="flex justify-between mt-2">
                                <span>Lot:</span>
                                <span className="flex items-center gap-2">
                                    {singleProductData?.lot}
                                    <AiFillCopy
                                        onClick={handleCopyVin}
                                        className="cursor-pointer text-gray-400 hover:text-white transition"
                                    />
                                </span>
                            </div>
                            {customAdd.span("Loss", singleProductData?.loss_type)}
                            {customAdd.span("Color", singleProductData?.exterior_type)}
                            {customAdd.span("Sold Type", singleProductData?.sold_by_buy_now_trans)}
                            {customAdd.span("Engine Spec", renderEngineRendered(singleProductData))}
                            {customAdd.span("Damage translation", singleProductData?.damage_trans)}
                            {customAdd.span("Seller", singleProductData?.seller)}
                            {customAdd.span("Location/From", singleProductData?.location)}
                            {customAdd.span("Sale Document ", singleProductData?.sale_document_external)}
                            <div className="mt-8 flex justify-center">
                                <button
                                    onClick={openModal}
                                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md shadow-md flex items-center gap-2 transition">
                                    <AiOutlineDelete size={24} />
                                    Hide Car Information
                                </button>
                            </div>
                        </div>

                        {/* Action Button */}
                        {vinData?.length > 0 &&
                            <div className="py-6">
                                <CarCarousel CarData={vinData} label={`${singleProductData?.makes?.toUpperCase()} ${singleProductData?.model?.toUpperCase()} Recent Cars `} />
                            </div>}
                        {suggestData?.length > 0 &&
                            <div className="py-6">
                                <CarCarousel CarData={suggestData} label={`${singleProductData?.makes?.toUpperCase()} Recent Cars `} />
                            </div>}

                        <div className="py-6">
                            <BlogComponents />
                        </div>
                    </div>
                    {isModalOpen && <PaymentModal carId={singleProductData?.id} closeModal={closeModal} />}
                </>
            )}
        </div>

    );
};





export const getServerSideProps: GetServerSideProps = async (context) => {
    const { make, model, vin } = context.query as Record<string, string>;
    try {
        const singleProductData: CarType = await requestUtils.getCarByVin(make, model, vin);


        if (!singleProductData?.vin) {
            return {
                redirect: {
                    destination: "/",
                    statusCode: 301
                }
            }
        }

        if (singleProductData?.makes?.toLowerCase() !== make?.toLowerCase() ||
            singleProductData?.model?.toLowerCase() !== model?.toLowerCase()) {
            return {
                redirect: {
                    destination: `/${singleProductData?.makes?.toLowerCase()}/${singleProductData?.model?.toLowerCase()}/${singleProductData?.vin}`,
                    permanent: true,
                }
            }
        }
        const suggestData = await requestUtils._getProductsByMake(make)
        const vinData = await requestUtils._getProductsByVin(`${make} ${model}`)
        return {
            props: {
                carData: {
                    singleProductData: singleProductData,
                    suggestData: suggestData,
                    vinData: vinData
                }
            }
        }

    } catch (err) {
        return {
            props: {
                carData: {
                    singleProductData: {},
                    suggestData: [],
                    vinData: []
                }
            }
        }
    }

} 