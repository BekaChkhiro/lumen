"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

export function PremiumHero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24 bg-[#FAF9F7]">
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-3xl mx-auto"
        >
          {/* Decorative Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-px bg-[#B8956E] mx-auto mb-10"
          />

          {/* Main Headline */}
          <h1 className="mb-8 text-[#171614]">
            Clarté, Profondeur,
            <br />
            <span className="italic text-[#B8956E]">Confiance</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg text-[#6B6560] mb-12 leading-relaxed font-[family-name:var(--font-inter)] font-light max-w-xl mx-auto">
            Une approche personnalisée pour illuminer votre chemin.
            <br className="hidden md:block" />
            Découvrez une nouvelle perspective avec Lumen.
          </p>

          {/* CTA */}
          <Link
            href="/v2/reservation"
            className="inline-flex px-8 py-4 bg-[#B8956E] text-white text-sm tracking-wide hover:bg-[#8B7355] transition-colors font-[family-name:var(--font-inter)]"
          >
            Réserver une séance
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
