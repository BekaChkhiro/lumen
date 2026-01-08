import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function PremiumFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-[#171614] border-t border-[#2C2A27]">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <Link href="/v2" className="flex items-center gap-2">
            <div className="w-6 h-6 border border-[#B8956E] flex items-center justify-center">
              <span className="text-xs font-[family-name:var(--font-cormorant)] text-[#B8956E]">L</span>
            </div>
            <span className="text-lg font-[family-name:var(--font-cormorant)] text-[#FAF9F7]">
              Lumen
            </span>
          </Link>

          {/* Tagline */}
          <p className="text-sm text-[#6B6560] font-[family-name:var(--font-inter)]">
            Clarté · Profondeur · Confiance
          </p>

          {/* Copyright */}
          <p className="text-sm text-[#6B6560] font-[family-name:var(--font-inter)]">
            © {currentYear} Lumen
          </p>
        </div>
      </Container>
    </footer>
  );
}
