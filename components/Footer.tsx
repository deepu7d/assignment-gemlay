"use client";

import { Phone, Mail, MapPin, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-[#141c1e] text-white">
      <div className="mx-auto px-10 py-8 md:py-12">
        <div className="hidden md:grid md:grid-cols-5 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-[#4dd4d4] text-lg font-bold mb-4">
              CONTACT US
            </h3>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#4dd4d4] flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium">+91 98888 98866</p>
                <p className="text-red-400 text-sm">
                  (10am-8pm, 7 days a week)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#4dd4d4] flex-shrink-0 mt-1" />
              <p>info@gemlay.com</p>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#4dd4d4] flex-shrink-0 mt-1" />
              <p>
                Gemlay Jewels Private Limited
                <br />
                Unit No 15, Ground Floor, Jubilee
                <br />
                Junction , Mohali , 160062 .
              </p>
            </div>
            <div className="pt-4">
              <h4 className="font-medium mb-3">Download Our Application</h4>
              <div className="flex gap-3">
                <a href="#" className="hover:opacity-80 transition">
                  <Image
                    src="/apple-logo.png"
                    alt="Apple Store"
                    width={200}
                    height={80}
                    className="w-auto"
                  />
                </a>
                <a href="#" className="hover:opacity-80 transition">
                  <Image
                    src="/apple-logo.png"
                    alt="App Store"
                    width={200}
                    height={80}
                    className="w-auto"
                  />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-[#4dd4d4] text-lg font-bold mb-4">
              OUR SERVICES
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Gold Rates
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Digital Gold
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Various Payment Method
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Financing Options
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Gemlay Assurance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Franchise Enquiry
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#4dd4d4] text-lg font-bold mb-4">
              OUR POLICIES
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  15-Day Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Free Shipping
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Lifetime Exchange Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Return And Refund Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Terms & Conditions On Offers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#4dd4d4] text-lg font-bold mb-4">
              JEWELLERY KNOWLEDGE
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Gold Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Diamond Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Jewellery Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Solitaire Diamond Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Gemstone Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Certification Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Jewellery Gifting
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#4dd4d4] text-lg font-bold mb-4">ABOUT US</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Our Vision
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Why Gemlay ?
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Our Team
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Reviews And Ratings
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#4dd4d4] transition">
                  Press Release
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="md:hidden space-y-4">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Subscribe Newsletter</h2>
            <div className="space-y-3 max-w-sm mx-auto">
              <input
                type="email"
                placeholder="Email ID"
                className="w-full px-4 py-3 rounded-full bg-transparent border-2 border-[#4dd4d4] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4dd4d4]"
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                className="w-full px-4 py-3 rounded-full bg-transparent border-2 border-[#4dd4d4] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4dd4d4]"
              />
              <button className="w-full px-6 py-3 bg-[#4dd4d4] text-[#1a3d3d] rounded-full font-bold hover:bg-[#3dc4c4] transition">
                Subscribe Now
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center mb-6">
            <p className="text-xl font-bold mb-4">Pure Diamond Elegance</p>
            <div className="space-y-2 text-center">
              <div className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4 text-[#4dd4d4]" />
                <p className="font-medium">+91 98888 98866</p>
              </div>
              <p className="text-red-400 text-sm">(10am-8pm, 7 days a week)</p>
              <div className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4 text-[#4dd4d4]" />
                <p>info@gemlay.com</p>
              </div>
            </div>
            <p className="text-sm text-center mt-4 max-w-xs">
              Gemlay Jewels Private Limited Unit No 15, Ground Floor,
              <br />
              Jubilee Junction , Mohali , 160062 .
            </p>
          </div>

          <div className="border-t border-[#4dd4d4]/30">
            <button
              onClick={() => toggleSection("policies")}
              className="w-full flex items-center justify-between py-4 text-[#4dd4d4] font-bold"
            >
              <span>OUR POLICIES</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openSection === "policies" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "policies" && (
              <ul className="pb-4 space-y-2 pl-4">
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    15-Day Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Free Shipping
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Lifetime Exchange Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Return And Refund Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Terms & Conditions On Offers
                  </a>
                </li>
              </ul>
            )}
          </div>

          <div className="border-t border-[#4dd4d4]/30">
            <button
              onClick={() => toggleSection("services")}
              className="w-full flex items-center justify-between py-4 text-[#4dd4d4] font-bold"
            >
              <span>OUR SERVICES</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openSection === "services" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "services" && (
              <ul className="pb-4 space-y-2 pl-4">
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Gold Rates
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Digital Gold
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Various Payment Method
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Financing Options
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Gemlay Assurance
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Franchise Enquiry
                  </a>
                </li>
              </ul>
            )}
          </div>

          <div className="border-t border-[#4dd4d4]/30">
            <button
              onClick={() => toggleSection("knowledge")}
              className="w-full flex items-center justify-between py-4 text-[#4dd4d4] font-bold"
            >
              <span>JEWELLERY KNOWLEDGE</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openSection === "knowledge" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "knowledge" && (
              <ul className="pb-4 space-y-2 pl-4">
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Gold Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Diamond Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Jewellery Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Solitaire Diamond Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Gemstone Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Certification Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Jewellery Gifting
                  </a>
                </li>
              </ul>
            )}
          </div>

          <div className="border-t border-b border-[#4dd4d4]/30">
            <button
              onClick={() => toggleSection("about")}
              className="w-full flex items-center justify-between py-4 text-[#4dd4d4] font-bold"
            >
              <span>ABOUT US</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openSection === "about" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "about" && (
              <ul className="pb-4 space-y-2 pl-4">
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Our Vision
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Why Gemlay ?
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Our Process
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Our Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Reviews And Ratings
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#4dd4d4] transition">
                    Press Release
                  </a>
                </li>
              </ul>
            )}
          </div>
        </div>

        <div className="border-t border-[#4dd4d4]/30 pt-6 mt-6 flex justify-between flex-col md:flex-row items-center">
          <div className="text-sm mb-4 hidden md:block">
            <p>© 2024 GEMLAY.COM . ALL RIGHTS RESERVED.</p>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-5">
            <span className="font-medium text-center">FOLLOW US :</span>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-[#1877f2] rounded-full flex items-center justify-center hover:opacity-80 transition"
              >
                <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] rounded-full flex items-center justify-center hover:opacity-80 transition"
              >
                <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#ff0000] rounded-full flex items-center justify-center hover:opacity-80 transition"
              >
                <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#e60023] rounded-full flex items-center justify-center hover:opacity-80 transition"
              >
                <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                  <path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:opacity-80 transition"
              >
                <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                  <path d="M12 0c-6.628 0-12 5.373-12 12s5.372 12 12 12 12-5.373 12-12-5.372-12-12-12zm0 19c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm3.5-9h-7c-.276 0-.5.224-.5.5s.224.5.5.5h7c.276 0 .5-.224.5-.5s-.224-.5-.5-.5zm-7 3h7c.276 0 .5-.224.5-.5s-.224-.5-.5-.5h-7c-.276 0-.5.224-.5.5s.224.5.5.5z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="hidden md:flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs">
              <a href="#" className="hover:text-[#4dd4d4] transition">
                SITE MAP
              </a>
              <span>|</span>
              <a href="#" className="hover:text-[#4dd4d4] transition">
                PRIVACY POLICY
              </a>
              <span>|</span>
              <a href="#" className="hover:text-[#4dd4d4] transition">
                TERMS AND CONDITIONS
              </a>
              <span>|</span>
              <a href="#" className="hover:text-[#4dd4d4] transition">
                FAQs
              </a>
            </div>
          </div>

          <div className="md:hidden mt-6 text-center">
            <h4 className="font-medium mb-3">Download Our Application</h4>
            <div className="flex justify-center gap-3">
              <a href="#" className="hover:opacity-80 transition">
                <div className="bg-black rounded-lg px-4 py-2 flex items-center gap-2">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <div className="text-left">
                    <p className="text-xs text-gray-400">GET IT ON</p>
                    <p className="text-sm font-bold text-white">Google Play</p>
                  </div>
                </div>
              </a>
              <a href="#" className="hover:opacity-80 transition">
                <div className="bg-black rounded-lg px-4 py-2 flex items-center gap-2">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                  </svg>
                  <div className="text-left">
                    <p className="text-xs text-gray-400">DOWNLOAD ON THE</p>
                    <p className="text-sm font-bold text-white">App Store</p>
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="md:hidden mt-6 text-center text-sm">
            <div className="flex justify-center gap-2 flex-wrap">
              <a href="#" className="hover:text-[#4dd4d4] transition">
                SITE MAP
              </a>
              <span>|</span>
              <a href="#" className="hover:text-[#4dd4d4] transition">
                PRIVACY POLICY
              </a>
              <span>|</span>
              <a href="#" className="hover:text-[#4dd4d4] transition">
                TERMS AND CONDITIONS
              </a>
              <span>|</span>
              <a href="#" className="hover:text-[#4dd4d4] transition">
                FAQs
              </a>
            </div>
            <p className="mt-4">© 2024 GEMLAY.COM . ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
