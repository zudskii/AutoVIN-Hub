import { Carousel } from "@material-tailwind/react";
import React, { useEffect, useState } from "react";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import { handleImageError, pictureSrcForProduct } from "@/utils/imgsrc-utils";
import Image from "next/image";
const CustomSlider = ({ item }) => {
  const PA = process.env.NEXT_PUBLIC_ASSETS_BASE_URL_WITHOUT_SLASH;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const updateCurrentImage = () => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % item?.imgUrls?.slice(0, 5).length
      );
    };

    const intervalId = setInterval(updateCurrentImage, 5000);

    return () => clearInterval(intervalId);
  }, [item?.imgUrls]);

  const goToImage = (index : any) => {
    setCurrentImageIndex(index);
  };
  return (
    <div className="rounded-[6px] sm:rounded-xl w-[130px] h-[100px] sm:w-[200px] sm:h-[150px] overflow-hidden relative">
      <div
        className="flex transition-all h-full duration-500"
        style={{
          transform: `translateX(-${currentImageIndex * 100}%)`,
        }}
      >
        {item?.imgUrls.slice(0, 5).map((image, index) => (
          <Image
            key={index}
            src={pictureSrcForProduct(item, image)}
            alt={`slider ${index + 1}`}
            onError={handleImageError}
            className=""
            height={200}
            width={300}
          />
        ))}
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {item?.imgUrls.slice(0, 5).map((_, index) => (
          <button
            key={index}
            onClick={() => goToImage(index)}
            className={`w-2 h-2 rounded-full bg-gray-300 ${index === currentImageIndex ? "bg-gray-600" : ""
              }`}
          />
        ))}
      </div>

      {/* Navigation arrows */}
      <button
        className="absolute top-1/2 left-2 transform -translate-y-1/2 text-white bg-[] p-2 rounded-full"
        onClick={() =>
          setCurrentImageIndex(
            (prevIndex) =>
              (prevIndex - 1 + item?.imgUrls?.slice(0, 5).length) %
              item?.imgUrls?.slice(0, 5).length
          )
        }
      >
        <AiOutlineArrowLeft />
      </button>
      <button
        className="absolute top-1/2 right-2 transform -translate-y-1/2 text-white bg-[] p-2 rounded-full"
        onClick={() =>
          setCurrentImageIndex(
            (prevIndex) => (prevIndex + 1) % item?.imgUrls?.slice(0, 5).length
          )
        }
      >
        <AiOutlineArrowRight />
      </button>
    </div>
  );
};

export default CustomSlider;
