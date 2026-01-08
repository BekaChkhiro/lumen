"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { BookingForm } from "@/components/booking/BookingForm";

export default function V1ReservationPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-4 font-[family-name:var(--font-inter)]">
              Réservation
            </p>
            <h1>Réserver une séance</h1>
            <p className="mt-4 text-lg text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] font-light max-w-xl mx-auto">
              Choisissez un créneau qui vous convient.
            </p>
          </motion.div>
          <BookingForm />
        </Container>
      </main>
      <Footer />
    </>
  );
}
