"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24">
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-2xl mx-auto"
        >
          {/* Main Headline */}
          <h1 className="mb-8">
            Clarté, Profondeur,
            <br />
            <span className="italic">Confiance</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg text-[var(--muted-foreground)] mb-12 leading-relaxed font-[family-name:var(--font-inter)] font-light">
            Une approche personnalisée pour illuminer votre chemin.
            <br className="hidden md:block" />
            Découvrez une nouvelle perspective avec Lumen.
          </p>

          {/* CTA */}
          <Link href="/reservation">
            <Button size="lg">
              Réserver une séance
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
