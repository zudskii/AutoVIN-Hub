import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { CarType } from "@/types/types";
import { pictureSrcUpdate } from "@/utils/imgsrc-utils";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";

const CustomSlider = ({ item } : {item: CarType}) => {
  const PA = process.env.NEXT_PUBLIC_ASSETS_BASE_URL_WITHOUT_SLASH; // Using NEXT_PUBLIC for environment variable access
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const updateCurrentImage = () => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % Math.min(item?.imgUrls?.length, 5));
    };

    const intervalId = setInterval(updateCurrentImage, 5000);

    return () => clearInterval(intervalId);
  }, [item]);

  const goToImage = (index:number) => {
    setCurrentImageIndex(index);
  };

  return (
    <Carousel className="w-full max-w-xs">
    <CarouselContent>
      {item?.imgUrls?.slice(0.5)?.map((_, index) => (
        <CarouselItem key={index}>
          <div className="p-1">
            <Card>
              <CardContent className="flex aspect-square items-center justify-center p-6">
                <Image src={pictureSrcUpdate(item)} alt="Image" width={100} height={100} loading="lazy" />
              </CardContent>
            </Card>
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
  );
};

export default CustomSlider;
