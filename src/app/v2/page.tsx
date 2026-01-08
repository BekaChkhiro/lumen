import { PremiumHeader } from "@/components/premium/PremiumHeader";
import { PremiumFooter } from "@/components/premium/PremiumFooter";
import { PremiumHero } from "@/components/premium/PremiumHero";
import { PremiumAbout } from "@/components/premium/PremiumAbout";
import { PremiumServices } from "@/components/premium/PremiumServices";
import { PremiumCTA } from "@/components/premium/PremiumCTA";

export default function V2Home() {
  return (
    <>
      <PremiumHeader />
      <main>
        <PremiumHero />
        <PremiumAbout />
        <PremiumServices />
        <PremiumCTA />
      </main>
      <PremiumFooter />
    </>
  );
}
