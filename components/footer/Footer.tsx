import React from "react";
import { BiLogoGmail } from "react-icons/bi";
import { FaTelegram, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import Image from "next/image"; // Import Next.js Image for SEO optimization and better performance
import { blogs } from "@/pages/blog";

const Footer = () => {
  const PA = "https://vinhistory.s3.amazonaws.com/public/admin";

  return (
    <div className="bg-gradient-to-r from-[#0f5156] via-[#0f4144] to-gray-900 text-white px-8 pt-16 pb-8">
      {/* Top Section */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-16">
        {/* Logo Section */}
        <div className="flex flex-col items-center sm:items-start">
          <a href="/" className="inline-flex items-center space-x-4">
            <Image
              className="w-[120px] h-[120px] rounded-full shadow-md hover:scale-105 transition-all"
              src={PA + "/checkedvinweb1.png"}
              alt="CheckedVin logo"
              width={120}
              height={120}
            />
            <span className="text-2xl font-bold uppercase text-white tracking-wide">
              CheckedVin
            </span>
          </a>
          <p className="mt-4 text-sm text-gray-400 max-w-xs text-center sm:text-left">
            Your trusted partner for importing quality vehicles from the USA. We offer the best service and reliability for our customers.
          </p>
        </div>

        {/* Links Section */}
        <div className="grid sm:grid-cols-2 gap-12 lg:col-span-3 items-center">
          {/* Menu */}
          <div>
            <p className="font-semibold text-lg text-white mb-4">Quick Links</p>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>


          {/* Menu */}
          <div>
            <a  href="/blog" className="font-semibold text-lg text-white ">Blog</a>
            <ul className="space-y-2 text-gray-400">
              {blogs.map((blog) => (
                <li key={blog.id}><a href={`/blog/${blog.title?.replace(/ /g, '-')}`} className="hover:text-white transition-colors">{blog.title}</a></li>
              ))}
            </ul>
          </div>

          {/* Social Media Section */}
          <div>
            <p className="font-semibold text-lg text-white mb-4">Follow Us</p>
            <div className="flex space-x-6">
              <a href="https://facebook.com" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook size={25} />
              </a>
              <a href="https://instagram.com" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram size={25} />
              </a>
              <a href="https://twitter.com" className="text-gray-400 hover:text-white transition-colors">
                <FaTwitter size={25} />
              </a>
              <a href="https://t.me/checkedvininfo" className="text-gray-400 hover:text-white transition-colors">
                <FaTelegram size={25} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-600 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
        <p className="text-sm text-gray-400">© 2024 CheckedVin. All rights reserved.</p>
        <div className="mt-4 sm:mt-0">
          <a
            href="https://mail.google.com/mail/u/0/#inbox?compose=new"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Email us"
          >
            <BiLogoGmail size={30} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
