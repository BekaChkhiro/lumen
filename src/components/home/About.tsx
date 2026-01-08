"use client";

import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-32 md:py-40">
      <Container size="narrow">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Section Label */}
          <p className="text-sm tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-8 font-[family-name:var(--font-inter)]">
            À propos
          </p>

          {/* Main Text */}
          <h2 className="mb-10">
            Une approche fondée sur
            <br />
            <span className="italic">l&apos;écoute et la clarté</span>
          </h2>

          <div className="space-y-6 text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] font-light leading-relaxed max-w-xl mx-auto">
            <p>
              Lumen est né d&apos;une conviction simple : chaque personne porte en elle
              les ressources nécessaires pour avancer. Notre rôle est de créer
              l&apos;espace propice à leur émergence.
            </p>
            <p>
              Dans un monde de complexité, nous proposons une approche épurée,
              centrée sur l&apos;essentiel. Pas de méthodes compliquées, pas de
              promesses excessives — simplement un accompagnement authentique
              et bienveillant.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
