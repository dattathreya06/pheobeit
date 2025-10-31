"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface Slide {
  title: string;
  description: string;
  image: string;
  link: string;
  linkText: string;
}

const slides: Slide[] = [
  {
    title: "Technology Services Provider for Vida, UAQ",
    description: "Comprehensive IT solutions tailored for enterprise needs",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop",
    link: "/services/infrastructure",
    linkText: "Know More",
  },
  {
    title: "Empowering Technologies",
    description: "Innovative solutions for digital transformation",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=600&fit=crop",
    link: "/services/infrastructure",
    linkText: "Know More",
  },
  {
    title: "Technology Service Provider for Nshama Townsquare Development",
    description: "End-to-end technology services and support",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=600&fit=crop",
    link: "/services/infrastructure",
    linkText: "Know More",
  },
  {
    title: "End to End Technology Services Provider",
    description:
      "From infrastructure to security, we deliver complete solutions",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop",
    link: "/services/infrastructure",
    linkText: "Know More",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const next = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
    setAutoPlay(false);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    setAutoPlay(false);
  };

  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden rounded-lg group">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
          <div className="absolute inset-0 flex flex-col justify-center items-start p-8 md:p-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-2xl">
              {slide.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl">
              {slide.description}
            </p>
            <Link
              href={slide.link}
              className="px-6 py-3 bg-gradient-to-r from-secondary to-accent text-white rounded-lg hover:shadow-lg transition font-semibold"
            >
              {slide.linkText}
            </Link>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition opacity-0 group-hover:opacity-100"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition opacity-0 group-hover:opacity-100"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrent(index);
              setAutoPlay(false);
            }}
            className={`w-2 h-2 rounded-full transition ${
              index === current ? "bg-white w-8" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
