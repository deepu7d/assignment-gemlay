"use client";

import {
  Heart,
  ShoppingBag,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discount: string;
  bestseller: boolean;
  images: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 2,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 3,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 4,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 5,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 6,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 7,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 8,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 9,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 10,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 11,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
  {
    id: 12,
    name: "Yemeraly Wings Diamond Ring",
    price: 23336,
    originalPrice: 24336,
    discount: "10 % on off Making Charges",
    bestseller: true,
    images: 3,
  },
];

export default function ProductListing() {
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Rings");

  return (
    <section className="bg-gray-50 py-8">
      <div className="mx-auto px-4 lg:px-10">
        <div className="hidden lg:flex items-center justify-between mb-8 bg-white px-6 py-3">
          <div className="flex items-center gap-4">
            <button
              className="px-6 py-2 text-white rounded-full font-medium transition"
              style={{
                background:
                  "radial-gradient(50% 50% at 50% 50%, #00AB63 0%, #1B3536 100%)",
              }}
            >
              All Rings
            </button>
            <button className="px-6 py-2 text-gray-600 hover:text-gray-900 transition">
              New In
            </button>
            <button className="px-6 py-2 text-gray-600 hover:text-gray-900 transition">
              {"Today's Specials"}
            </button>
            <button className="px-6 py-2 text-gray-600 hover:text-gray-900 transition">
              Best Sellers
            </button>
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer hover:text-gray-900">
              <input
                type="checkbox"
                className="w-4 h-4 rounded accent-[#0d8080]"
              />
              <span>Designs in store</span>
            </label>
            <button className="px-6 py-2 border-2 border-[#0d8080] text-[#0d8080] rounded-full font-medium hover:bg-[#0d8080] hover:text-white transition">
              Ready to Ship
            </button>
            <div className="flex items-center gap-2 text-gray-600">
              <span>Sort By: Relevance</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="lg:hidden flex items-center justify-between mb-6 gap-4 text-xs">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span className="font-medium">Filters</span>
          </button>
          <button className="flex items-center gap-2 px-2 py-2 bg-[#0d8080] text-white rounded-lg font-medium">
            {selectedCategory}
            <ChevronRight className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm">
            <span className="">Sort By: Relevance</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-6">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-lg p-6 shadow-sm sticky top-4">
              <div className="flex items-center gap-2 mb-6">
                <h2 className="text-lg font-bold text-gray-900">FILTERS</h2>
                <span className="bg-[#0d8080] text-white text-xs px-2 py-0.5 rounded-full">
                  4
                </span>
              </div>

              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-3">PRICE</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      defaultChecked
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Below ₹ 10,001 <span className="text-gray-400">(2)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      ₹ 10,001 - ₹ 15,000{" "}
                      <span className="text-gray-400">(2)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      ₹ 15,001 - ₹ 20,000{" "}
                      <span className="text-gray-400">(22)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      ₹ 20,001 - ₹ 30,000{" "}
                      <span className="text-gray-400">(83)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      ₹ 30,001 - ₹ 40,000{" "}
                      <span className="text-gray-400">(89)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      ₹ 40,001 - ₹ 50,000{" "}
                      <span className="text-gray-400">(100)</span>
                    </span>
                  </label>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-3">PRODUCT TYPE</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="productType"
                      defaultChecked
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Rings <span className="text-gray-400">(589)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="productType"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Earrings <span className="text-gray-400">(124)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="productType"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Bracelets <span className="text-gray-400">(81)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="productType"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Pendants <span className="text-gray-400">(83)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="productType"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Bangles <span className="text-gray-400">(89)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="productType"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Necklaces <span className="text-gray-400">(100)</span>
                    </span>
                  </label>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-3">WEIGHT RANGE</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="weight"
                      defaultChecked
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Under 2 grams <span className="text-gray-400">(589)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="weight"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      2 grams - 5 grams{" "}
                      <span className="text-gray-400">(324)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="weight"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      5 grams - 10 grams{" "}
                      <span className="text-gray-400">(81)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="weight"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      10 grams - 20 grams{" "}
                      <span className="text-gray-400">(83)</span>
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-3">MATERIAL</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="material"
                      defaultChecked
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Diamond <span className="text-gray-400">(589)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="material"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Gold <span className="text-gray-400">(324)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="material"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Solitaire <span className="text-gray-400">(81)</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="material"
                      className="w-4 h-4 accent-[#0d8080]"
                    />
                    <span className="text-sm text-gray-600">
                      Gemstone <span className="text-gray-400">(83)</span>
                    </span>
                  </label>
                </div>
              </div>
              <button
                className="px-6 w-full py-2 mt-5 text-white rounded-full font-medium transition"
                style={{
                  background:
                    "radial-gradient(50% 50% at 50% 50%, #00AB63 0%, #1B3536 100%)",
                }}
              >
                More Filters
              </button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 ">
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-2xl overflow-hidden group">
      <div className="relative aspect-square">
        <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
          <span className="border border-[#0d8080] text-teal-800 text-[8px] px-4 py-1 rounded-full flex items-center gap-1">
            BESTSELLER
          </span>
        </div>

        <button className="absolute top-4 right-4 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md transition">
          <Heart className="w-4 h-4 text-gray-400 hover:text-red-500" />
        </button>

        <div className="relative h-full flex items-center justify-center">
          <Image
            src="/jwellery.jpg"
            alt={product.name}
            width={220}
            height={220}
            className="object-contain w-full shadow-md rounded-lg"
          />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm sm:text-xl font-bold text-gray-900">
            ₹{product.price.toLocaleString()}
          </span>
          <span className="text-xs sm:text-sm text-gray-400 line-through">
            ₹{product.originalPrice.toLocaleString()}
          </span>
        </div>
        <h3 className="text-xs sm:text-sm text-gray-700 mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-[#0d8080] font-medium mb-4">
          {product.discount}
        </p>

        <button
          className="w-full text-white py-2 sm:py-2 rounded-full text-xs sm:text-base font-medium flex items-center justify-center gap-2 transition"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, #00AB63 0%, #1B3536 100%)",
          }}
        >
          <ShoppingBag className="w-3 h-3 sm:w-4 sm:h-4" />
          BUY NOW
        </button>
      </div>
    </div>
  );
}
