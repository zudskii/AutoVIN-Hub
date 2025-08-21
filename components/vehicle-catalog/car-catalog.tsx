import { CarType } from "@/types/types";
import { pictureSrcUpdate } from "@/utils/imgsrc-utils";
import { useRouter } from "next/router";
import { Fragment } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import PaginationComponent from "../pagination/Pagination";
import Image from "next/image";
import { typeofundefinedprice } from "@/typeofundefined";
import Head from "next/head";
import { DynamicBreadcrumb } from "../breadcrumb/bread-crumb";
import BlogComponents from "../blog/blog-component";
import MakeModelSearch from "../search/makemodel-search";
import VinSearchComponent from "../search/vin-search";
import MakeModelEnum from "../make/make-model-enum";

const VehicleCatalog = ({ carData }: { carData: { vehicleProducts: CarType[], suggestData?: CarType[], oldYearData?: CarType[] } }) => {
    const router = useRouter();
    const { make, model, page } = router.query as { make: string, model: string, page: string };
    const vehicleProducts = carData?.vehicleProducts;
    const meta = {
        title: "Product Catalog | List | Checkedvin",
        description:
            "Explore new cars and find the perfect vehicle for you. CheckedVin offers a wide range of cars with detailed information for your needs.",
        ogTitle: "Product Catalog | List | Checkedvin",
        ogUrl: `https://checkedvin.com${router.asPath}`,
        ogDescription:
            "Explore new cars and find the perfect vehicle for you. CheckedVin offers a wide range of cars with detailed information for your needs.",
        ogImage:
            "https://vinhistory.s3.amazonaws.com/public/admin/checkedvinweb1-2.png",
        twTitle: "Product Catalog | List | Checkedvin",
        twUrl: `https://checkedvin.com${router.asPath}`,
        twDescription:
            "Explore new cars and find the perfect vehicle for you. CheckedVin offers a wide range of cars with detailed information for your needs.",
        twImage:
            "https://vinhistory.s3.amazonaws.com/public/admin/checkedvinweb1-2.png",
    };

    // Adjust meta tags dynamically for specific routes
    if (make && model) {
        meta.title = `${make?.toUpperCase()} ${model?.toUpperCase()} | Explore Top Models | Checkedvin`;
        meta.description = `Discover our exclusive catalog of ${make?.toUpperCase()} ${model?.toUpperCase()} vehicles. Find the perfect match for your needs with detailed specifications and images at CheckedVin.`;
        meta.ogTitle = meta.title;
        meta.ogDescription = meta.description;
        meta.twTitle = meta.title;
        meta.twDescription = meta.description;
    } else if (make) {
        meta.title = `${make?.toUpperCase()} | Explore Top Makes | Checkedvin`;
        meta.description = `Browse our selection of ${make?.toUpperCase()} vehicles. CheckedVin provides comprehensive details to help you make the best choice.`;
        meta.ogTitle = meta.title;
        meta.ogDescription = meta.description;
        meta.twTitle = meta.title;
        meta.twDescription = meta.description;
    }





    const breadcrumbItems = () => {
        if (make && !model) {
            return [
                { label: "Home", href: "/" },
                { label: `${make}` },
            ]
        }
        else if (make && model) {
            return [
                { label: "Home", href: "/" },
                { label: `${make}`, href: `/${make?.toLowerCase()}` },
                { label: `${model}` },
            ]
        }

    }


    return (
        <div className="bg-gradient-to-r from-[#0f5156] via-[#0f4144]  to-gray-900 w-full min-h-screen py-10  space-y-4 ">

            <Head>
                <title>{meta.title}</title>
                <meta name="description" content={meta.description} />
                <meta property="og:title" content={meta.ogTitle} />
                <meta property="og:url" content={meta.ogUrl} />
                <meta property="og:description" content={meta.ogDescription} />
                <meta property="og:image" content={meta.ogImage} />
                <meta name="twitter:title" content={meta.twTitle} />
                <meta name="twitter:url" content={meta.twUrl} />
                <meta name="twitter:description" content={meta.twDescription} />
                <meta name="twitter:image" content={meta.twImage} />
            </Head>

            <div className="container mx-auto bg-gradient-to-r from-gray-900 via-[#0f4144] to-gray-900  p-4 rounded-2xl shadow-transparent">
                <div className="py-8 px-2 flex justify-between items-center">
                    <DynamicBreadcrumb items={breadcrumbItems()} />


                </div>

                <div className="flex  flex-col md:flex-row  items-center md:justify-between gap-10 py-4">
                    <VinSearchComponent />
                    <MakeModelSearch />
                </div>
                <div className="text-[#c4c4c4] bg-[#1e293b] text-[16px] flex justify-between rounded-lg border-b border-gray-700 p-4 mb-8">
                    <p className="flex items-center gap-2">
                        <AiOutlineSearch /> Search Results: {make?.toUpperCase() ?? ""} {model?.toUpperCase() ?? ""}
                    </p>

                </div>
                {!vehicleProducts?.length && (
                    <p className="text-center text-white text-2xl mt-4">No Results Found</p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {vehicleProducts?.map((item) => (
                        <Fragment key={item.id}>
                            <div className="relative bg-[#2a3c4a] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                                {/* Image Section */}
                                <div className="relative h-40 sm:h-52 md:h-60 overflow-hidden">
                                    <Image
                                        src={pictureSrcUpdate(item)}
                                        alt={item.name || "Vehicle Image"}
                                        className="object-cover w-full h-full transform transition-transform duration-300 hover:scale-110"
                                        width={500}
                                        height={300}
                                        priority
                                    />
                                    <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 text-sm rounded-md">
                                        {item.vin || "No VIN"}
                                    </div>
                                </div>
                                {/* Content Section */}
                                <div className="p-4 space-y-3">
                                    <a href={`/${item.makes?.toLowerCase()}/${item.model?.toLowerCase()}/${item.vin}`} className="text-lg font-semibold text-blue-500 truncate">{item.name}</a>
                                    <ul className="text-sm text-gray-400 space-y-1">
                                        <li>
                                            <span className="font-medium text-gray-300">Primary Damage:</span>{" "}
                                            {item.primary_damage || "N/A"}
                                        </li>
                                        <li>
                                            <span className="font-medium text-gray-300">Start Code:</span>{" "}
                                            {item.start_code || "N/A"}
                                        </li>
                                        <li>
                                            <span className="font-medium text-gray-300">Odometer:</span>{" "}
                                            {item.odometer_to_string || `${item.odometer || "N/A"} (mi)`}
                                        </li>
                                    </ul>
                                </div>
                                {/* Footer Section */}
                                <div className="flex justify-between items-center p-4 bg-[#1b2b38] border-t border-gray-700">
                                    <div>
                                        {typeofundefinedprice.includes(item.final_bid_formatted) ? (
                                            <span className="text-white text-lg font-semibold">
                                                999
                                            </span>
                                        ) : (
                                            <span className="text-white text-lg font-semibold">
                                                {item.final_bid_formatted}
                                            </span>
                                        )}
                                    </div>
                                    <a
                                        href={`/${item.makes?.toLowerCase()}/${item.model?.toLowerCase()}/${item.vin}`}
                                        className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-500 transition-colors"
                                    >
                                        View More
                                    </a>
                                </div>
                            </div>
                        </Fragment>
                    ))}
                </div>
                {/* Pagination */}
                <div className="flex items-center justify-center mt-10">
                    <PaginationComponent
                        currentPage={parseInt(page as string)}
                        totalPages={50}
                        params={{ make, model }}
                    />
                </div>
            </div>

            <MakeModelEnum />
            <BlogComponents />
        </div>
    );
};

export default VehicleCatalog;
