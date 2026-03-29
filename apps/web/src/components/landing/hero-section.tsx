"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buttonVariants } from "@biograph/ui/components/button";
import { cn } from "@biograph/ui/lib/utils";
import { LandingContainer } from "./container";

const slides = [
  {
    title: "Welcome to Treena\nReynolds World",
    description: "Treena E. Reynolds transmutes imagination into vivid stories that children love. With a background in photography and a natural eye for detail, she brings a fresh perspective to children's literature.",
    buttonLink: "#about",
    buttonText: "Learn More",
    image: "/ticklishcloud.jpg",
  },
  {
    title: "A Story That\nSparks Joy",
    description: "Treena's debut book, Ticklish Cloud, is a gateway to laughter, creativity, and connection. Families and educators alike can count on her work to spark joy.",
    buttonLink: "#books",
    buttonText: "Learn More",
    image: "/Cover4.jpg",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[600px] overflow-hidden bg-slate-950 font-[family-name:var(--font-hero)] text-white"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/slider-book-1-100x50.webp"
          alt="Background"
          className="h-full w-full scale-110 object-cover opacity-30 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
      </div>

      <LandingContainer className="relative z-10 px-10 py-20 sm:px-14 lg:px-16 lg:py-32">
        <div className="flex items-center justify-between">
          <button
            onClick={prevSlide}
            className="absolute left-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black/80 shadow-md transition-colors hover:bg-white/90 sm:left-4 lg:-left-12"
            aria-label="Previous slide"
          >
            <ChevronLeft className="size-6" />
          </button>

          <div className="grid w-full items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <h1 className="animate-in fade-in slide-in-from-left-4 text-[56px] leading-[1.05] tracking-wide duration-700 sm:text-[64px] lg:text-[72px] whitespace-pre-line">
                {slides[currentSlide].title}
              </h1>
              <p className="max-w-xl animate-in fade-in slide-in-from-left-6 font-[family-name:var(--font-hero-body)] text-pretty text-[13px] leading-6 text-white/75 duration-700 delay-150 sm:text-[14px]">
                {slides[currentSlide].description}
              </p>
              <div className="animate-in fade-in slide-in-from-left-8 duration-700 delay-300">
                <a
                  href={slides[currentSlide].buttonLink}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "h-11 rounded-full bg-[#0b3a46] px-7 font-[family-name:var(--font-hero-body)] text-[13px] font-medium text-white hover:bg-[#0f4655]",
                  )}
                >
                  {slides[currentSlide].buttonText}
                </a>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[460px] animate-in fade-in zoom-in-95 duration-1000">
                <div className="relative overflow-hidden rounded-sm border border-white/75 bg-black shadow-2xl">
                  <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="aspect-[4/5] h-full w-full object-cover transition-opacity duration-500"
                    key={slides[currentSlide].image}
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={nextSlide}
            className="absolute right-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black/80 shadow-md transition-colors hover:bg-white/90 sm:right-4 lg:-right-12"
            aria-label="Next slide"
          >
            <ChevronRight className="size-6" />
          </button>
        </div>
      </LandingContainer>
    </section>
  );
}
