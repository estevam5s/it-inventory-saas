import { Navbar } from '@/components/site/navbar';
import { Hero } from '@/components/site/hero';
import { TrustedBy } from '@/components/site/trusted-by';
import { Benefits } from '@/components/site/benefits';
import { Features } from '@/components/site/features';
import { DashboardDemo } from '@/components/site/dashboard-demo';
import { HowItWorks } from '@/components/site/how-it-works';
import { Metrics } from '@/components/site/metrics';
import { AdvancedFeatures } from '@/components/site/advanced-features';
import { Integrations } from '@/components/site/integrations';
import { PricingPreview } from '@/components/site/pricing-preview';
import { Testimonials } from '@/components/site/testimonials';
import { FAQ } from '@/components/site/faq';
import { FinalCTA } from '@/components/site/final-cta';
import { Footer } from '@/components/site/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Benefits />
      <Features />
      <DashboardDemo />
      <HowItWorks />
      <Metrics />
      <AdvancedFeatures />
      <Integrations />
      <PricingPreview />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
