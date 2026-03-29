"use client";

import { Heart, Search, ShoppingBag } from "lucide-react";

export default function Header() {
  const links = [
    { href: "#top", label: "Home" },
    { href: "#about", label: "About Author" },
    { href: "#books", label: "About Book" },
    { href: "#contact", label: "Reach The Author" },
    {href: "/shop", label: "Shop"},
  ] as const;

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-[#d6d6d6] bg-white">
      <div className="mx-auto grid h-full w-full max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-6 px-4">
        <a
          href="#top"
          className="flex items-center font-[var(--font-brand)] text-[28px] leading-none text-[#6f8798]"
        >
          <img alt="Treena Reynolds" className="h-9 w-auto" src="/LogoF.png" />
        </a>

        <nav className="hidden items-center justify-center gap-10 font-[family-name:var(--font-nav)] text-[13px] text-[#3b3b3b] md:flex">
          {links.map((link) => {
            const isActive = link.href === "#top";
            return (
              <a
                key={link.href}
                href={link.href}
                className={[
                  "border-b-2 py-1 font-medium tracking-wide",
                  isActive ? "border-[#9fb4c5]" : "border-transparent hover:border-[#9fb4c5]",
                ].join(" ")}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-4 text-[#111827]">
          <button
            aria-label="Search"
            className="inline-flex size-9 items-center justify-center rounded-md hover:bg-black/5"
            type="button"
          >
            <Search className="size-5" />
          </button>
          <button
            aria-label="Favorites"
            className="inline-flex size-9 items-center justify-center rounded-md hover:bg-black/5"
            type="button"
          >
            <Heart className="size-5" />
          </button>
          <button
            aria-label="Cart"
            className="relative inline-flex size-9 items-center justify-center rounded-md hover:bg-black/5"
            type="button"
          >
            <ShoppingBag className="size-5" />
            <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-[#111827] text-[10px] leading-none text-white">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
