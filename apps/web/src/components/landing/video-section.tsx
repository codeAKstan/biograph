"use client";

import { Play } from "lucide-react";
import { useRef } from "react";

import { buttonVariants } from "@biograph/ui/components/button";
import { cn } from "@biograph/ui/lib/utils";

import { LandingContainer } from "./container";
import { useScrollReveal } from "./use-scroll-reveal";

export function VideoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef, { start: "top 85%", y: 20, stagger: 0.1 });

  return (
    <section ref={sectionRef} id="watch" className="bg-white py-16 sm:py-20">
      <LandingContainer>
        <div className="grid gap-8">
          <div className="grid gap-2 text-center">
            <h2 className="js-reveal font-[family-name:var(--font-hero)] text-balance text-4xl text-[#DCA958] font-semibold leading-tight sm:text-4xl">
              Watch the latest video
            </h2>
    
          </div>

          <div className="js-reveal relative overflow-hidden  border bg-muted">
            <img
              alt="Video preview"
              className="h-full w-full object-cover"
              loading="lazy"
              src="/video.jpg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-black/10" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="grid place-items-center gap-3">
                <div className="grid place-items-center rounded-full border border-white/30 bg-white/10 p-5 text-white backdrop-blur">
                  <Play className="size-6" />
                </div>
                <div className="text-sm font-medium text-white">Play (placeholder)</div>
                <div className="text-xs text-white/70">YouTube/Vimeo link later</div>
              </div>
            </div>
          </div>

          
        </div>
      </LandingContainer>
    </section>
  );
}
