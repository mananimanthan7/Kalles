import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  PiIcon as Pinterest,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="container mx-auto lg:px-48 px-4 bg-[#f5f4f5]">
        {/* Top Section: 5 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5  py-14 ">
          {/* Column 1: Logo & Contact */}
          <div className="lg:col-span-1 ">
            <div className="mb-6">
              <img
                src="https://kalles-5.myshopify.com/cdn/shop/files/kalles.svg?v=1717404087&width=110"
                alt="kalles"
                className="w-28 opacity-90"
              />
            </div>
            <div className="space-y-4 text-[14px] text-[#878787]">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  strokeWidth={1.5}
                  className="mt-1 flex-shrink-0 text-[#222]"
                />
                <p>184 Main Rd E, St Albans VIC 3021, Australia</p>
              </div>
              <div className="flex items-center gap-3 hover:text-[#43D1F0] cursor-pointer transition-colors">
                <Mail
                  size={18}
                  strokeWidth={1.5}
                  className="flex-shrink-0 text-[#222]"
                />
                <p>contact@company.com</p>
              </div>
              <div className="flex items-center gap-3 hover:text-[#43D1F0] cursor-pointer transition-colors">
                <Phone
                  size={18}
                  strokeWidth={1.5}
                  className="flex-shrink-0 text-[#222]"
                />
                <p>+001 2233 456</p>
              </div>
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6 text-[#222]">
              <Facebook
                size={18}
                className="hover:text-[#43D1F0] cursor-pointer transition-colors"
              />
              <Twitter
                size={18}
                className="hover:text-[#43D1F0] cursor-pointer transition-colors"
              />
              <Instagram
                size={18}
                className="hover:text-[#43D1F0] cursor-pointer transition-colors"
              />
              <Youtube
                size={18}
                className="hover:text-[#43D1F0] cursor-pointer transition-colors"
              />
              <Pinterest
                size={18}
                className="hover:text-[#43D1F0] cursor-pointer transition-colors"
              />
            </div>
          </div>

          {/* Column 2: Categories */}
          <div className="lg:pl-8">
            <h4 className="text-[16px] font-bold text-[#222] mb-6">
              Categories
            </h4>
            <div className="flex flex-col space-y-3 text-[14px] text-[#878787]">
              <Link
                to="/collections/men"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Men
              </Link>
              <Link
                to="/collections/women"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Women
              </Link>
              <Link
                to="/collections/accessories"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Accessories
              </Link>
              <Link
                to="/collections/shoes"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Shoes
              </Link>
              <Link
                to="/collections/watch"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Watch
              </Link>
              <Link
                to="/collections/dress"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Dress
              </Link>
            </div>
          </div>

          {/* Column 3: Information */}
          <div className="lg:pl-4">
            <h4 className="text-[16px] font-bold text-[#222] mb-6">
              Information
            </h4>
            <div className="flex flex-col space-y-3 text-[14px] text-[#878787]">
              <Link
                to="/about-us"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                About us
              </Link>
              <Link
                to="/contact-us"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Contact us
              </Link>
              <Link
                to="/store-location"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Store Location
              </Link>
              <Link
                to="/blog"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Blog
              </Link>
              <Link
                to="/faq"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                FAQ
              </Link>
            </div>
          </div>

          {/* Column 4: Useful links */}
          <div className="">
            <h4 className="text-[16px] font-bold text-[#222] mb-6">
              Useful links
            </h4>
            <div className="flex flex-col space-y-3 text-[14px] text-[#878787]">
              <Link
                to="/latest-news"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Latest News
              </Link>
              <Link
                to="/my-account"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                My Account
              </Link>
              <Link
                to="/size-guide"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                Size Guide
              </Link>
              <Link
                to="/faqs"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                FAQs
              </Link>
              <Link
                to="/faqs-2"
                className="hover:text-[#43D1F0] transition-colors w-fit">
                FAQs 2
              </Link>
            </div>
          </div>

          {/* Column 5: Newsletter */}
          <div className="lg:col-span-1">
            <h4 className="text-[16px] font-bold text-[#222] mb-6">
              Newsletter Signup
            </h4>
            <p className="text-[14px] text-[#878787] mb-6 leading-relaxed">
              Subscribe to our newsletter and get 10% off your first purchase
            </p>
            <div className="relative mb-6">
              <input
                type="email"
                placeholder="Enter email addre..."
                className="w-full h-11 px-3 bg-transparent border-2 border-black rounded-full text-[13px] transition-colors"
              />
              <button className="absolute top-0 right-0 h-9 mt-1 mr-1 px-4 bg-[#222] text-white text-[12px] font-bold rounded-full hover:bg-[#43D1F0] transition-colors">
                Subscribe
              </button>
            </div>
            {/* Payment Logos Placeholder */}
            <div className="flex flex-wrap items-center gap-5 opacity-60">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
                alt="Visa"
                className="h-4"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                alt="Mastercar4"
                className="h-4"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                alt="PayPal"
                className="h-4"
              />
              
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Section: Copyright & Links */}
      <div className="py-8 border-t lg:px-48 px-4 border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-[#878787]">
        <div className="text-center md:text-left">
          All Rights Reserved © 2025{" "}
          <span className="text-[#43D1F0] font-semibold">Kalles</span> - Developed
          by <span className="text-[#222] font-semibold">The4</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/shop" className="hover:text-[#43D1F0] transition-colors">
            Shop
          </Link>
          <Link
            to="/contact-us"
            className="hover:text-[#43D1F0] transition-colors">
            Contact us
          </Link>
          <Link
            to="/about-us"
            className="hover:text-[#43D1F0] transition-colors">
            About us
          </Link>
          <Link to="/blog" className="hover:text-[#43D1F0] transition-colors">
            Blog
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
