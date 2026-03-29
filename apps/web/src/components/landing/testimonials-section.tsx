"use client";

import { useRef } from "react";
import { User } from "lucide-react";

import { LandingContainer } from "./container";
import { useScrollReveal } from "./use-scroll-reveal";

const testimonials = [
  {
    quote:
      "This feels like the kind of book I would have loved as a child. Simple story, gentle message, nothing complicated. Just makes you smile.",
    name: "Hannah Collins",
  },
  {
    quote:
      "I read this to my son before bedtime. He kept pointing at the pictures and laughing. The story has a calm feeling that helped settle him down for sleep.",
    name: "Daniel Perez",
  },
] as const;

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef, { stagger: 0.14 });

  return (
    <section ref={sectionRef} id="reviews" className="relative overflow-hidden bg-[#0b1f2a] py-24 text-white">
      <div className="absolute inset-0">
        <img
          alt="Background"
          className="h-full w-full object-cover opacity-30 blur-[2px]"
          src="/slider-book-1-100x50.webp"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/60 to-black/70" />
      </div>

      <svg
        aria-hidden="true"
        className="absolute left-0 top-0 h-16 w-full text-white"
        preserveAspectRatio="none"
        viewBox="0 0 1440 80"
        fill="currentColor"
      >
        <path d="M0 0h1440v22c-240 32-480 48-720 48S240 54 0 22V0z" />
      </svg>

      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-16 w-full text-white"
        preserveAspectRatio="none"
        viewBox="0 0 1440 80"
        fill="currentColor"
      >
        <path d="M0 80h1440V58c-240-32-480-48-720-48S240 26 0 58v22z" />
      </svg>

      <LandingContainer>
        <div className="relative grid gap-12">
          <div className="grid justify-items-center gap-2 text-center">
            <p className="js-reveal font-[family-name:var(--font-hero-body)] text-sm font-semibold tracking-wide text-white/80">
              Feedback Station
            </p>
            <h2 className="js-reveal font-[family-name:var(--font-hero)] text-4xl leading-none tracking-wide sm:text-5xl">
              Words of the Readers
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => {
              return (
                <figure key={t.name} className="js-reveal bg-white px-10 py-10 text-black shadow-xl">
                  <div className="grid justify-items-center gap-6 text-center">
                    <div className="grid size-14 place-items-center rounded-full bg-[#1f5f88] text-white">
                      <User className="size-7" />
                    </div>
                    <blockquote className="max-w-[56ch] font-[family-name:var(--font-hero-body)] text-sm leading-7 text-black/80">
                    “{t.quote}”
                    </blockquote>
                    <figcaption className="font-[family-name:var(--font-hero-body)] text-xs tracking-[0.25em] text-black/70">
                      ~ {t.name}
                    </figcaption>
                  </div>
                </figure>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2">
            <span className="size-1.5 rounded-full bg-white/60" />
            <span className="size-1.5 rounded-full bg-white/30" />
          </div>
        </div>
      </LandingContainer>
    </section>
  );
}
