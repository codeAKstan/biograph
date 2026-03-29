"use client";

import { useRef } from "react";

import { LandingContainer } from "./container";
import { useScrollReveal } from "./use-scroll-reveal";

const platforms = [
  { alt: "Barnes & Noble Press", src: "/barnes.png", variant: "pill" as const },
  { alt: "Amazon", src: "/amazon.png", variant: "amazon" as const },
  { alt: "Rakuten Kobo", src: "/rakuten.png", variant: "pill" as const },
  { alt: "Apple Books", src: "/Apple-Books.png", variant: "tile" as const },
  { alt: "Tolino", src: "/Tolino.jpg", variant: "tile" as const },
  { alt: "Smashwords", src: "/Samshwords.webp", variant: "tile" as const },
  { alt: "Fable", src: "/Fable.webp", variant: "tile" as const },
] as const;

export function PlatformsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef, { stagger: 0.06 });

  return (
    <section
      ref={sectionRef}
      id="platforms"
      className="relative flex min-h-[100vh] items-center overflow-hidden bg-[#0b1f2a] py-20 text-white"
    >
      <div className="absolute inset-0">
        <img alt="Background" className="h-full w-full object-cover" src="/Back.jpg" />
        <div className="absolute inset-0 bg-black/45" />
      </div>
      <LandingContainer>
        <div className="relative grid justify-items-center gap-10 text-center">
          <div className="grid gap-2">
            <p className="js-reveal font-[family-name:var(--font-hero-body)] text-sm font-semibold tracking-wide text-white/85">
              Get Your Copy Today!
            </p>
            <h2 className="js-reveal font-[family-name:var(--font-hero)] text-balance text-4xl leading-[1.05] tracking-wide sm:text-5xl">
              Ticklish Cloud Is Available On All Major Platforms
            </h2>
          </div>

          <div className="grid w-full max-w-5xl gap-6">
            <div className="grid items-center gap-8 md:grid-cols-3">
              {platforms.slice(0, 3).map((p) => {
                return (
                  <div
                    key={p.src}
                    className={[
                      "js-reveal mx-auto flex h-16 w-full max-w-[320px] items-center justify-center",
                      
                    ].join(" ")}
                  >
                    <img
                      alt={p.alt}
                      className="h-16 w-auto max-w-full object-contain"
                      loading="lazy"
                      src={p.src}
                    />
                  </div>
                );
              })}
            </div>

            <div className="grid items-center justify-items-center gap-8 md:grid-cols-4">
              {platforms.slice(3).map((p) => {
                return (
                  <div
                    key={p.src}
                    className="js-reveal flex h-20 w-40 items-center justify-center"
                  >
                    <img
                      alt={p.alt}
                      className="h-14 w-auto max-w-full object-contain drop-shadow-lg"
                      loading="lazy"
                      src={p.src}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </LandingContainer>
    </section>
  );
}
