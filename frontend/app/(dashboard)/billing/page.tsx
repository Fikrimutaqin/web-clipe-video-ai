"use client";

import { 
  CurrentPlanCard, 
  InvoiceHistory, 
  PlanComparison 
} from "@/components/billing/BillingComponents";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { 
  BarChart3, 
  ChevronRight, 
  Headphones, 
  Sparkles 
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function BillingPage() {
  const [billingCycle, setBillingCycle] = useState("Monthly");

  return (
    <div className="flex flex-col min-h-full bg-dashboard relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.02] pointer-events-none" />
      
      <main className="flex-1 px-10 py-12 space-y-12 relative z-10">
        
        {/* Header Section */}
        <div className="flex items-center justify-between">
           <div>
              <h1 className="text-4xl font-manrope font-[900] text-white tracking-tight">Subscription & Plans</h1>
              <p className="text-neutral-500 font-medium text-sm mt-1">Manage your digital workspace and upgrade your creative throughput.</p>
           </div>
           
           {/* Billing Cycle Toggle */}
           <div className="flex items-center p-1.5 rounded-2xl bg-white/5 border border-white/5">
              {["Monthly", "Annually"].map((cycle) => (
                <button
                  key={cycle}
                  onClick={() => setBillingCycle(cycle)}
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                    billingCycle === cycle ? "bg-[#1E2335] text-white shadow-glow" : "text-neutral-500 hover:text-white"
                  )}
                >
                   {cycle}
                   {cycle === "Annually" && (
                     <span className="bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded text-[8px] font-black">-20%</span>
                   )}
                </button>
              ))}
           </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
           {/* Left Sidebar Info */}
           <div className="xl:col-span-4 space-y-10">
              <CurrentPlanCard />
              <InvoiceHistory />
           </div>

           {/* Comparison Table */}
           <div className="xl:col-span-8 p-10 rounded-[40px] bg-[#0B0F1C]/40 border border-white/5 backdrop-blur-xl">
              <PlanComparison />
           </div>
        </div>

        {/* Bottom CTA Section */}
        <section className="pt-10">
           <Card className="p-12 rounded-[40px] bg-[#161B2E]/40 border-2 border-dashed border-white/5 relative overflow-hidden group">
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
              <div className="flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
                 <div className="flex items-center gap-8">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shadow-glow">
                       <BarChart3 size={32} />
                    </div>
                    <div className="space-y-2">
                       <h3 className="text-2xl font-manrope font-black text-white tracking-tight">Need something bigger?</h3>
                       <p className="text-neutral-500 font-medium text-sm">Our Custom Enterprise plans offer unlimited seats and API access.</p>
                    </div>
                 </div>
                 
                 <div className="flex items-center gap-4">
                    <Button variant="outline" className="h-16 px-10 rounded-2xl border-white/10 bg-white/5 text-white font-black text-xs uppercase tracking-widest hover:text-white transition-all">
                       Talk to Sales
                    </Button>
                    <Button className="h-16 px-12 rounded-2xl bg-gradient-primary border-none text-white font-black text-xs uppercase tracking-widest shadow-huge hover:scale-105 transition-transform">
                       Request Demo
                    </Button>
                 </div>
              </div>
           </Card>
        </section>
      </main>
    </div>
  );
}
