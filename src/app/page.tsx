import { Navbar } from "~/components/navbar";
import { HeroSection } from "~/components/hero-section";
import { StatsSection } from "~/components/stats-section";
import { FeaturesSection } from "~/components/features-section";
import { HowItWorksSection } from "~/components/how-it-works-section";
import { TestimonialsSection } from "~/components/testimonials-section";
import { PricingSection } from "~/components/pricing-section";
import { CTASection } from "~/components/cta-section";
import { Footer } from "~/components/footer";
import { AnimatedBackground } from "~/components/animated-background";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground min-h-screen overflow-x-hidden">
      <AnimatedBackground />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  );
}
