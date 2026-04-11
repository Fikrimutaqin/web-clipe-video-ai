"use client";

import { 
  CheckCircle2, 
  Download, 
  CreditCard, 
  ShieldCheck, 
  Clock, 
  ChevronRight, 
  Zap, 
  BarChart3,
  Calendar,
  X,
  Check,
  Headphones
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { cn } from "@/lib/utils";

// --- Current Plan Section ---
export function CurrentPlanCard() {
  return (
    <Card className="p-10 bg-[#161B2E] border-white/5 rounded-[40px] space-y-8 relative overflow-hidden group">
       <div className="absolute top-0 right-0 p-8">
          <Badge className="bg-primary/20 text-primary border-primary/20 px-4 font-black text-[10px] uppercase tracking-widest">ACTIVE</Badge>
       </div>
       
       <div className="space-y-1">
          <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Current Plan</p>
          <h2 className="text-4xl font-manrope font-black text-white tracking-tight">Creator Pro</h2>
          <p className="text-xs text-neutral-500 font-medium mt-2">Renews on Oct 24, 2023</p>
       </div>

       <div className="space-y-6">
          <div className="space-y-3">
             <div className="flex justify-between text-[11px] font-black uppercase tracking-widest">
                <span className="text-white">Clips processed</span>
                <span className="text-neutral-500">85 / 100</span>
             </div>
             <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[85%] shadow-glow" />
             </div>
          </div>
          <div className="space-y-3">
             <div className="flex justify-between text-[11px] font-black uppercase tracking-widest">
                <span className="text-white">AI Storage</span>
                <span className="text-neutral-500">4.2 / 10 GB</span>
             </div>
             <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-[42%]" />
             </div>
          </div>
       </div>

       <Button className="w-full bg-white/5 border border-white/10 text-white h-14 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
          Manage Subscription
       </Button>
    </Card>
  );
}

// --- Invoice History ---
export function InvoiceHistory() {
  const invoices = [
    { date: "Oct 14, 2023", id: "INV-49201", amount: "$49.00" },
    { date: "Sep 14, 2023", id: "INV-48192", amount: "$49.00" },
    { date: "Aug 14, 2023", id: "INV-47012", amount: "$49.00" },
  ];

  return (
    <Card className="p-10 bg-[#161B2E] border-white/5 rounded-[40px] space-y-8">
       <h3 className="text-sm font-manrope font-black text-white tracking-tight flex items-center gap-3">
          <Calendar size={18} className="text-neutral-500" />
          Invoice History
       </h3>
       
       <div className="space-y-6">
          {invoices.map((inv, i) => (
             <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-white/5 -mx-4 px-4 py-2 rounded-2xl transition-all">
                <div>
                   <p className="text-sm font-bold text-white">{inv.date}</p>
                   <p className="text-[10px] text-neutral-500 font-medium mt-0.5 uppercase tracking-widest">{inv.id}</p>
                </div>
                <div className="flex items-center gap-6">
                   <p className="text-sm font-black text-white">{inv.amount}</p>
                   <Download size={16} className="text-neutral-500 group-hover:text-white transition-colors" />
                </div>
             </div>
          ))}
       </div>
    </Card>
  );
}

// --- Plan Comparison ---
export function PlanComparison() {
  const features = [
    { name: "Monthly Clips", free: "10", starter: "30", pro: "100" },
    { name: "AI Transcription", free: "Basic", starter: "Standard", pro: "High Precision" },
    { name: "Export Quality", free: "720p", starter: "1080p", pro: "4K Cinematic" },
    { name: "Cloud Storage", free: "500MB", starter: "2GB", pro: "10GB" },
    { name: "Multi-user", free: false, starter: false, pro: true },
  ];

  return (
    <div className="space-y-6">
       <div className="grid grid-cols-4 gap-8 px-4">
          <div className="text-[10px] font-black text-neutral-600 uppercase tracking-widest self-end">Compare Plans</div>
          <div className="text-center">
             <p className="text-sm font-black text-white">Free</p>
             <p className="text-xs text-neutral-500 mt-1">$0</p>
          </div>
          <div className="text-center">
             <p className="text-sm font-black text-white">Starter</p>
             <p className="text-xs text-neutral-500 mt-1">$19</p>
          </div>
          <Card className="p-6 bg-primary/10 border-primary/20 rounded-3xl text-center relative overflow-hidden -mt-4">
             <div className="absolute top-0 right-1/2 translate-x-1/2 bg-primary text-[8px] font-black text-white px-3 py-1 rounded-b-lg">CURRENT</div>
             <p className="text-sm font-black text-white mt-4">Creator Pro</p>
             <p className="text-xs text-neutral-500 mt-1">$49</p>
          </Card>
       </div>

       <div className="space-y-4 pt-10">
          {features.map((feat, i) => (
             <div key={i} className="grid grid-cols-4 gap-8 px-4 py-4 border-b border-white/5 last:border-none">
                <div className="text-xs font-bold text-white">{feat.name}</div>
                <div className="text-center text-xs text-neutral-500">{feat.free}</div>
                <div className="text-center text-xs text-neutral-500 font-medium">{feat.starter}</div>
                <div className="text-center text-xs text-white font-black">
                   {typeof feat.pro === 'boolean' ? (feat.pro ? <Check size={16} className="mx-auto text-primary" /> : <X size={16} className="mx-auto" />) : feat.pro}
                </div>
             </div>
          ))}
       </div>

       <div className="grid grid-cols-4 gap-8 px-4 pt-10">
          <div />
          <Button variant="ghost" className="text-neutral-500 text-[10px] font-black uppercase tracking-widest h-12 rounded-xl border border-white/5 bg-white/5">Downgrade</Button>
          <Button variant="ghost" className="text-neutral-500 text-[10px] font-black uppercase tracking-widest h-12 rounded-xl border border-white/5 bg-white/5">Downgrade</Button>
          <Card className="bg-primary/5 border border-primary/20 rounded-xl flex items-center justify-center p-4">
             <span className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Currently active</span>
          </Card>
       </div>
    </div>
  );
}
