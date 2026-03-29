"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

function registerPlugins() {
  if (isRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  isRegistered = true;
}

type ScrollRevealOptions = {
  selector?: string;
  start?: string;
  y?: number;
  duration?: number;
  stagger?: number;
};

export function useScrollReveal<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  options: ScrollRevealOptions = {},
) {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    registerPlugins();

    const selector = options.selector ?? ".js-reveal";
    const start = options.start ?? "top 82%";
    const y = options.y ?? 24;
    const duration = options.duration ?? 0.8;
    const stagger = options.stagger ?? 0.12;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(element.querySelectorAll(selector), { opacity: 1, y: 0, clearProps: "transform" });
      return () => {};
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const q = gsap.utils.selector(element);
        const targets = q<HTMLElement>(selector);
        if (!targets.length) return;

        gsap.set(targets, { opacity: 0, y });

        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start,
            toggleActions: "play none none reverse",
          },
        });
      }, element);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [ref, options.duration, options.selector, options.stagger, options.start, options.y]);
}
