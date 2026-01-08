import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-[var(--border)]">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <Link href="/" className="text-lg font-[family-name:var(--font-cormorant)]">
            Lumen
          </Link>

          {/* Tagline */}
          <p className="text-sm text-[var(--muted-foreground)] font-[family-name:var(--font-inter)]">
            Clarté · Profondeur · Confiance
          </p>

          {/* Copyright */}
          <p className="text-sm text-[var(--muted-foreground)] font-[family-name:var(--font-inter)]">
            © {currentYear} Lumen
          </p>
        </div>
      </Container>
    </footer>
  );
}
