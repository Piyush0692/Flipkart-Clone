"use client";
import { useState } from "react";

export default function FeaturedBrands() {
  const brands = [
    { id: 1, image: "/doorNet.webp", text: "Up to 50% Off" },
    { id: 2, image: "/dove.webp", text: "Up to 40% Off" },
    { id: 3, image: "/baby.webp", text: "Shop now" },
    { id: 4, image: "/plix.webp", text: "Up to 80% Off" },
    { id: 5, image: "/aravi.webp", text: "Shop now" },
    { id: 6, image: "/maximise.webp", text: "Up to 60% Off" },
    { id: 7, image: "/sun.webp", text: "Top Deals" },
    { id: 8, image: "/plus.webp", text: "Special Offer" },
    { id: 9, image: "/intel.webp", text: "Limited Sale" },
    { id: 10, image: "/tres.webp", text: "Grab Now" },
  ];

  const [start, setStart] = useState(0);
  const visibleItems = brands.slice(start, start + 5);

  const nextSlide = () => {
    if (start < brands.length - 5) setStart(start + 1);
  };

  const prevSlide = () => {
    if (start > 0) setStart(start - 1);
  };

  return (
    <div className="w-full bg-white py-5 px-4">
      <div className="max-w-7xl mx-auto relative">

        <h2 className="text-4xl font-bold text-black mb-5">
          Featured Brands
        </h2>

        <div className="flex gap-4 overflow-hidden">
          {visibleItems.map((item, index) => (
            <div
              key={item.id}
              className={`relative group shrink-0 ${
                index === 4 ? "w-[11%]" : "w-[22%]"
              }`}
            >
              <img
                src={item.image}
                alt="brand"
                className="w-full h-auto rounded-2xl block group-hover:scale-105 transition duration-300"
              />

              <div className="absolute inset-0 rounded-2xl bg-linear-to-t from-black/70 to-transparent"></div>

              <p className="absolute bottom-3 left-3 text-white text-lg font-bold">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {start < brands.length - 5 && (
          <button
            onClick={nextSlide}
            className="absolute top-[60%] right-0 -translate-y-1/2 -translate-x-2 bg-white w-12 h-12 rounded-full shadow-lg text-2xl font-bold flex items-center justify-center"
          >
            ›
          </button>
        )}

        {start > 0 && (
          <button
            onClick={prevSlide}
            className="absolute top-[60%] left-0 -translate-y-1/2 translate-x-2 bg-white w-12 h-12 rounded-full shadow-lg text-2xl font-bold flex items-center justify-center"
          >
            ‹
          </button>
        )}

      </div>
    </div>
  );
}