"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

export function PremiumCTA() {
  return (
    <section className="py-32 md:py-40 bg-[#F3F1EE]">
      <Container size="narrow">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Decorative Line */}
          <div className="w-12 h-px bg-[#B8956E] mx-auto mb-8" />

          {/* Main Text */}
          <h2 className="mb-6 text-[#171614]">
            Prêt à <span className="italic text-[#B8956E]">avancer</span> ?
          </h2>

          <p className="text-lg text-[#6B6560] mb-10 font-[family-name:var(--font-inter)] font-light max-w-lg mx-auto">
            Réservez votre première séance et découvrez comment Lumen peut
            vous accompagner dans votre parcours.
          </p>

          {/* CTA Button */}
          <Link
            href="/v2/reservation"
            className="inline-flex px-8 py-4 bg-[#B8956E] text-white text-sm tracking-wide hover:bg-[#8B7355] transition-colors font-[family-name:var(--font-inter)]"
          >
            Réserver une séance
          </Link>

          {/* Trust Note */}
          <p className="mt-8 text-sm text-[#6B6560] font-[family-name:var(--font-inter)]">
            Première consultation gratuite · Sans engagement
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
