"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/90 backdrop-blur-sm"
    >
      <Container>
        <nav className="flex items-center justify-between py-6 border-b border-[var(--border)]">
          {/* Logo */}
          <Link href="/" className="text-xl font-[family-name:var(--font-cormorant)] tracking-wide">
            Lumen
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-10">
            <Link
              href="/#about"
              className="text-sm font-[family-name:var(--font-inter)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors duration-300"
            >
              À propos
            </Link>
            <Link
              href="/#services"
              className="text-sm font-[family-name:var(--font-inter)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors duration-300"
            >
              Services
            </Link>
            <Link href="/reservation">
              <Button variant="secondary" size="sm">
                Réserver
              </Button>
            </Link>
          </div>

          {/* Mobile */}
          <Link href="/reservation" className="md:hidden">
            <Button variant="secondary" size="sm">
              Réserver
            </Button>
          </Link>
        </nav>
      </Container>
    </motion.header>
  );
}
