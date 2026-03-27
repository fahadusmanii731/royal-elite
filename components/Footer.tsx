import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const services = [
  "Modular Kitchens",
  "Custom Cabinets",
  "Premium Granite",
  "Porcelain Surfaces",
  "Luxury Mirrors",
  "Building Materials",
];

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Our Process", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact Us", href: "#contact" },
];

const coverage = ["Sharjah", "Dubai", "Abu Dhabi", "Ajman", "Ras Al Khaimah", "Fujairah"];

export default function Footer() {
  return (
    <footer>
      {/* CTA Banner */}
      <div className="bg-[#C9A227]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-[family-name:var(--font-serif)] text-[24px] sm:text-[28px] font-bold text-white leading-snug">
              Ready to Transform Your Space?
            </div>
            <p className="text-white/80 text-[14px] font-[family-name:var(--font-sans)] mt-1">
              Visit our showroom or call us - we're happy to help.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a
              href="https://wa.me/971509101799"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#1B3A6B] text-[13px] font-bold px-6 py-3 rounded-sm hover:bg-[#1B3A6B] hover:text-white transition-colors font-[family-name:var(--font-sans)] tracking-wide"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Now
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/40 text-white text-[13px] font-semibold px-6 py-3 rounded-sm hover:bg-white/10 transition-colors font-[family-name:var(--font-sans)] tracking-wide"
            >
              Get Free Quote <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-[#1B3A6B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-16 w-16 relative flex-shrink-0 bg-white rounded-sm">
                <Image
                  src="/logo.png"
                  alt="Royal Elite Building Materials"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <div className="font-[family-name:var(--font-serif)] text-[15px] font-bold text-white leading-tight">
                  ROYAL ELITE
                </div>
                <div className="text-[9px] tracking-[0.3em] text-[#C9A227] font-[family-name:var(--font-sans)] font-semibold">
                  BUILDING MATERIALS
                </div>
              </div>
            </div>
            <p className="text-[13px] text-white/55 leading-[1.8] font-[family-name:var(--font-sans)] font-light mb-6">
              Premium modular kitchens, custom cabinets, granite, porcelain, mirrors and
              building materials - trusted across the UAE from our Sharjah showroom.
            </p>
            <div className="space-y-2.5 text-[13px] text-white/60 font-[family-name:var(--font-sans)]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-[#C9A227] flex-shrink-0" />
                Union Mall, Sharjah, UAE
              </div>
              <a href="tel:+971509101799" className="flex items-center gap-2.5 hover:text-[#C9A227] transition-colors">
                <Phone className="h-3.5 w-3.5 text-[#C9A227] flex-shrink-0" />
                +971 50 910 1799
              </a>
              <div className="flex items-center gap-2.5">
                <Clock className="h-3.5 w-3.5 text-[#C9A227] flex-shrink-0" />
                Sat – Thu: 9AM – 10PM
              </div>
              <a href="mailto:info@royalelite.ae" className="flex items-center gap-2.5 hover:text-[#C9A227] transition-colors">
                <Mail className="h-3.5 w-3.5 text-[#C9A227] flex-shrink-0" />
                info@royalelite.ae
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase mb-5 pb-3 border-b border-white/10">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="flex items-center gap-2 text-[13px] text-white/55 hover:text-[#C9A227] transition-colors font-[family-name:var(--font-sans)]"
                  >
                    <ChevronRight className="h-3 w-3 text-[#C9A227]/50" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase mb-5 pb-3 border-b border-white/10">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="flex items-center gap-2 text-[13px] text-white/55 hover:text-[#C9A227] transition-colors font-[family-name:var(--font-sans)]"
                  >
                    <ChevronRight className="h-3 w-3 text-[#C9A227]/50" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coverage */}
          <div>
            <h3 className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase mb-5 pb-3 border-b border-white/10">
              Areas We Serve
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {coverage.map((city) => (
                <div key={city} className="flex items-center gap-1.5 text-[13px] text-white/55 font-[family-name:var(--font-sans)]">
                  <div className="h-1 w-1 rounded-full bg-[#C9A227] flex-shrink-0" />
                  {city}
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-sm">
              <div className="text-[11px] tracking-widest text-[#C9A227] font-[family-name:var(--font-sans)] uppercase mb-2">Showroom</div>
              <div className="font-[family-name:var(--font-serif)] text-white text-[15px] font-bold mb-1">Union Mall</div>
              <div className="text-[12px] text-white/50 font-[family-name:var(--font-sans)]">Sharjah, United Arab Emirates</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[12px] text-white/35 font-[family-name:var(--font-sans)]">
              © 2026 Royal Elite Building Materials. All rights reserved.
            </p>
            <p className="text-[12px] text-white/35 font-[family-name:var(--font-sans)] tracking-widest">
              QUALITY · EXCELLENCE · LUXURY
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}