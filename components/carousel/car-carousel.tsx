import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { cn } from '@/lib/utils';
import { CarType } from '@/types/types';
import { pictureSrcUpdate } from '@/utils/imgsrc-utils';
import Image from 'next/image';
import { Badge } from '../ui/badge';

function CarCarousel({ CarData, label }: { CarData: CarType[], label: string }) {
    return (
        <section className="container mx-auto  w-full  bg-gradient-to-r from-gray-900 via-[#0f4144] to-gray-900  px-8 p-4  ">
            <div className="flex justify-between items-center w-full ">
                <span className="text-center text-xl ">
                    {label}
                </span>
                <Badge className="text-sm px-7 py-2"> See All {`>`}</Badge>
            </div>
            {/* Carousel Section */}
            <div className="relative  mx-auto">
                <Carousel opts={{
                    align: "start",
                }} className="w-full ">
                    <CarouselContent>
                        {CarData?.map((item, index) => (
                            <CarouselItem key={item?.id || index} className="md:basis-1/2 lg:basis-1/4">
                                <div className="p-4">
                                    {/* Card Component */}
                                    <div className="relative flex flex-col bg-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                                        {/* Card Image */}
                                        <div className="h-60 overflow-hidden">
                                            <Image
                                                src={pictureSrcUpdate(item)}
                                                alt={item?.name}
                                                width={100}
                                                height={60}
                                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                            />
                                        </div>

                                        {/* Card Content */}
                                        <div className="p-6 text-center text-black">
                                            <a href={`/${item?.makes?.toLowerCase()}/${item?.model?.toLowerCase()}/${item?.vin}`} className=" w-full whitespace-nowrap text-ellipsis overflow-hidden text-blue-500 ">{item?.name}</a>
                                            <p className="text-sm text-gray-400 mt-2">{item?.vin}</p>
                                            <div className="flex items-center gap-4">
                                                <p className={cn(item?.lot?.startsWith("1-") ? "bg-blue-500" : "bg-red-500", "text-sm  w-1/4  py-2  text-white text-center mt-2 rounded-full")}>{item?.lot?.startsWith("1-") ? "Copart" : "Iaai"} </p>
                                                <span className="p-4">Archived/Closed</span>
                                            </div>
                                            <span className="">{item?.prebid_close_time}</span>
                                            <p className="text-lg font-semibold text-gray-300 mt-3">
                                                {item?.final_bid_formatted || "N/A"}
                                            </p>

                                        </div>

                                        {/* Badge */}
                                        <Badge className="absolute top-4 right-4 px-4 py-2  bg-blue-500 text-white" >
                                            New
                                        </Badge>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute top-1/2 left-4 -translate-y-1/2 bg-gold-500 text-black p-2 rounded-full shadow-md hover:scale-110 transition-transform" />
                    <CarouselNext className="absolute top-1/2 right-4 -translate-y-1/2 bg-gold-500 text-black p-2 rounded-full shadow-md hover:scale-110 transition-transform" />
                </Carousel>
            </div>
        </section>
    )
}

export default CarCarousel
