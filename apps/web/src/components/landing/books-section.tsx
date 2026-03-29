"use client";

import { useRef } from "react";

import { buttonVariants } from "@biograph/ui/components/button";
import { cn } from "@biograph/ui/lib/utils";

import { LandingContainer } from "./container";
import { useScrollReveal } from "./use-scroll-reveal";

const latestBook = {
  title: "Ticklish Cloud",
  eyebrow: "Latest Book Insight",
  description:
    "Ticklish Cloud is a lighthearted story that children enjoy returning to. The language is simple enough for early readers while still inviting parents to share aloud. Karissa Feese’s illustrations add bright, playful detail, making Treena’s concept of a cloud that laughs feel authentic on the page.",
  description2:
    "The book works well for family reading or in a classroom setting. Its mix of fun and clarity keeps children engaged while encouraging an early love of books.",
  imageSrc: "/ticklishcloud.jpg",
} as const;

export function BooksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef, { stagger: 0.08 });

  return (
    <section ref={sectionRef} id="books" className="flex min-h-[100vh] items-center bg-white py-16">
      <LandingContainer>
        <div className="grid items-center gap-12 lg:grid-cols-[460px_1fr] lg:gap-16">
          <div className="js-reveal flex justify-center lg:justify-start">
            <div className="relative rotate-[-8deg]">
              <div className="w-[320px] rounded-[34px] bg-[#111827] p-3 shadow-2xl sm:w-[360px]">
                <div className="rounded-[28px] bg-black p-1">
                  <img
                    alt={latestBook.title}
                    className="aspect-[3/4] w-full rounded-[24px] object-cover"
                    loading="lazy"
                    src={latestBook.imageSrc}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <p className="js-reveal font-[family-name:var(--font-hero-body)] text-sm font-semibold tracking-wide text-[#0b3a46]">
              {latestBook.eyebrow}
            </p>
            <h2 className="js-reveal font-[family-name:var(--font-hero)] text-balance text-5xl leading-none text-[#d6a25a] sm:text-6xl">
              {latestBook.title}
            </h2>
            <div className="grid gap-4 font-[family-name:var(--font-hero-body)]">
              <p className="js-reveal max-w-2xl text-pretty text-[13px] leading-6 text-black/70">
                {latestBook.description}
              </p>
              <p className="js-reveal max-w-2xl text-pretty text-[13px] leading-6 text-black/70">
                {latestBook.description2}
              </p>
            </div>
            <div className="js-reveal pt-2">
              <a
                href="#about"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 w-fit rounded-full bg-[#0b3a46] px-8 font-[family-name:var(--font-hero-body)] text-[13px] font-medium text-white hover:bg-[#0f4655]",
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
