"use client";

import { Facebook, Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import { useRef } from "react";

import { LandingContainer } from "./container";
import { useScrollReveal } from "./use-scroll-reveal";

export function ContactFooter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef, { stagger: 0.08, start: "top 88%" });

  return (
    <footer ref={sectionRef} id="contact" className="bg-white text-black">
      <LandingContainer className="py-16">
        <div className="grid gap-12 font-[family-name:var(--font-hero-body)] md:grid-cols-2 lg:grid-cols-4 lg:gap-16">
          <div className="grid gap-4">
            <div className="js-reveal text-sm font-semibold tracking-wide text-[#d6a25a]">
              AUTHOR BEHIND THE STORIES
            </div>
            <p className="js-reveal max-w-sm text-[13px] leading-6 text-black/70">
              Treena E. Reynolds is a professional coach and author who blends important lessons
              with real-life advice, aiming to help people grow. Her work speaks to everyday
              challenges and small wins.
            </p>
            <div className="js-reveal flex items-center gap-2 pt-2">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "X" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
              ].map(({ Icon, label }) => {
                return (
                  <a
                    key={label}
                    aria-label={label}
                    className="grid size-7 place-items-center bg-[#0b3a46] text-white hover:bg-[#0f4655]"
                    href="#"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="js-reveal text-sm font-semibold tracking-wide text-[#d6a25a]">
              USEFUL LINKS
            </div>
            <div className="js-reveal grid gap-2 text-[13px] text-black/70">
              {[
                { href: "#top", label: "Home" },
                { href: "#about", label: "About Author" },
                { href: "#books", label: "About Book" },
                { href: "#contact", label: "Reach The Author" },
              ].map((link) => {
                return (
                  <a key={link.href} className="w-fit hover:text-black" href={link.href}>
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="js-reveal text-sm font-semibold tracking-wide text-[#d6a25a]">
              EXPLORE MORE
            </div>
            <div className="js-reveal grid gap-2 text-[13px] text-black/70">
              {[
                { href: "#", label: "Privacy Policy" },
                { href: "#", label: "Terms and Conditions" },
              ].map((link) => {
                return (
                  <a key={link.label} className="w-fit hover:text-black" href={link.href}>
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="js-reveal text-sm font-semibold tracking-wide text-[#d6a25a]">
              CONTACT INFO
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
              <div className="js-reveal overflow-hidden border border-black/10">
                <div className="grid h-16 place-items-center bg-[#0b3a46] text-white">
                  <Mail className="size-6" />
                </div>
                <div className="grid gap-1 bg-white px-4 py-3 text-center">
                  <div className="text-[11px] font-semibold tracking-wide text-[#d6a25a]">Email:</div>
                  <div className="text-[12px] text-black/70">treena@bella-infinita.com</div>
                </div>
              </div>

              <div className="js-reveal overflow-hidden border border-black/10">
                <div className="grid h-16 place-items-center bg-[#0b3a46] text-white">
                  <Phone className="size-6" />
                </div>
                <div className="grid gap-1 bg-white px-4 py-3 text-center">
                  <div className="text-[11px] font-semibold tracking-wide text-[#d6a25a]">Phone:</div>
                  <div className="text-[12px] text-black/70">(720) 990-7246</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="js-reveal mt-14 border-t border-black/10 pt-6 text-center font-[family-name:var(--font-hero-body)] text-[12px] text-black/60">
          Copyrights © {new Date().getFullYear()} Treena Reynolds All Rights Reserved. Design &amp;
          Developed By Amazon Publisher Group
        </div>
      </LandingContainer>
    </footer>
  );
}
