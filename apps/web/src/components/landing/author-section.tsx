"use client";

import { useRef } from "react";

import { buttonVariants } from "@biograph/ui/components/button";
import { cn } from "@biograph/ui/lib/utils";

import { LandingContainer } from "./container";
import { useScrollReveal } from "./use-scroll-reveal";

export function AuthorSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} id="about" className="flex min-h-screen items-center bg-white py-20">
      <LandingContainer>
        <div className="grid items-center gap-12 lg:grid-cols-[420px_1fr] lg:gap-16">
          <div className="js-reveal flex justify-center lg:justify-start">
            <div className="h-[460px] w-[340px] overflow-hidden rounded-t-[9999px] rounded-b-none bg-muted shadow-sm sm:h-[540px] sm:w-[420px]">
              <img
                alt="Treena Reynolds portrait"
                className="h-full w-full object-cover"
                loading="lazy"
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80"
              />
            </div>
          </div>

          <div className="grid gap-5 font-[family-name:var(--font-hero-body)]">
            <p className="js-reveal text-sm font-semibold tracking-wide text-[#0b3a46]">
              About Author
            </p>
            <h2 className="js-reveal text-balance text-4xl font-semibold leading-none text-[#d6a25a] sm:text-5xl">
              Treena Reynolds
            </h2>
            <div className="grid gap-4">
              <p className="js-reveal max-w-xl text-pretty text-[13px] leading-6 text-black/70">
                Treena began by capturing moments through the lens of her camera. Later, her work as
                a transformation energy coach gave her a deeper understanding of how thoughts and
                stories shape the way people see themselves.
              </p>
              <p className="js-reveal max-w-xl text-pretty text-[13px] leading-6 text-black/70">
                With strong academic training and years of experience, she has helped many find
                clarity and confidence. Now she brings that same vision to children’s books,
                blending sharp detail with warmth, humor, and heart.
              </p>
            </div>
            <div className="js-reveal pt-1">
              <a
                href="#books"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 w-fit rounded-full bg-[#0b3a46] px-8 text-[13px] font-medium text-white hover:bg-[#0f4655]",
                )}
              >
                Read More
              </a>
            </div>
          </div>
        </div>
      </LandingContainer>
    </section>
  );
}
