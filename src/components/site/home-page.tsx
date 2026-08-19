"use client";

import { ContactSection } from "@/components/contact/contact-section";
import {
  CampaignSection,
  RestaurantSection,
  SoftwareSection,
  StatementSection,
  TrustSection,
} from "@/components/experience/immersive-sections";
import { SiteFooter } from "@/components/footer/site-footer";
import { HeroSection } from "@/components/hero/hero-section";
import { SiteIntro } from "@/components/motion/site-intro";
import { SiteHeader } from "@/components/navigation/site-header";
import { ProductsShowcase } from "@/components/products/products-showcase";
import {
  SolutionFinderSection,
  SolutionsShowcase,
} from "@/components/solutions/solutions-showcase";

export function HomePage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <SiteIntro />
      <SiteHeader />
      <main>
        <HeroSection />
        <StatementSection />
        <ProductsShowcase />
        <SolutionsShowcase />
        <RestaurantSection />
        <SolutionFinderSection />
        <SoftwareSection />
        <CampaignSection />
        <TrustSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
