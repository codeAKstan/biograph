"use client";

import { useRef } from "react";

import { LandingContainer } from "./container";
import { useScrollReveal } from "./use-scroll-reveal";

function Star({
  className,
}: {
  className: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2.5l2.65 6.02 6.56.56-4.97 4.31 1.48 6.41L12 16.9 6.28 19.8l1.48-6.41-4.97-4.31 6.56-.56L12 2.5z" />
    </svg>
  );
}

export function FeaturedBookSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef, { stagger: 0.1, y: 22 });

  return (
    <section
      ref={sectionRef}
      id="featured"
      className="relative flex min-h-[100vh] items-center overflow-hidden bg-[#083848] py-16 text-white sm:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Star className="absolute left-8 top-10 size-5 rotate-12 text-white/70" />
        <Star className="absolute left-[38%] top-8 size-4 -rotate-6 text-white/55" />
        <Star className="absolute left-24 bottom-16 size-4 rotate-12 text-white/55" />
        <Star className="absolute left-[46%] bottom-10 size-6 -rotate-12 text-white/70" />
        <Star className="absolute right-[42%] top-[46%] size-4 rotate-6 text-white/55" />
      </div>
      <LandingContainer>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_460px] lg:gap-14">
          <div className="grid gap-4">
            <p className="js-reveal font-[family-name:var(--font-hero-body)] text-base font-semibold tracking-wide text-white/90">
              Wealth as Generosity
            </p>
            <h2 className="js-reveal font-[family-name:var(--font-hero)] text-balance text-5xl leading-[1.02] tracking-wide sm:text-6xl">
              Luxury Mindset Explained
            </h2>
            <p className="js-reveal max-w-xl font-[family-name:var(--font-hero-body)] text-pretty text-lg leading-8 text-white/85">
              A deeply personal exploration of what it means to live richly – through nature,
              learning, presence, and connection
            </p>
            <p className="js-reveal max-w-xl font-[family-name:var(--font-hero-body)] text-pretty text-sm leading-7 text-white/75">
              When people think of luxury, they often picture opulence: sparkling jewels, designer
              handbags, private jets, sprawling estates. But for me, luxury isn’t about accumulation.
              It’s about alignment. It’s about connection. It’s about the choice to live with
              awareness, with gratitude, and with reverence for beauty in all its forms. It’s living
              in the moment and knowing I AM.
            </p>
          </div>

          <div className="js-reveal flex items-center justify-center lg:justify-end">
            <div className="w-full max-w-[460px] bg-white/10 p-4">
              <div className="bg-white p-3 shadow-xl">
                <img
                  alt="Luxury Mindset Explained"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                  src="/Cover4.jpg"
                />
              </div>
            </div>
          </div>
        </div>
      </LandingContainer>
    </section>
  );
}
