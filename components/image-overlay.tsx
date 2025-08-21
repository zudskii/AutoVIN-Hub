"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "./ui/button";

   



export function ImageWithOverlay ({ src, onDelete} : {src:string, onDelete: () => void}) {
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };

    return (
        <div className="relative rounded-md group" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <Image src={src} alt="" width={200} height={200} className={`w-[200px] h-[200px] object-center rounded-md transition-filter ${
                    isHovered ? 'filter blur-sm duration-200 ease-in animate-in' : ''
                }`} />
            {isHovered && (
                <Button
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-500 text-white rounded-2xl w-20 h-8 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 "
                    onClick={onDelete}
                >
                    Delete
                </Button>
            )}
        </div>
    );
};