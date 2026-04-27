"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const SLIDES = [
  {
    img: "./ban1.webp",
  },
  {
    img: "./ban2.webp",
  },
  {
    img: "./ban3.webp",
  },
  {
    img: "./ban4.webp",
  },
  {
    img: "./ban5.webp",
  },
  {
    img: "./ban6.webp",
  },
  {
    img: "./ban7.webp",
  },
  {
    img: "./ban8.webp",
  },
  {
    img: "./ban9.webp",
  },
  {
    img: "./ban1.webp",
  },
];

const TILES = [
  { title: "Fast Cooling ACs", subtitle: "Voice command", accent: "from-slate-900 to-slate-600" },
  { title: "Take the survey", subtitle: "Share your experience", accent: "from-pink-500 to-amber-400" },
  { title: "Big On Deals", subtitle: "Diapers & Baby", accent: "from-emerald-600 to-lime-400" },
];

function Dot({ active }) {
  return (
    <span
      className={`h-1.5 rounded-full transition-all duration-300 ease-in-out ${
        active ? "bg-slate-800 w-5" : "bg-slate-300 w-1.5"
      }`}
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  const slides = useMemo(() => SLIDES, []);
  const [idx, setIdx] = useState(0);
  const trackRef = useRef(null);

  // Auto-scroll logic
  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [slides.length]);

  // Handle snapping and alignment
  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;

    const activeItem = container.children?.[idx];
    if (activeItem instanceof HTMLElement) {
      const offset = activeItem.offsetLeft - container.offsetLeft - 16;
      container.scrollTo({
        left: offset,
        behavior: "smooth",
      });
    }
  }, [idx]);

  return (
    <section className="w-full bg-white py-8">
      <div className="mx-auto max-w-7xl px-4">
        
        <div className="relative">
          {/* Main Track */}
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2"
          >
            {slides.map((slide, i) => (
              <div
                key={i}
                // lg:basis-[40%] ensures 2 full cards + 1 half card (peeking)
                className="shrink-0 basis-[85%] sm:basis-[48%] lg:basis-[40%] snap-start"
              >
                <div className="relative h-45 sm:h-55 md:h-65 overflow-hidden rounded-3xl bg-slate-100 shadow-sm transition-all active:scale-[0.98]">
                  <img
                    src={slide.img}
                    alt={slide.title}
                    className="h-full w-full object-cover"
                    loading={i < 3 ? "eager" : "lazy"}
                  />
                  
                </div>
              </div>
            ))}
          </div>

          {/* Animated Pill Pagination */}
          <div className="mt-6 flex items-center justify-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                className="group flex h-4 items-center justify-center px-0.5"
                aria-label={`Go to slide ${i + 1}`}
              >
                <Dot active={i === idx} />
              </button>
            ))}
          </div>
        </div>

        

        
      </div>

      {/* Hide Scrollbars Utility */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}