"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { skandicProperty } from "@/data/skandic";

const navItems = [
  { href: "#house", label: "The house" },
  { href: "#space", label: "The space" },
  { href: "#amenities", label: "Included" },
  { href: "#area", label: "The area" },
  { href: "#rates", label: "Rates" },
  { href: "#journal", label: "Journal" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Featured landing pages under /villas/* render their own nav (FeaturedNav).
  // Rendering this one too stacks two fixed navbars on top of each other.
  if (pathname?.startsWith("/villas/")) return null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-black/5 bg-[#FAF9F6]/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-12">
        {/* Brand */}
        <Link href="#top" className="group flex shrink-0 items-baseline gap-2 whitespace-nowrap">
          <span className="font-display text-xl font-medium tracking-tight text-[#1E201E]">
            {skandicProperty.name}
          </span>
          <span className="hidden text-xs text-[#5E655F] sm:inline">
            {skandicProperty.location}
          </span>
        </Link>

        {/* Desktop Nav: only from lg up, where all six links fit on one line */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-xs font-normal tracking-wide text-[#5E655F] transition hover:text-[#1E201E]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Enquire CTA */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <Link
            href="#enquiry"
            className="inline-flex whitespace-nowrap rounded-full bg-[#1E201E] px-5 py-2 text-xs font-medium text-white transition hover:bg-black"
          >
            Enquire
          </Link>

          {/* Mobile / tablet hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="rounded-full p-2 text-[#1E201E] hover:bg-black/5 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet drawer */}
      {menuOpen && (
        <div id="mobile-nav" className="border-b border-black/5 bg-[#FAF9F6] px-6 py-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#1E201E]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
