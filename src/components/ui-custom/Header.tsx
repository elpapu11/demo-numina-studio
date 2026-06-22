"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Piercing", href: "#piercing" },
  { label: "Tattoo", href: "#tattoo" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] h-16 flex items-center justify-between transition-all duration-400",
          scrolled ? "bg-soft-black/[0.92] backdrop-blur-xl" : "bg-transparent"
        )}
      >
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleLinkClick("#hero"); }}
            className="font-cinzel text-lg tracking-[0.35em] text-light-text hover:opacity-80 transition-opacity"
          >
            NÚMINA
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                className="font-manrope text-[13px] font-medium tracking-[0.06em] text-light-text/70 hover:text-light-text transition-opacity duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/51992393169"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !py-2 !px-5"
            >
              Cotizar
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={cn("block w-5 h-[1.5px] bg-light-text transition-all duration-300", menuOpen && "rotate-45 translate-y-[4.5px]")} />
            <span className={cn("block w-5 h-[1.5px] bg-light-text transition-all duration-300", menuOpen && "opacity-0")} />
            <span className={cn("block w-5 h-[1.5px] bg-light-text transition-all duration-300", menuOpen && "-rotate-45 -translate-y-[4.5px]")} />
          </button>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[99] bg-soft-black flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
            className="font-cormorant text-3xl font-light text-light-text/80 hover:text-light-text transition-colors"
          >
            {link.label}
          </a>
        ))}
        <a
          href="https://wa.me/51992393169"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-4"
          onClick={() => setMenuOpen(false)}
        >
          Cotizar por WhatsApp
        </a>
      </div>
    </>
  );
}
