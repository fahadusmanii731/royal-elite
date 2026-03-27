import type { Metadata } from "next";
import { Jost, Libre_Baskerville } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

// Elegant serif for headings - refined, luxury editorial feel
const serifFont = Libre_Baskerville({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

// Clean geometric sans for UI, body, labels
const sansFont = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Royal Elite Building Materials | Sharjah Union Mall, UAE",
  description:
    "Premium modular kitchens, custom cabinets, granite, porcelain, luxury mirrors and building materials. Located at Union Mall, Sharjah - serving all UAE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#FAFAF8] text-[#1C1C1C] antialiased font-[family-name:var(--font-sans)]">
        <RevealObserver />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}