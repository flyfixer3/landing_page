"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { SITE } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/tracking";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const waUrl = buildWhatsAppUrl(SITE.phone, "Halo Sentra, saya mau konsultasi ganti kaca depan.");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
        <Link href="/" className={`text-sm font-medium ${isScrolled ? "text-foreground" : "text-white"}`}>
          Sentra Autoglass
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          <a
            href="#lokasi"
            className={`transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"
            }`}
          >
            Locations
          </a>
          <a
            href="#faq"
            className={`transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"
            }`}
          >
            FAQ
          </a>
        </nav>

        <a
          href={waUrl}
          className={`text-sm transition-colors ${
            isScrolled ? "text-foreground underline underline-offset-4" : "text-white underline underline-offset-4"
          }`}
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
