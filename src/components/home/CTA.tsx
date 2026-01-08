"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export function CTA() {
  return (
    <section className="py-32 md:py-40">
      <Container size="narrow">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Main Text */}
          <h2 className="mb-6">
            Prêt à avancer ?
          </h2>

          <p className="text-lg text-[var(--muted-foreground)] mb-10 font-[family-name:var(--font-inter)] font-light max-w-lg mx-auto">
            Réservez votre première séance et découvrez comment Lumen peut
            vous accompagner dans votre parcours.
          </p>

          {/* CTA Button */}
          <Link href="/reservation">
            <Button size="lg">
              Réserver une séance
            </Button>
          </Link>

          {/* Trust Note */}
          <p className="mt-8 text-sm text-[var(--muted-foreground)] font-[family-name:var(--font-inter)]">
            Première consultation gratuite · Sans engagement
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
