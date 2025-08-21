

import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { Menu, MenuHandler, MenuItem, MenuList } from "@material-tailwind/react";
import { useEffect, useRef, useState } from "react";
import { AiFillCloseCircle } from "react-icons/ai";
import { BiMenu, BiX, } from "react-icons/bi"; // Import the required icons
import { HiOutlineHomeModern } from "react-icons/hi2";
import { MdOutlineContactPhone, MdOutlineWorkOutline } from "react-icons/md";

const Topbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isCarHistoryOpen, setIsCarHistoryOpen] = useState(false);
  const [isSellTipsOpen, setIsSellTipsOpen] = useState(false);
  
  const toggleMenuUp = () => setIsOpen(!isOpen);
  
  const outsideRef = useRef<any>(null);
  const outsideMenuRef = useRef<any>(null);
  const PA = "https://allvinhistory-bucket.s3.amazonaws.com/assets/admin"
  const handleHover = () => {
    setIsDropdownOpen(true);
  };

  const handleLeave = () => {
    setIsDropdownOpen(false);
  };

  const toggleMenu = () => {
    setShowMenu(true);
  };

  useOnClickOutside(outsideRef, () => setIsDropdownOpen(false));
  useOnClickOutside(outsideMenuRef, () => setShowMenu(false));

  useEffect(() => {
    // Function to check window dimensions and close the menu if it's open and window size is too big
    const handleWindowResize = () => {
      if (window.innerWidth >= 640) {
        setShowMenu(false);
      }
    };

    // Add event listener for window resize
    window.addEventListener("resize", handleWindowResize);

    // Remove event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);
  return (
    <>
      {/* Mobile View */}
      <div className="xl:hidden w-full fixed z-[53]  h-[70px] bg-gradient-to-r from-gray-900 to-black shadow-lg">
        <button
          className="fixed top-4 left-5 text-white p-2 bg-gray-800 rounded-full focus:outline-none transition-transform transform hover:scale-105"
          onClick={toggleMenu}
        >
          {showMenu ? <BiX className="h-6 w-6" /> : <BiMenu className="h-6 w-6" />}
        </button>
      </div>

      {/* Desktop View */}
      <div className="hidden w-full z-[55] top-0 bg-gradient-to-r from-gray-800 to-black text-white xl:block shadow-lg">
        <div className="flex justify-center items-center w-full h-[70px] px-4">
          <div className="flex items-center gap-5">
            {/* Home a */}
            <a href="/" className="flex items-center gap-2 cursor-pointer text-white hover:text-gray-300 transition-colors">
              <HiOutlineHomeModern className="w-5 h-5" />
              <span className="text-sm font-semibold">Home</span>
            </a>

            <div className="relative inline-block text-left">
              <button
                className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-md shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                onClick={toggleMenuUp}
              >
                <span className="text-sm font-semibold">Manufacturers from U.S.A</span>
                <ChevronDownIcon className="w-5 h-5" />
              </button>

              {isOpen && (
                <div
                  className="absolute z-10 mt-2 w-56 bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5"
                  onMouseLeave={() => setIsOpen(false)}
                >
                  <ul className="py-2">
                    {[
                      { name: "BMW", href: "/bmw?page=1" },
                      { name: "Lexus", href: "/lexus?page=1" },
                      { name: "Audi", href: "/audi?page=1" },
                      { name: "Mercedes-Benz", href: "/mercedes-benz?page=1" },
                      { name: "Tesla", href: "/tesla?page=1" },
                      { name: "Ford", href: "/ford?page=1" },
                      { name: "Honda", href: "/honda?page=1" },
                      { name: "Toyota", href: "/toyota?page=1" },
                    ].map((item, index) => (
                      <li key={index}>
                        <a
                          href={item.href}
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-all"
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {/* Company Dropdown */}
            <a href="/about" className="flex items-center gap-2 cursor-pointer text-white hover:text-gray-300 transition-colors">
              <MdOutlineWorkOutline className="w-5 h-5" />
              <span className="text-sm font-semibold">Our Company</span></a>
            {/* Contact a */}
            <a href="/contact" className="flex items-center gap-2 cursor-pointer text-white hover:text-gray-300 transition-colors">
              <MdOutlineContactPhone className="w-5 h-5" />
              <span className="text-sm font-semibold">Contact</span>
            </a>
          </div>
        </div>
      </div >

      {/* Off-canvas Menu */}
      {
        showMenu && (
          <div className="fixed top-0 right-0 w-full h-full bg-gray-800 bg-opacity-75 z-[54]">
            <div ref={outsideMenuRef} className="bg-gray-900 w-[250px] h-full p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="text-white">
                  <img className="w-[50px] h-[50px] rounded-full shadow-md" src={`${PA}/web-2logoDark.png`} alt="web2-logo" />
                  <span className="text-lg font-semibold">D.C.V</span>
                </div>
                <AiFillCloseCircle className="text-white w-[25px] h-[25px] cursor-pointer" onClick={() => setShowMenu(false)} />
              </div>
              <ul className="text-white space-y-4">
                <a href="/" className="flex items-center gap-2 hover:text-gray-400">
                  <HiOutlineHomeModern className="w-5 h-5" />
                  Home
                </a>
                <div className="relative inline-block text-left">
                  <button
                    className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-md shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onClick={toggleMenuUp}
                  >
                    <span className="text-sm font-semibold">Manufacturers from U.S.A</span>
                    <ChevronDownIcon className="w-5 h-5" />
                  </button>

                  {isOpen && (
                    <div
                      className="absolute z-10 mt-2 w-56 bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5"
                      onMouseLeave={() => setIsOpen(false)}
                    >
                      <ul className="py-2">
                        {[
                          { name: "BMW", href: "/bmw?page=1" },
                          { name: "Lexus", href: "/lexus?page=1" },
                          { name: "Audi", href: "/audi?page=1" },
                          { name: "Mercedes-Benz", href: "/mercedes-benz?page=1" },
                          { name: "Tesla", href: "/tesla?page=1" },
                          { name: "Ford", href: "/ford?page=1" },
                          { name: "Honda", href: "/honda?page=1" },
                          { name: "Toyota", href: "/toyota?page=1" },
                        ].map((item, index) => (
                          <li key={index}>
                            <a
                              href={item.href}
                              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-all"
                            >
                              {item.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <a href="/about" className="flex items-center gap-2 hover:text-gray-400">
                  <MdOutlineWorkOutline className="w-5 h-5" />
                  Our Company
                </a>
                <a href="/contact" className="flex items-center gap-2 hover:text-gray-400">
                  <MdOutlineContactPhone className="w-5 h-5" />
                  Contact
                </a>
                {/* Add more menu items as needed */}
              </ul>
            </div>
          </div>
        )
      }
    </>
  );
};

export default Topbar;
