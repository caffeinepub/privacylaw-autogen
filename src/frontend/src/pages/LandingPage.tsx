import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { Footer } from "@/components/landing/Footer";

type Page = "landing" | "generator" | "dashboard" | "inspector";

interface LandingPageProps {
  onGetStarted: () => void;
  onNavigate: (page: Page) => void;
}

export function LandingPage({ onGetStarted, onNavigate }: LandingPageProps) {
  return (
    <main>
      <HeroSection onGetStarted={onGetStarted} onNavigate={onNavigate} />
      <FeaturesSection />
      <PricingSection onGetStarted={onGetStarted} />
      <FAQSection />
      <Footer onNavigate={onNavigate} />
    </main>
  );
}
