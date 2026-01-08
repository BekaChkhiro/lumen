"use client";

import { motion } from "framer-motion";
import { PremiumHeader } from "@/components/premium/PremiumHeader";
import { PremiumFooter } from "@/components/premium/PremiumFooter";
import { Container } from "@/components/ui/Container";
import { BookingForm } from "@/components/booking/BookingForm";

export default function V2ReservationPage() {
  return (
    <div className="bg-[#FAF9F7]">
      <PremiumHeader />
      <main className="pt-32 pb-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            {/* Decorative Line */}
            <div className="w-12 h-px bg-[#B8956E] mx-auto mb-6" />

            <p className="text-xs tracking-[0.2em] uppercase text-[#B8956E] mb-4 font-[family-name:var(--font-inter)]">
              Réservation
            </p>
            <h1 className="text-[#171614]">Réserver une séance</h1>
            <p className="mt-4 text-lg text-[#6B6560] font-[family-name:var(--font-inter)] font-light max-w-xl mx-auto">
              Choisissez un créneau qui vous convient.
            </p>
          </motion.div>
          <BookingForm />
        </Container>
      </main>
      <PremiumFooter />
    </div>
  );
}
