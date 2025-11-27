"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function HeroSection() {
  const [scrollPosition, setScrollPosition] = useState(0);

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("category-scroll");
    if (container) {
      const scrollAmount = 400;
      const newPosition =
        direction === "left"
          ? scrollPosition - scrollAmount
          : scrollPosition + scrollAmount;
      container.scrollTo({ left: newPosition, behavior: "smooth" });
      setScrollPosition(newPosition);
    }
  };

  return (
    <section className="py-12">
      <div className="mx-auto px-4 lg:px-0">
        {/* Breadcrumb */}
        <div className="text-center md:text-start mb-6 text-sm text-gray-600 max-w-7xl mx-auto">
          <span>Home</span>
          <span className="mx-2">/</span>
          <span>Collections</span>
          <span className="mx-2">/</span>
          <span className="">Engagement Rings</span>
          <span className="font-bold text-black block">(1140 products)</span>
        </div>

        {/* Hero Text */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Engagement Rings
          </h1>
          <p className="text-gray-600 text-lg mb-2">
            Explore an array of beautiful jewellery designed to suit every
            style.
          </p>
          <p className="text-gray-600 hidden md:block">
            Shop your favourite categories and find the perfect piece to make
            any moment special.
          </p>
        </div>
        <Image
          src="/hero.png"
          alt="Engagement Rings"
          width={1200}
          height={400}
          className="w-full h-64 object-cover rounded-lg shadow-md"
        />
      </div>
    </section>
  );
}
