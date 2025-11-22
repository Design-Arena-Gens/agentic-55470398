import { FAQSection } from "@/components/sections/faq";
import { FeaturesSection } from "@/components/sections/features";
import { HeroSection } from "@/components/sections/hero";
import { PreviewSection } from "@/components/sections/preview";
import { PricingSection } from "@/components/sections/pricing";
import { PurchaseSection } from "@/components/sections/purchase";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { WorkflowSection } from "@/components/sections/workflow";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <SiteHeader />
      <main>
        <HeroSection />
        <div id="workflow">
          <WorkflowSection />
        </div>
        <FeaturesSection />
        <PreviewSection />
        <TestimonialsSection />
        <PricingSection />
        <PurchaseSection />
        <div id="faq">
          <FAQSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
