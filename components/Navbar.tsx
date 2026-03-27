"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, MessageCircle, ChevronDown, LocationEdit } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  {
    label: "Services",
    href: "#services",
    children: [
      "Modular Kitchens",
      "Custom Cabinets",
      "Premium Granite",
      "Porcelain Surfaces",
      "Luxury Mirrors",
      "Building Materials",
    ],
  },
  { label: "Process", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-[#1B3A6B] text-white text-[11px] tracking-[0.18em] font-[family-name:var(--font-sans)] font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          <span className="hidden sm:flex opacity-80 gap-2"><LocationEdit size={16} /> Union Mall, Sharjah, UAE - Sat to Thu: 9AM – 10PM</span>
          <div className="flex items-center gap-5 ml-auto">
            <a href="tel:+971509101799" className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <Phone className="h-3 w-3" /> +971 50 910 1799
            </a>
            <a
              href="https://wa.me/971509101799"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-[#C9A227] text-white px-3 py-1 rounded-sm font-semibold hover:bg-[#b8911e] transition-colors"
            >
              <MessageCircle className="h-3 w-3" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
            ? "bg-white shadow-[0_2px_24px_rgba(27,58,107,0.10)] border-b border-[#E8E4DC]"
            : "bg-white border-b border-[#E8E4DC]"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link href="#home" className="flex items-center gap-3 flex-shrink-0">
              <div className="h-16 w-16 relative">
                <Image
                  src="/logo.png"
                  alt="Royal Elite Building Materials"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block leading-none">
                <div className="font-[family-name:var(--font-serif)] text-[17px] font-bold text-[#1B3A6B] tracking-wide leading-tight">
                  ROYAL ELITE
                </div>
                <div className="text-[9px] tracking-[0.32em] text-[#C9A227] font-[family-name:var(--font-sans)] font-semibold mt-0.5 uppercase">
                  Building Materials
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label} className="relative group">
                    <button
                      className="flex items-center gap-1 px-4 py-2 text-[13px] font-medium text-[#2C2C2C] hover:text-[#1B3A6B] tracking-wide font-[family-name:var(--font-sans)] transition-colors"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      {link.label}
                      <ChevronDown className="h-3.5 w-3.5 text-[#C9A227]" />
                    </button>
                    <div
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      className={`absolute top-full left-0 mt-1 w-52 bg-white border border-[#E8E4DC] shadow-xl rounded-sm overflow-hidden transition-all duration-200 ${servicesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
                        }`}
                    >
                      {link.children.map((child) => (
                        <a
                          key={child}
                          href="#services"
                          className="block px-4 py-2.5 text-[12px] text-[#3C3C3C] hover:bg-[#F4F1EB] hover:text-[#1B3A6B] font-[family-name:var(--font-sans)] tracking-wide border-b border-[#F0EDE6] last:border-0 transition-colors"
                        >
                          {child}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="px-4 py-2 text-[13px] font-medium text-[#2C2C2C] hover:text-[#1B3A6B] tracking-wide font-[family-name:var(--font-sans)] transition-colors relative after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[2px] after:bg-[#C9A227] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+971509101799"
                className="flex items-center gap-2 text-[13px] font-semibold text-[#1B3A6B] border border-[#1B3A6B]/20 px-4 py-2 rounded-sm hover:border-[#1B3A6B] transition-colors font-[family-name:var(--font-sans)] tracking-wide"
              >
                <Phone className="h-3.5 w-3.5" /> Call Now
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 text-[13px] font-semibold bg-[#1B3A6B] text-white px-5 py-2 rounded-sm hover:bg-[#C9A227] transition-colors font-[family-name:var(--font-sans)] tracking-wide"
              >
                Get Free Quote
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden p-2 rounded-sm border border-[#E0DDD5] text-[#1B3A6B]"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-[#E8E4DC] bg-white">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-[14px] font-medium text-[#2C2C2C] hover:bg-[#F4F1EB] hover:text-[#1B3A6B] rounded-sm font-[family-name:var(--font-sans)] tracking-wide transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-3">
                <a
                  href="https://wa.me/971509101799"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#C9A227] text-white py-3 rounded-sm text-sm font-semibold font-[family-name:var(--font-sans)]"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href="tel:+971509101799"
                  className="flex items-center justify-center gap-2 bg-[#1B3A6B] text-white py-3 rounded-sm text-sm font-semibold font-[family-name:var(--font-sans)]"
                >
                  <Phone className="h-4 w-4" /> Call Now
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}