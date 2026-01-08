"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

export function PremiumHeader() {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#FAF9F7]/90 backdrop-blur-sm border-b border-[#E8E4DF]"
    >
      <Container>
        <nav className="flex items-center justify-between py-5">
          {/* Logo */}
          <Link href="/v2" className="flex items-center gap-3 group">
            <div className="w-8 h-8 border border-[#171614] flex items-center justify-center group-hover:border-[#B8956E] transition-colors">
              <span className="text-sm font-[family-name:var(--font-cormorant)] group-hover:text-[#B8956E] transition-colors">L</span>
            </div>
            <span className="text-xl font-[family-name:var(--font-cormorant)] tracking-wide">
              Lumen
            </span>
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-10">
            <Link
              href="/v2#about"
              className="text-sm font-[family-name:var(--font-inter)] text-[#6B6560] hover:text-[#B8956E] transition-colors"
            >
              À propos
            </Link>
            <Link
              href="/v2#services"
              className="text-sm font-[family-name:var(--font-inter)] text-[#6B6560] hover:text-[#B8956E] transition-colors"
            >
              Services
            </Link>
            <Link
              href="/v2/reservation"
              className="px-5 py-2.5 text-sm border border-[#171614] hover:border-[#B8956E] hover:text-[#B8956E] transition-colors font-[family-name:var(--font-inter)]"
            >
              Réserver
            </Link>
          </div>

          {/* Mobile */}
          <Link
            href="/v2/reservation"
            className="md:hidden px-5 py-2.5 text-sm border border-[#171614] font-[family-name:var(--font-inter)]"
          >
            Réserver
          </Link>
        </nav>
      </Container>
    </motion.header>
  );
}
