import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for hobbyists",
    features: ["10 minutes upload / month", "AI Virality Detection", "Standard export quality", "Watermarked videos"],
    cta: "Join now",
    popular: false,
  },
  {
    name: "Starter",
    price: "$9",
    description: "For rising creators",
    features: ["60 minutes upload / month", "AI Caption Hooks", "1080p HD export", "No watermarks"],
    cta: "Select Plan",
    popular: false,
  },
  {
    name: "Creator Pro",
    price: "$29",
    description: "Best for professionals",
    features: ["Unlimited uploads*", "Multi-track editor", "Priority AI Processing", "Commercial usage rights", "Direct social publishing"],
    cta: "Start 7-Day Trial",
    popular: true,
  },
  {
    name: "Team",
    price: "$99",
    description: "For agencies & studios",
    features: ["5 team member seats", "Shared asset library", "Brand presets", "Dedicated account manager", "Custom clip length"],
    cta: "Contact Sales",
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-32 relative overflow-hidden bg-background-base">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <Badge variant="info" className="mb-4 bg-primary/5 text-primary border-primary/10 tracking-widest uppercase">Pricing</Badge>
          <h2 className="font-manrope font-[900] text-4xl md:text-6xl text-white mb-6">
            Simple, Scalable Pricing
          </h2>
          <p className="max-w-xl mx-auto text-neutral-500 font-sans font-medium text-lg">
            Choose the plan that fits your content strategy. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {tiers.map((tier, index) => (
            <div 
              key={index} 
              className={cn(
                "relative flex flex-col p-8 rounded-[40px] transition-all duration-300 reveal",
                index === 0 ? "reveal-delay-1" : index === 1 ? "reveal-delay-2" : index === 2 ? "reveal-delay-3" : "reveal-delay-4",
                tier.popular 
                  ? "bg-[#161B2E] border-2 border-primary shadow-[0_0_40px_rgba(79,128,255,0.1)] scale-105 z-10" 
                  : "bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04]"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-[0.2em] shadow-glow">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-white font-bold text-lg mb-2">{tier.name}</h3>
                <p className="text-neutral-500 text-xs font-medium">{tier.description}</p>
              </div>

              <div className="flex items-baseline gap-1 mb-10">
                <span className="text-5xl font-extrabold text-white font-manrope">{tier.price}</span>
                <span className="text-neutral-500 font-bold text-sm">/mo</span>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {tier.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <Check className={cn("w-4 h-4 mt-0.5", tier.popular ? "text-primary" : "text-neutral-600")} />
                    <span className="text-sm text-neutral-400 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={tier.popular ? 'primary' : 'outline'} 
                className={cn(
                  "w-full h-14 rounded-2xl font-bold transition-all",
                  tier.popular ? "bg-gradient-primary border-transparent shadow-glow" : "border-neutral-800 hover:border-white/20 text-white"
                )}
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
