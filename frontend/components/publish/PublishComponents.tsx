"use client";

import { 
  Calendar, 
  Clock, 
  RefreshCw, 
  Smartphone, 
  Instagram, 
  Youtube, 
  Plus, 
  CheckCircle2, 
  MoreVertical,
  ChevronRight,
  TrendingUp,
  FileText,
  Video
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { cn } from "@/lib/utils";

// --- Sub-components ---

export function StepperHeader() {
  const steps = [1, 2, 3, 4];
  const currentStep = 1;
  
  return (
    <div className="flex items-center gap-6 mb-12">
       <div className="flex items-center gap-4">
          {steps.map((s) => (
             <div key={s} className="flex items-center gap-4">
                <div className={cn(
                   "w-10 h-10 rounded-full flex items-center justify-center border-2 text-xs font-black transition-all",
                   s === currentStep ? "bg-primary/20 border-primary text-primary" : "border-neutral-800 text-neutral-600"
                )}>
                   0{s}
                </div>
                {s < 4 && <div className="w-8 h-px bg-neutral-800" />}
             </div>
          ))}
       </div>
       <div className="ml-4">
          <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Step {currentStep}: Asset Selection</p>
       </div>
    </div>
  );
}

export function AssetSelector() {
  const assets = [
    { id: 1, title: "Cyberpunk_Teaser_Final.mp4", time: "2h ago", duration: "0:45s", thumbnail: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=400", selected: true },
    { id: 2, title: "Retro_Vibe_Draft_V2.mp4", time: "5h ago", duration: "1:12s", thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400", selected: false },
  ];

  return (
    <div className="space-y-6">
       <h3 className="text-xs font-black text-white uppercase tracking-widest">Select Target Clip</h3>
       <div className="grid grid-cols-2 gap-6">
          {assets.map((asset) => (
             <Card key={asset.id} className={cn(
                "overflow-hidden rounded-[32px] p-2 bg-[#161B2E] transition-all cursor-pointer group",
                asset.selected ? "border-primary border-2 shadow-glow" : "border-white/5"
             )}>
                <div className="aspect-video rounded-[24px] overflow-hidden relative mb-4">
                   <img src={asset.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                   {asset.selected && (
                      <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white shadow-glow">
                         <CheckCircle2 size={14} />
                      </div>
                   )}
                   <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <p className="text-white font-bold text-sm truncate">{asset.title}</p>
                      <p className="text-[9px] text-neutral-400 font-medium uppercase tracking-widest mt-1">Edited {asset.time} • {asset.duration}</p>
                   </div>
                </div>
             </Card>
          ))}
       </div>
    </div>
  );
}

// --- Sidebar Components (Right) ---

export function PublicationQueue() {
  const items = [
    { title: "Intro_Hook.mp4", sub: "TikTok • 10:15 AM", status: "PUBLISHING", thumbnail: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=100" },
    { title: "Demo_Loop_03.mp4", sub: "YT Shorts • 02:40 PM", status: "SCHEDULED", thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=100" },
    { title: "Security_Overview.mp4", sub: "Instagram • Failed 1h ago", status: "FAILED", thumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" },
    { title: "Launch_Trailer.mp4", sub: "TikTok • Published 3h ago", status: "PUBLISHED", thumbnail: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=100" },
  ];

  return (
    <Card className="p-8 bg-[#161B2E] border-white/5 rounded-[40px] space-y-8">
       <div className="flex justify-between items-center">
          <h3 className="text-sm font-manrope font-black text-white tracking-tight">Publication Queue</h3>
          <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-error animate-pulse" />
             <span className="text-[9px] font-black text-error uppercase tracking-widest">Live Update</span>
          </div>
       </div>

       <div className="space-y-6">
          <div className="flex justify-between text-[9px] font-black text-neutral-600 uppercase tracking-widest px-1">
             <span>ASSET</span>
             <span>STATUS</span>
          </div>
          {items.map((item, i) => (
             <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/5">
                      <img src={item.thumbnail} className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <p className="text-xs font-bold text-white group-hover:text-primary transition-colors">{item.title}</p>
                      <p className="text-[9px] text-neutral-500 font-medium mt-0.5">{item.sub}</p>
                   </div>
                </div>
                <Badge className={cn(
                   "text-[8px] font-black uppercase tracking-widest px-2 py-0.5 border-none",
                   item.status === 'PUBLISHING' ? "bg-white/10 text-neutral-400" :
                   item.status === 'SCHEDULED' ? "bg-white/5 text-neutral-600" :
                   item.status === 'FAILED' ? "bg-error/10 text-error" :
                   "bg-success/10 text-success"
                )}>
                   {item.status}
                </Badge>
             </div>
          ))}
       </div>

       <Button variant="ghost" className="w-full text-neutral-500 hover:text-white text-[10px] font-black uppercase tracking-widest">
          View Full History
       </Button>
    </Card>
  );
}

export function AnalyticsCard() {
  return (
    <Card className="p-8 bg-[#161B2E] border-white/5 rounded-[40px] relative overflow-hidden group">
       <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <TrendingUp size={64} className="text-primary" />
       </div>
       <div className="relative z-10 space-y-6">
          <h3 className="text-sm font-manrope font-black text-white tracking-tight">Optimal Post Times</h3>
          <p className="text-xs text-neutral-500 leading-relaxed font-medium pr-10">
             Our AI suggests posting today at <span className="text-white font-black">19:45 PM</span> for maximum TikTok reach.
          </p>
          <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest group-hover:gap-4 transition-all cursor-pointer">
             See Detailed Analytics
             <ChevronRight size={14} />
          </div>
       </div>
    </Card>
  );
}
