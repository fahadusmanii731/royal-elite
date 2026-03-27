import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  ChevronRight,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Star,
  Truck,
  Users,
} from "lucide-react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const services = [
  {
    title: "Modular Kitchens",
    subtitle: "Custom layout & finishes",
    desc: "Thoughtfully designed modular kitchens with premium hardware, smart storage, and elegant finishes tailored for Sharjah villas and UAE apartments.",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=82",
  },
  {
    title: "Custom Cabinets",
    subtitle: "Made-to-measure craftsmanship",
    desc: "Floor-to-ceiling custom cabinet solutions for living spaces, bedrooms, offices, and retail interiors across the UAE.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=82",
  },
  {
    title: "Premium Granite",
    subtitle: "Natural stone surfaces",
    desc: "A curated selection of granite slabs for countertops, kitchen islands, vanity tops, and feature surfaces with lasting beauty.",
    img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=700&q=82",
  },
  {
    title: "Porcelain Surfaces",
    subtitle: "Walls, floors & features",
    desc: "Large-format and designer porcelain tiles that bring structure and sophistication to any interior or exterior space.",
    img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=700&q=82",
  },
  {
    title: "Luxury Mirrors",
    subtitle: "Custom sizes & frames",
    desc: "Bespoke mirrors crafted to add light, proportion, and a sense of luxury to bathrooms, hallways, and living rooms.",
    img: "https://images.unsplash.com/photo-1771888703720-6a55f70dcbed?q=80&w=869",
  },
  {
    title: "Building Materials",
    subtitle: "Reliable contractor supply",
    desc: "Comprehensive supply of quality building materials for residential and commercial projects - delivered reliably across the UAE.",
    img: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=700&q=82",
  },
];

const stats = [
  { value: "15+", label: "Years of expertise" },
  { value: "500+", label: "Projects completed" },
  { value: "7", label: "Emirates served" },
  { value: "100%", label: "Quality guaranteed" },
];

const process = [
  {
    n: "01",
    title: "Consultation",
    desc: "Share your vision, space, and budget. We listen carefully and guide you toward the right solutions.",
  },
  {
    n: "02",
    title: "Design & Measure",
    desc: "Our team visits your site, takes precise measurements, and develops a detailed design plan.",
  },
  {
    n: "03",
    title: "Material Selection",
    desc: "Browse our showroom at Union Mall, Sharjah and choose from premium finishes and textures.",
  },
  {
    n: "04",
    title: "Delivery & Install",
    desc: "Professional installation with clean execution - leaving your space polished and complete.",
  },
];

const testimonials = [
  {
    name: "Ahmed Al Hassan",
    role: "Villa Owner, Sharjah",
    text: "From the first consultation to the final installation, Royal Elite Building Materials delivered beyond expectations. Our kitchen feels like it belongs in an architectural magazine.",
    rating: 5,
  },
  {
    name: "Fatima Mohammed",
    role: "Interior Designer, Dubai",
    text: "I recommend Royal Elite to all my clients. Their granite selection is unmatched in the UAE and the craftsmanship is truly high-end.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Property Developer, Abu Dhabi",
    text: "Reliable, professional, and the quality speaks for itself. We've partnered with them on three projects and each result has been exceptional.",
    rating: 5,
  },
];

const coverage = ["Sharjah", "Dubai", "Abu Dhabi", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "Al Ain"];

/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */
export default function Homepage() {
  return (
    <main className="bg-[#FAFAF8] overflow-x-hidden">

      {/* ══════════════════════════════════════
          HERO - light, editorial, brand navy
      ══════════════════════════════════════ */}
      <section id="home" className="relative min-h-[92vh] flex items-center bg-[#F4F1EB]">
        {/* Subtle background texture */}
        <div className="absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231B3A6B' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        />

        {/* Gold accent line left */}
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-transparent via-[#C9A227] to-transparent opacity-60" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT: Text */}
          <div className="hero-text-enter">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-6">
              <div className="h-px w-8 bg-[#C9A227]" />
              <span className="text-[11px] tracking-[0.35em] font-semibold text-[#C9A227] font-[family-name:var(--font-sans)] uppercase">
                Premium Building Solutions · Sharjah UAE
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-serif)] text-[42px] sm:text-[52px] lg:text-[56px] leading-[1.12] text-[#1B3A6B] mb-6 font-bold">
              Where Quality<br />
              <span className="italic text-[#C9A227]">Meets Elegance</span>
              <br />in Every Detail
            </h1>

            <p className="text-[15px] leading-[1.8] text-[#555] font-[family-name:var(--font-sans)] font-light max-w-md mb-8">
              Royal Elite Building Materials brings premium modular kitchens, custom cabinets,
              granite, porcelain, mirrors, and luxury building supplies to homes and projects
              across the UAE - from our showroom at Union Mall, Sharjah.
            </p>

            {/* Trust micro-list */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
              {["15+ Years Experience", "UAE-Wide Delivery", "Free Consultation"].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-[13px] text-[#444] font-[family-name:var(--font-sans)]">
                  <CheckCircle className="h-4 w-4 text-[#C9A227] flex-shrink-0" />
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#1B3A6B] text-white text-[13px] font-semibold px-7 py-3.5 rounded-sm hover:bg-[#C9A227] transition-all duration-300 font-[family-name:var(--font-sans)] tracking-wide shadow-[0_4px_20px_rgba(27,58,107,0.25)] hover:shadow-[0_4px_20px_rgba(201,162,39,0.35)]"
              >
                Get Free Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/971509101799"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#1B3A6B] text-[#1B3A6B] text-[13px] font-semibold px-7 py-3.5 rounded-sm hover:border-[#C9A227] hover:text-[#C9A227] transition-all duration-300 font-[family-name:var(--font-sans)] tracking-wide"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </div>

          {/* RIGHT: Image collage */}
          <div className="relative hero-img-enter hidden lg:block">
            {/* Main image */}
            <div className="relative rounded-sm overflow-hidden shadow-[0_30px_80px_rgba(27,58,107,0.18)]" style={{ height: "480px" }}>
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=85"
                alt="Luxury kitchen"
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A6B]/30 to-transparent" />
            </div>

            {/* Floating badge bottom-left */}
            <div className="absolute -bottom-5 -left-6 bg-white rounded-sm shadow-xl p-4 border border-[#E8E4DC] min-w-[160px]">
              <div className="text-[11px] text-[#C9A227] font-semibold tracking-widest mb-1 font-[family-name:var(--font-sans)] uppercase">Showroom</div>
              <div className="text-[13px] font-bold text-[#1B3A6B] font-[family-name:var(--font-sans)]">Union Mall, Sharjah</div>
              <div className="flex items-center gap-1 mt-1">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-3 w-3 fill-[#C9A227] text-[#C9A227]" />)}
              </div>
            </div>

            {/* Floating badge top-right */}
            <div className="absolute -top-4 -right-4 bg-[#1B3A6B] rounded-sm shadow-xl p-4 text-white">
              <div className="font-[family-name:var(--font-serif)] text-3xl font-bold text-[#C9A227]">15+</div>
              <div className="text-[11px] tracking-widest opacity-80 font-[family-name:var(--font-sans)] mt-0.5">Years of<br />Excellence</div>
            </div>

            {/* Decorative gold frame corner */}
            <div className="absolute -bottom-3 -right-3 w-20 h-20 border-r-2 border-b-2 border-[#C9A227] opacity-50 rounded-br-sm" />
          </div>
        </div>

        {/* Bottom divider line */}
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/40 to-transparent" />
      </section>

      {/* ══════════════════════════════════════
          STATS BAR
      ══════════════════════════════════════ */}
      <section className="bg-[#1B3A6B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {stats.map(({ value, label }) => (
              <div key={label} className="py-8 px-6 text-center text-white">
                <div className="font-[family-name:var(--font-serif)] text-[36px] font-bold text-[#C9A227] leading-none mb-1">
                  {value}
                </div>
                <div className="text-[12px] tracking-[0.2em] text-white/60 font-[family-name:var(--font-sans)] uppercase">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          ABOUT
      ══════════════════════════════════════ */}
      <section id="about" className="py-24 lg:py-32 reveal-left stagger-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">

          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-sm overflow-hidden shadow-md h-56">
                  <img src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=500&q=82" alt="Granite" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="rounded-sm overflow-hidden shadow-md h-36">
                  <img src="https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=500&q=82" alt="Tiles" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
              <div className="space-y-4 mt-10">
                <div className="rounded-sm overflow-hidden shadow-md h-36">
                  <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=82" alt="Cabinets" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="rounded-sm overflow-hidden shadow-md h-56">
                  <img src="https://images.unsplash.com/photo-1771888703720-6a55f70dcbed?q=80&w=869" alt="Mirror" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            </div>

            {/* Gold border accent */}
            <div className="absolute -bottom-4 -left-4 w-28 h-28 border-l-2 border-b-2 border-[#C9A227] opacity-60 pointer-events-none" />
          </div>

          {/* Text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C9A227]" />
              <span className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase">About Us</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[36px] lg:text-[42px] leading-[1.2] text-[#1B3A6B] font-bold mb-5">
              Sharjah's Trusted Name in Premium Building Materials
            </h2>

            <p className="text-[15px] leading-[1.85] text-[#555] font-[family-name:var(--font-sans)] font-light mb-5">
              Located at Union Mall, Sharjah, Royal Elite Building Materials has been serving
              homeowners, interior designers, and contractors across the UAE for over 15 years.
              We combine premium product sourcing with professional service and UAE-wide delivery.
            </p>
            <p className="text-[15px] leading-[1.85] text-[#555] font-[family-name:var(--font-sans)] font-light mb-8">
              Whether you're upgrading a kitchen, fitting out a villa, or supplying materials
              for a commercial project - we bring the quality and expertise your project deserves.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                "Premium material sourcing",
                "Professional installation",
                "UAE-wide delivery",
                "Free design consultation",
                "Custom sizes & finishes",
                "Trusted by 500+ clients",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <div className="mt-0.5 h-4 w-4 rounded-full border-2 border-[#C9A227] flex items-center justify-center flex-shrink-0">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#C9A227]" />
                  </div>
                  <span className="text-[13px] text-[#444] font-[family-name:var(--font-sans)]">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#1B3A6B] text-white text-[13px] font-semibold px-6 py-3 rounded-sm hover:bg-[#C9A227] transition-colors font-[family-name:var(--font-sans)] tracking-wide"
            >
              Talk to Our Team <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SERVICES
      ══════════════════════════════════════ */}
      <section id="services" className="py-24 lg:py-32 bg-[#F4F1EB] reveal stagger-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C9A227]" />
              <span className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase">Our Services</span>
              <div className="h-px w-8 bg-[#C9A227]" />
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-[36px] lg:text-[44px] leading-[1.2] text-[#1B3A6B] font-bold mb-4">
              Complete Interior & Building Solutions
            </h2>
            <p className="max-w-xl mx-auto text-[15px] text-[#666] font-[family-name:var(--font-sans)] font-light leading-relaxed">
              From concept to completion - every product we offer is curated for quality,
              delivered with expertise, and installed with care.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div
                key={svc.title}
                className="group bg-white rounded-sm overflow-hidden shadow-[0_2px_16px_rgba(27,58,107,0.07)] hover:shadow-[0_8px_40px_rgba(27,58,107,0.14)] transition-all duration-400 border border-[#EAE7E0]"
              >
                {/* Image */}
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={svc.img}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A6B]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="absolute bottom-3 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <span className="text-[11px] text-white/90 tracking-widest font-[family-name:var(--font-sans)]">ROYAL ELITE</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="text-[10px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase mb-2">
                    {svc.subtitle}
                  </div>
                  <h3 className="font-[family-name:var(--font-serif)] text-[22px] text-[#1B3A6B] font-bold mb-3 leading-tight">
                    {svc.title}
                  </h3>
                  <p className="text-[13px] text-[#666] leading-[1.75] font-[family-name:var(--font-sans)] font-light mb-4">
                    {svc.desc}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1B3A6B] hover:text-[#C9A227] transition-colors font-[family-name:var(--font-sans)] tracking-wide"
                  >
                    Enquire Now <ChevronRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WHY CHOOSE US - Split feature strip
      ══════════════════════════════════════ */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-right stagger-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Feature image with overlays */}
            <div className="relative">
              <div className="rounded-sm overflow-hidden shadow-[0_20px_60px_rgba(27,58,107,0.15)]" style={{ height: 520 }}>
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=82"
                  alt="Premium kitchen"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Quote card */}
              <div className="absolute bottom-6 right-6 left-6 bg-white/95 backdrop-blur-sm border border-[#E8E4DC] p-5 rounded-sm shadow-xl">
                <p className="font-[family-name:var(--font-serif)] italic text-[15px] text-[#1B3A6B] leading-relaxed mb-3">
                  "Every finish we supply is selected to make your space feel genuinely premium."
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-[#1B3A6B] flex items-center justify-center">
                    <span className="text-[#C9A227] font-[family-name:var(--font-serif)] text-sm font-bold">R</span>
                  </div>
                  <div>
                    <div className="text-[12px] font-bold text-[#1B3A6B] font-[family-name:var(--font-sans)]">Royal Elite Team</div>
                    <div className="text-[11px] text-[#999] font-[family-name:var(--font-sans)]">Union Mall, Sharjah</div>
                  </div>
                </div>
              </div>

              {/* Gold frame */}
              <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-[#C9A227] opacity-60" />
            </div>

            {/* Features list */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#C9A227]" />
                <span className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase">Why Choose Us</span>
              </div>

              <h2 className="font-[family-name:var(--font-serif)] text-[36px] lg:text-[42px] leading-[1.2] text-[#1B3A6B] font-bold mb-8">
                The Royal Elite Difference
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: Shield,
                    title: "Premium Quality Guarantee",
                    desc: "Every product is carefully sourced and inspected to meet our high standards before reaching your project.",
                  },
                  {
                    icon: Users,
                    title: "Expert Design Guidance",
                    desc: "Our team combines aesthetic sensibility with technical knowledge to help you make confident choices.",
                  },
                  {
                    icon: Truck,
                    title: "Reliable UAE-Wide Delivery",
                    desc: "From Sharjah to Abu Dhabi, Ras Al Khaimah to Al Ain - we deliver and install across all Emirates.",
                  },
                  {
                    icon: Clock,
                    title: "On-Time Completion",
                    desc: "We respect your timeline. Our projects are planned and executed to meet agreed delivery schedules.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-5 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-[#F4F1EB] border border-[#E4DFDA] flex items-center justify-center group-hover:bg-[#1B3A6B] transition-colors duration-300">
                      <Icon className="h-5 w-5 text-[#C9A227]" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-sans)] font-semibold text-[15px] text-[#1B3A6B] mb-1">
                        {title}
                      </h3>
                      <p className="text-[13px] text-[#666] leading-[1.75] font-[family-name:var(--font-sans)] font-light">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROCESS
      ══════════════════════════════════════ */}
      <section id="process" className="py-24 lg:py-32 bg-[#1B3A6B] relative overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C9A227' fill-opacity='1'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E\")" }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-left stagger-5">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C9A227]" />
              <span className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase">How It Works</span>
              <div className="h-px w-8 bg-[#C9A227]" />
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-[36px] lg:text-[44px] leading-[1.2] text-white font-bold">
              From First Call to Perfect Finish
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, i) => (
              <div key={step.n} className="relative">
                {/* Connector line */}
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(100%_-_12px)] w-6 h-px bg-[#C9A227]/30 z-10" />
                )}
                <div className="bg-white/5 border border-white/10 rounded-sm p-6 hover:bg-white/10 transition-colors duration-300">
                  <div className="font-[family-name:var(--font-serif)] text-[48px] font-bold text-white/20 leading-none mb-4 select-none">
                    {step.n}
                  </div>
                  <div className="w-8 h-0.5 bg-[#C9A227] mb-4" />
                  <h3 className="font-[family-name:var(--font-sans)] font-semibold text-[16px] text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[13px] text-white/55 leading-[1.75] font-[family-name:var(--font-sans)] font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://wa.me/971509101799"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C9A227] text-white text-[13px] font-semibold px-8 py-3.5 rounded-sm hover:bg-[#b8911e] transition-colors font-[family-name:var(--font-sans)] tracking-wide shadow-[0_4px_20px_rgba(201,162,39,0.4)]"
            >
              <MessageCircle className="h-4 w-4" /> Start Your Project Today
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PORTFOLIO
      ══════════════════════════════════════ */}
      <section id="portfolio" className="py-24 lg:py-32 bg-[#FAFAF8] reveal stagger-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-px w-8 bg-[#C9A227]" />
                <span className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase">Portfolio</span>
              </div>
              <h2 className="font-[family-name:var(--font-serif)] text-[36px] lg:text-[44px] leading-[1.2] text-[#1B3A6B] font-bold">
                Crafted for the Finest Interiors
              </h2>
            </div>
            <a href="#contact" className="flex-shrink-0 inline-flex items-center gap-2 border border-[#1B3A6B] text-[#1B3A6B] text-[12px] font-semibold px-5 py-2.5 rounded-sm hover:bg-[#1B3A6B] hover:text-white transition-colors font-[family-name:var(--font-sans)] tracking-wide">
              Start Your Project <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Masonry-style grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: "Sharjah Villa", title: "Modular Kitchen", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=82", tall: true },
              { label: "Cabinet Project", title: "Custom Cabinets", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=82", tall: false },
              { label: "Granite Work", title: "Countertop Finish", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=700&q=82", tall: false },
              { label: "Mirror Design", title: "Luxury Mirror", img: "https://images.unsplash.com/photo-1771888703720-6a55f70dcbed?q=80&w=869", tall: false },
              { label: "Porcelain", title: "Feature Wall", img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=700&q=82", tall: false },
              { label: "Commercial", title: "Building Supply", img: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=700&q=82", tall: true },
            ].map((item) => (
              <div
                key={item.title}
                className={`group relative overflow-hidden rounded-sm ${item.tall ? "row-span-2" : ""}`}
                style={{ minHeight: item.tall ? "420px" : "200px" }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A6B]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  <div className="text-[10px] tracking-widest text-[#C9A227] font-[family-name:var(--font-sans)] uppercase mb-1">{item.label}</div>
                  <div className="font-[family-name:var(--font-serif)] text-white text-[18px] font-bold">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-[#F4F1EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-right stagger-7">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C9A227]" />
              <span className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase">Client Reviews</span>
              <div className="h-px w-8 bg-[#C9A227]" />
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-[36px] lg:text-[44px] leading-[1.2] text-[#1B3A6B] font-bold">
              Trusted by Clients Across the UAE
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-sm p-7 border border-[#E8E4DC] shadow-[0_2px_16px_rgba(27,58,107,0.06)] hover:shadow-[0_8px_32px_rgba(27,58,107,0.10)] transition-shadow">
                {/* Gold quote mark */}
                <div className="font-[family-name:var(--font-serif)] text-[60px] text-[#C9A227] leading-none mb-2 opacity-30 select-none">"</div>
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#C9A227] text-[#C9A227]" />
                  ))}
                </div>
                <p className="font-[family-name:var(--font-serif)] italic text-[15px] text-[#3C3C3C] leading-[1.8] mb-6">
                  {t.text}
                </p>
                <div className="border-t border-[#F0EDE6] pt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1B3A6B] flex items-center justify-center flex-shrink-0">
                    <span className="font-[family-name:var(--font-serif)] text-[#C9A227] font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <div>
                    <div className="font-[family-name:var(--font-sans)] font-semibold text-[14px] text-[#1B3A6B]">{t.name}</div>
                    <div className="font-[family-name:var(--font-sans)] text-[12px] text-[#999]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          COVERAGE + CONTACT
      ══════════════════════════════════════ */}
      <section id="contact" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 reveal-left stagger-8">

          {/* Coverage */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C9A227]" />
              <span className="text-[11px] tracking-[0.3em] text-[#C9A227] font-semibold font-[family-name:var(--font-sans)] uppercase">Coverage</span>
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-[34px] lg:text-[40px] leading-[1.2] text-[#1B3A6B] font-bold mb-5">
              Delivering Across All Seven Emirates
            </h2>
            <p className="text-[15px] text-[#666] leading-relaxed font-[family-name:var(--font-sans)] font-light mb-8">
              Visit our showroom at Union Mall, Sharjah or contact us - we serve the entire UAE
              with the same level of professionalism and care.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-10">
              {coverage.map((city) => (
                <div key={city} className="flex items-center gap-2.5 py-2.5 border-b border-[#E8E4DC]">
                  <MapPin className="h-4 w-4 text-[#C9A227] flex-shrink-0" />
                  <span className="text-[14px] text-[#444] font-[family-name:var(--font-sans)]">{city}</span>
                </div>
              ))}
            </div>

            {/* Location image */}
            <div className="rounded-sm overflow-hidden h-44 relative shadow-md">
              <img
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700&q=80"
                alt="Sharjah UAE"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1B3A6B]/70 to-transparent flex items-center px-6">
                <div>
                  <div className="text-[11px] tracking-widest text-[#C9A227] font-[family-name:var(--font-sans)] uppercase mb-1">Showroom</div>
                  <div className="font-[family-name:var(--font-serif)] text-white text-[22px] font-bold">Union Mall, Sharjah</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact card */}
          <div>
            <div className="bg-[#1B3A6B] rounded-sm p-8 lg:p-10 text-white shadow-[0_20px_60px_rgba(27,58,107,0.25)]">
              <div className="h-px w-10 bg-[#C9A227] mb-6" />
              <h3 className="font-[family-name:var(--font-serif)] text-[30px] leading-[1.2] font-bold mb-2">
                Get in Touch
              </h3>
              <p className="text-white/60 text-[14px] font-[family-name:var(--font-sans)] mb-8 leading-relaxed">
                Ready to start your project? Reach out for a free consultation and quote.
                Our team responds quickly.
              </p>

              {/* Contact details */}
              <div className="space-y-4 mb-8">
                {[
                  { icon: Phone, label: "Phone / WhatsApp", value: "+971 50 910 1799", href: "tel:+971509101799" },
                  { icon: MapPin, label: "Showroom Address", value: "Union Mall, Sharjah, UAE", href: undefined },
                  { icon: Clock, label: "Working Hours", value: "Saturday – Thursday: 9AM – 10PM", href: undefined },
                  { icon: Globe, label: "Service Area", value: "All UAE Emirates", href: undefined },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-sm px-5 py-4 hover:bg-white/8 transition-colors">
                    <Icon className="h-4 w-4 text-[#C9A227] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] text-white/40 tracking-widest font-[family-name:var(--font-sans)] uppercase mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} className="text-[14px] font-medium text-white hover:text-[#C9A227] transition-colors font-[family-name:var(--font-sans)]">{value}</a>
                      ) : (
                        <div className="text-[14px] font-medium text-white font-[family-name:var(--font-sans)]">{value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://wa.me/971509101799"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#C9A227] text-white text-[13px] font-semibold py-3.5 rounded-sm hover:bg-[#b8911e] transition-colors font-[family-name:var(--font-sans)] tracking-wide"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href="tel:+971509101799"
                  className="flex items-center justify-center gap-2 border border-white/20 text-white text-[13px] font-semibold py-3.5 rounded-sm hover:bg-white/10 transition-colors font-[family-name:var(--font-sans)] tracking-wide"
                >
                  <Phone className="h-4 w-4" /> Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}