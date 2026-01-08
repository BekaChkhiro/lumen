"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ChooseVariant() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl w-full"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-cormorant)] mb-4">
            Lumen
          </h1>
          <p className="text-[#737069] font-[family-name:var(--font-inter)] font-light">
            Choisissez votre direction de design préférée
          </p>
        </div>

        {/* Variants */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* V1 - Minimal */}
          <Link href="/v1" className="group">
            <motion.div
              whileHover={{ y: -4 }}
              className="border border-[#ECEAE6] p-8 md:p-10 bg-white transition-all duration-300 group-hover:border-[#1A1918]"
            >
              {/* Preview Colors */}
              <div className="flex gap-2 mb-8">
                <div className="w-8 h-8 rounded-full bg-[#FDFCFB] border border-[#ECEAE6]" />
                <div className="w-8 h-8 rounded-full bg-[#1A1918]" />
                <div className="w-8 h-8 rounded-full bg-[#737069]" />
                <div className="w-8 h-8 rounded-full bg-[#F7F6F4]" />
              </div>

              <p className="text-xs tracking-[0.15em] uppercase text-[#737069] mb-4 font-[family-name:var(--font-inter)]">
                Version 1
              </p>

              <h2 className="text-2xl font-[family-name:var(--font-cormorant)] mb-4">
                Minimal & Pure
              </h2>

              <p className="text-[#737069] font-[family-name:var(--font-inter)] font-light text-sm leading-relaxed mb-6">
                Design épuré et minimaliste. Tons neutres et chaleureux.
                Typographie élégante. Maximum de clarté.
              </p>

              <div className="flex items-center gap-2 text-sm font-[family-name:var(--font-inter)]">
                <span>Voir le design</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          </Link>

          {/* V2 - Premium */}
          <Link href="/v2" className="group">
            <motion.div
              whileHover={{ y: -4 }}
              className="border border-[#ECEAE6] p-8 md:p-10 bg-white transition-all duration-300 group-hover:border-[#B8956E]"
            >
              {/* Preview Colors */}
              <div className="flex gap-2 mb-8">
                <div className="w-8 h-8 rounded-full bg-[#FAF9F7] border border-[#E8E4DF]" />
                <div className="w-8 h-8 rounded-full bg-[#171614]" />
                <div className="w-8 h-8 rounded-full bg-[#B8956E]" />
                <div className="w-8 h-8 rounded-full bg-[#2C2A27]" />
              </div>

              <p className="text-xs tracking-[0.15em] uppercase text-[#B8956E] mb-4 font-[family-name:var(--font-inter)]">
                Version 2
              </p>

              <h2 className="text-2xl font-[family-name:var(--font-cormorant)] mb-4">
                Premium & Refined
              </h2>

              <p className="text-[#737069] font-[family-name:var(--font-inter)] font-light text-sm leading-relaxed mb-6">
                Design premium avec accents dorés. Contraste élégant
                entre sections claires et sombres. Plus de caractère.
              </p>

              <div className="flex items-center gap-2 text-sm font-[family-name:var(--font-inter)] text-[#B8956E]">
                <span>Voir le design</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Footer Note */}
        <p className="text-center mt-12 text-sm text-[#737069] font-[family-name:var(--font-inter)]">
          Les deux versions incluent : Homepage, Réservation, Confirmation
        </p>
      </motion.div>
    </div>
  );
}
