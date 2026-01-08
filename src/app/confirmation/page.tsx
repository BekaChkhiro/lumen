"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { formatDateFr } from "@/lib/utils";
import type { BookingData } from "@/types/booking";

export default function ConfirmationPage() {
  const [bookingData, setBookingData] = useState<BookingData | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("bookingData");
    if (stored) {
      const data = JSON.parse(stored);
      setBookingData({
        ...data,
        date: new Date(data.date),
      });
    }
  }, []);

  if (!bookingData) {
    return (
      <>
        <Header />
        <main className="pt-32 pb-20 min-h-screen">
          <Container size="narrow" className="text-center">
            <h1 className="mb-4">Aucune réservation</h1>
            <p className="text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] font-light mb-8">
              Il semble que vous n&apos;ayez pas encore effectué de réservation.
            </p>
            <Link href="/reservation">
              <Button>Réserver une séance</Button>
            </Link>
          </Container>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-32 pb-20 min-h-screen">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
              className="w-20 h-20 mx-auto mb-8 rounded-full bg-[var(--muted)] flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[var(--foreground)]"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </motion.div>

            {/* Success Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h1 className="mb-4">
                Votre réservation est
                <br />
                <span className="italic">confirmée</span>
              </h1>

              <p className="text-lg text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] font-light mb-12">
                Merci, {bookingData.firstName}. Nous vous contacterons sous 24 heures pour confirmer votre rendez-vous.
              </p>
            </motion.div>

            {/* Booking Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="bg-[var(--muted)] p-8 md:p-10 mb-12"
            >
              <h3 className="text-lg mb-6">Récapitulatif</h3>

              <div className="space-y-4 text-left max-w-sm mx-auto">
                <div className="flex justify-between py-3 border-b border-[var(--border)]">
                  <span className="text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] text-sm">
                    Date
                  </span>
                  <span className="font-[family-name:var(--font-inter)] text-sm capitalize">
                    {formatDateFr(bookingData.date, "EEEE d MMMM yyyy")}
                  </span>
                </div>

                <div className="flex justify-between py-3 border-b border-[var(--border)]">
                  <span className="text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] text-sm">
                    Horaire
                  </span>
                  <span className="font-[family-name:var(--font-inter)] text-sm">
                    {bookingData.time}
                  </span>
                </div>

                <div className="flex justify-between py-3 border-b border-[var(--border)]">
                  <span className="text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] text-sm">
                    Nom
                  </span>
                  <span className="font-[family-name:var(--font-inter)] text-sm">
                    {bookingData.firstName} {bookingData.lastName}
                  </span>
                </div>

                <div className="flex justify-between py-3">
                  <span className="text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] text-sm">
                    Email
                  </span>
                  <span className="font-[family-name:var(--font-inter)] text-sm">
                    {bookingData.email}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Back to Home */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Link href="/">
                <Button variant="secondary">
                  Retour à l&apos;accueil
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
