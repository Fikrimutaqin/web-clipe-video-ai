"use client";

import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingHero } from "@/components/landing/LandingHero";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { PricingSection } from "@/components/landing/PricingSection";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Home() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background-base selection:bg-primary/30">
      <LandingNavbar />

      <main>
        <div className="reveal">
          <LandingHero />
        </div>

        <div className="reveal">
          <FeatureGrid />
        </div>

        <div className="reveal">
          <PricingSection />
        </div>

        <section className="py-32 overflow-hidden reveal reveal-scale">
          <div className="container mx-auto px-6">
            <div className="relative rounded-[60px] overflow-hidden bg-[#161B2E] border border-white/5 p-12 md:p-24 text-center group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-brand-cyan/20 opacity-50" />
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 blur-[120px] rounded-full group-hover:bg-primary/30 transition-all duration-700" />
              <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-cyan/20 blur-[120px] rounded-full group-hover:bg-brand-cyan/30 transition-all duration-700" />

              <div className="relative z-10">
                <Badge variant="info" className="mb-8 bg-white/10 text-white border-white/20 px-6 py-1">JOIN THE REVOLUTION</Badge>
                <h2 className="max-w-3xl mx-auto font-manrope font-[900] text-4xl md:text-7xl text-white mb-8 tracking-tighter leading-tight">
                  Ready to go <br />
                  <span className="text-transparent bg-clip-text bg-gradient-ai">viral?</span>
                </h2>
                <p className="text-neutral-400 text-lg md:text-xl max-w-xl mx-auto mb-12 font-medium">
                  Join 10,000+ creators who are saving 10+ hours a week on video editing.
                  Your viral journey starts with a single click.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <Button size="lg" className="bg-white text-black border-transparent hover:bg-neutral-100 h-16 text-lg font-black px-12 rounded-2xl shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95 transition-all">
                    Start Clipping Now
                  </Button>
                </div>
                <p className="mt-8 text-neutral-600 text-sm font-bold uppercase tracking-widest">
                  No credit card required • Instant access
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
