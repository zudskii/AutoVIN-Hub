import React, { useState, useRef } from "react";
import { BiMenu, BiX } from "react-icons/bi";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { FaTelegram } from "react-icons/fa";
import { useOnClickOutside } from "@/hooks/useOnClickOutside"; // Custom hook for outside click detection
import { HiMiniHomeModern } from "react-icons/hi2";
import { FcBusiness, FcBusinessContact } from "react-icons/fc";

import { MenuType } from "@/types/types";
const menuItems: MenuType[] = [
    { label: "Home", link: "/", icon: <HiMiniHomeModern size={20} color="green" /> },
    {
        label: "About Us",
        link: "/about",
        icon: <FcBusiness size={20} />,
    },
    { label: "Contact", link: "/contact", icon: <FcBusinessContact size={20} /> },
];

const Topbar = () => {
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const mobileMenuRef = useRef<any>(null);

    const toggleMobileMenu = () => setShowMobileMenu((prev) => !prev);
    useOnClickOutside(mobileMenuRef, () => setShowMobileMenu(false)); // Close menu on outside click

    return (
        <header className="bg-gradient-to-r from-[#0f5156] via-[#0f4144] to-gray-900 text-white shadow-md">
            {/* Top Bar */}
            <div className="flex items-center w-full h-8 bg-[#263238]">
                <div className="w-full flex-end">
                    <span className="flex items-center gap-1 pr-3 float-right text-blue-200">
                        <FaTelegram size="20" />
                        Telegram:
                        <a
                            href="https://t.me/checkedvininfo"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                        >
                            @checkedvin.com
                        </a>
                    </span>
                </div>
            </div>

            {/* Main Navbar */}
            <div className=" flex items-center justify-between px-4 py-3 md:container md:mx-auto">
                {/* Logo */}
                <div className="flex gap-2 items-center pl-3">
                    <a href="/">  <Image
                        width={60}
                        height={60}
                        src={`${process.env.NEXT_PUBLIC_ASSETS_ADMIN}/checkedvinweb1.png`}
                        priority
                        alt="CheckedVin Logo"
                    />
                    </a>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-8">
                    {menuItems.map((item) =>
                        item.dropdown ? (
                            <DropdownMenu key={item.label} item={item} />
                        ) : (
                            <a
                                key={item.label}
                                href={item.link as string}
                                className="hover:text-blue-400 transition font-medium flex items-center gap-2"
                            >
                                {item?.icon}
                                {item?.label}
                            </a>
                        )
                    )}
                </nav>

                {/* Mobile Menu Toggle */}
                <Button
                    className="md:hidden p-2 rounded-full"
                    variant="ghost"
                    onClick={toggleMobileMenu}
                >
                    {showMobileMenu ? <BiX size={24} /> : <BiMenu size={24} />}
                </Button>
            </div>

            {/* Mobile Menu */}
            {showMobileMenu && (
                <div
                    className="fixed inset-0 md:hidden bg-black  bg-opacity-50 z-50"
                    aria-hidden="true"
                >
                    <div
                        ref={mobileMenuRef}
                        className=" bg-gray-800 text-white w-64 h-full  float-right shadow-lg transform transition-transform duration-300 ease-in-out"
                    >
                        {/* Mobile Menu Header */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-700">
                            <span className="text-lg font-medium">Menu</span>
                            <Button
                                variant="ghost"
                                className="p-2"
                                onClick={() => setShowMobileMenu(false)}
                            >
                                <BiX size={24} />
                            </Button>
                        </div>

                        {/* Menu Items */}
                        <ul className="space-y-6 p-6">
                            {menuItems.map((item) =>
                                item.dropdown ? (
                                    <li key={item.label}>
                                        <details className="group">
                                            <summary className="font-medium hover:text-blue-400 cursor-pointer">
                                                {item.label}
                                            </summary>
                                            <ul className="ml-4 mt-2 space-y-2">
                                                {item.children?.map((subItem) => (
                                                    <li key={subItem.label}>
                                                        <Link
                                                            href={subItem.link}
                                                            className="block hover:text-blue-300 transition"
                                                        >
                                                            {subItem.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </details>
                                    </li>
                                ) : (
                                    <li key={item.label}>
                                        <Link
                                            href={item.link as string}
                                            className="font-medium hover:text-blue-400 transition"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>
                </div>
            )}
        </header>
    );
};

const DropdownMenu = ({ item }: { item: MenuType }) => (
    <Popover  >
        <PopoverTrigger asChild>
            <button className="hover:text-blue-400 transition font-medium">
                {item.label}
            </button>
        </PopoverTrigger>
        <PopoverContent className="bg-gray-800 hidden md:block text-white rounded-lg shadow-lg p-4">
            <ul>
                {item.children?.map((subItem) => (
                    <li key={subItem.label} className="py-2 hover:text-blue-300">
                        <Link href={subItem.link} className="block">
                            {subItem.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </PopoverContent>
    </Popover>
);

export default Topbar;
