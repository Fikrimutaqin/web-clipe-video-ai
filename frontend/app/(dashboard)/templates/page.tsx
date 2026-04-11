"use client";

import { 
  FeaturedTemplate, 
  TemplateCard, 
  RetroTemplateCard, 
  AIGeneratorCTA 
} from "@/components/templates/TemplateComponents";
import { Button } from "@/components/ui/Button";
import { 
  Monitor, 
  Search, 
  Smartphone, 
  Layout, 
  Layers, 
  Zap, 
  Bookmark,
  Heart
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const templateLibrary = [
  { id: 1, title: "Neon Minimalist", subtitle: "Perfect for tech reviews", icon: Heart, color: "text-purple-500 shadow-[0_0_20px_purple]" },
  { id: 2, title: "Editorial Clean", subtitle: "Lifestyle and fashion", icon: Layers, color: "text-brand-cyan shadow-[0_0_20px_#22D3EE]" },
  { id: 3, title: "Fast Cuts Pro", subtitle: "High energy gaming", icon: Zap, color: "text-amber-500 shadow-[0_0_20px_orange]" },
];

export default function TemplatesPage() {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <div className="flex flex-col min-h-full bg-dashboard relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.02] pointer-events-none" />
      
      <main className="flex-1 px-10 py-12 space-y-12 relative z-10">
        
        {/* Header Section */}
        <div className="flex items-center justify-between">
           <div>
              <h1 className="text-4xl font-manrope font-[900] text-white tracking-tight">Visual Templates</h1>
              <p className="text-neutral-500 font-medium text-sm mt-1">Browse our curated library of cinematic presets and layout structures.</p>
           </div>
           <Button variant="outline" className="h-12 px-6 rounded-2xl border-white/5 bg-white/5 text-neutral-400 gap-2 font-black text-[10px] uppercase tracking-widest hover:text-white transition-all">
              <Bookmark size={16} />
              Save Custom Template
           </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center p-1.5 rounded-2xl bg-white/5 border border-white/5 w-fit">
           {["All", "TikTok", "Reels", "My Templates"].map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={cn(
                 "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                 activeTab === tab ? "bg-primary text-white shadow-glow" : "text-neutral-500 hover:text-white"
               )}
             >
                {tab}
             </button>
           ))}
        </div>

        {/* Template Grid */}
        <section className="grid grid-cols-1 xl:grid-cols-4 gap-8">
           {/* Featured */}
           <FeaturedTemplate />

           {/* Small Cards Column 1 */}
           <div className="space-y-8">
              <TemplateCard template={templateLibrary[0]} />
              <TemplateCard template={templateLibrary[2]} />
           </div>

           {/* Small Cards Column 2 */}
           <div className="space-y-8">
              <TemplateCard template={templateLibrary[1]} />
              <RetroTemplateCard />
           </div>
        </section>

        {/* CTA Section */}
        <section className="pt-10">
           <AIGeneratorCTA />
        </section>
      </main>
    </div>
  );
}
