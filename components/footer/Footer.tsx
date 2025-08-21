import Image from "next/image";
import React from "react";
import { BiLogoGmail } from "react-icons/bi";
import { FaTelegram, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const PA = "https://allvinhistory-bucket.s3.amazonaws.com/assets/admin";

  return (
    <footer className="bg-gradient-to-r from-gray-900  to-black text-white px-8 py-16">
      {/* Footer Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Column 1 - Logo and Branding */}
          <div className="flex flex-col items-center md:items-start">
            <a href="/" className="flex flex-col items-center md:items-start">
              <Image
                src={`${PA}/web-2logo.png`}
                alt="D.C.V Logo"
                width={80}
                height={80}
                className="w-20 h-20  mb-4 rounded-full shadow-lg transition-transform transform hover:scale-105"
              />
              <span className="text-2xl font-bold uppercase">D.C.V</span>
            </a>
            <p className="mt-4 text-center md:text-left text-gray-400 max-w-sm">
              Welcome to D.C.V (damagedcarvin.com), your main destination for
              importing cars from America! We offer comprehensive services and
              support to make your car importing experience seamless and
              successful.
            </p>
          </div>

          {/* Column 2 - Quick as */}
          <div>
            <h3 className="text-lg font-semibold text-yellow-500">Quick as</h3>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li className="hover:text-white cursor-pointer">
                <a href="/about" >Our Company</a>
              </li>
              <li className="hover:text-white cursor-pointer">
                <a href="/contact" >Contact</a>
              </li>
              <li className="hover:text-white cursor-pointer">
                <a href="/terms" >Terms & Conditions</a>
              </li>
              <li className="hover:text-white cursor-pointer">
                <a href="/privacy" >Privacy Policy</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-yellow-500">Popular Makes as</h3>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li className="hover:text-white cursor-pointer">
                <a href="/bmw?page=1" >Bmw</a>
              </li>
              <li className="hover:text-white cursor-pointer">
                <a href="/mercedes-benz?page=1"  >Mercdes-Benz</a>
              </li>
              <li className="hover:text-white cursor-pointer">
                <a href="/toyota?page=1" >Toyota</a>
              </li>
              <li className="hover:text-white cursor-pointer">
                <a href="/audi?page=1" >Audi</a>
              </li>
              <li className="hover:text-white cursor-pointer">
                <a href="/lexus?page=1" >Lexus</a>
              </li>
              <li className="hover:text-white cursor-pointer">
                <a href="/hyundai?page=1">Hyundai</a>
              </li>

              <li className="hover:text-white cursor-pointer">
                <a href="/jeep?page=1" >Jeep</a>
              </li>

            </ul>
          </div>

          {/* Column 3 - Contact & Social Media */}
          <div>
            <h3 className="text-lg font-semibold text-yellow-500">Contact Us</h3>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li className="flex items-center">
                <BiLogoGmail className="mr-2" size="20" />
                damagedvarvin@gmail.com
              </li>
              <li className="flex items-center">
                <FaTelegram className="mr-2" size="20" />
                <a
                  href="https://t.me/damagedcarvininfo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  @damagedcarvininfo
                </a>
              </li>
            </ul>
            {/* Social Media Icons */}
            <div className="mt-6 flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <FaFacebook size="30" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <FaTwitter size="30" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <FaInstagram size="30" />
              </a>
              <a
                href="https://mail.google.com/mail/u/0/#inbox?compose=new"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <BiLogoGmail size="30" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer - Copyright */}
        <div className="mt-8 border-t border-gray-700 pt-4">
          <div className="text-center text-sm text-gray-500">
            © 2024 D.C.V. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
