import React from "react";
import { CarType } from "../../types/types";
import { handleImageError, pictureSrcForProduct } from "@/utils/imgsrc-utils";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const CustomSingleSlider = ({ item, currentImage }: { item: CarType; currentImage: number }) => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [isPopupOpen, setIsPopupOpen] = React.useState(false);

  React.useEffect(() => {
    setCurrentImageIndex(currentImage);
  }, [currentImage]);

  const openPopup = (index: number) => {
    setCurrentImageIndex(index);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  const handlePrev = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + item?.imgUrls?.length) % item?.imgUrls?.length);
  };

  const handleNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % item?.imgUrls?.length);
  };

  return (
    <div className="relative mx-auto rounded-xl overflow-hidden ">
      {/* Main Carousel */}
      <div
        className="flex transition-transform duration-500"
        style={{
          transform: `translateX(-${currentImageIndex * 100}%)`,
        }}
      >
        {item?.imgUrls?.map((image, index) => (
           <div
           key={index}
           className="relative group cursor-pointer flex-shrink-0 w-full h-[300px] sm:h-[400px] md:h-[500px]"
           onClick={() => openPopup(index)}
         >
           {/* Blur Overlay */}
           <div className="absolute inset-0 bg-black bg-opacity-40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition duration-300"></div>

           {/* Center Icon */}
           <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
             <ZoomIn className="text-white text-4xl" />
           </div>
            <Image
              src={pictureSrcForProduct(item, image)}
              alt={`VIN ${item?.vin} ${item?.name?.replace(`${item?.vin}`, "")} no.${index + 1}`}
              className="object-cover w-full"
              width={600}
              height={400}
              loading="lazy"
              onError={handleImageError}
            />
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        className="absolute top-1/2 left-4 transform -translate-y-1/2"
        onClick={handlePrev}
      >
        <ChevronLeft className="text-white" />
      </Button>
      <Button
        variant="ghost"
        className="absolute top-1/2 right-4 transform -translate-y-1/2"
        onClick={handleNext}
      >
        <ChevronRight className="text-white" />
      </Button>

      {/* Popup Carousel */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <div className="relative w-full h-full max-w-5xl max-h-screen">
            {/* Carousel Images */}
            <div
              className="flex transition-transform duration-500 h-full"
              style={{
                transform: `translateX(-${currentImageIndex * 100}%)`,
              }}
            >
              {item?.imgUrls?.map((image, index) => (
                <Image
                  key={index}
                  src={pictureSrcForProduct(item, image)}
                  alt={`VIN ${item?.vin} ${item?.name?.replace(`${item?.vin}`, "")} no.${index + 1}`}
                  className="object-contain w-full "
                  width={600}
                  height={400}
                  loading="lazy"
                  onError={handleImageError}
                />
              ))}
            </div>
            {/* Close Button */}
            <Button
              variant="ghost"
              className="absolute top-4 right-4 text-white"
              onClick={closePopup}
            >
              <X />
            </Button>

            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white"
              onClick={handlePrev}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="ghost"
              className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white"
              onClick={handleNext}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomSingleSlider;
