"use client";

import { 
  Play, 
  Sparkles, 
  Bookmark, 
  Users, 
  Clock, 
  Zap, 
  MoreHorizontal,
  ChevronRight,
  Monitor,
  Smartphone
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { cn } from "@/lib/utils";

// --- Sub-components ---

export function FeaturedTemplate() {
  return (
    <Card className="col-span-1 xl:col-span-2 h-[600px] rounded-[40px] overflow-hidden relative group cursor-pointer border-none shadow-huge">
       <img 
         src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200" 
         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
         alt="Featured Template"
       />
       <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
       
       <div className="absolute inset-0 p-10 flex flex-col justify-end">
          <div className="flex gap-3 mb-6">
             <Badge className="bg-primary text-white font-black text-[10px] uppercase tracking-widest px-4 py-1.5 border-none shadow-glow">TRENDING</Badge>
             <Badge className="bg-white/10 backdrop-blur-md text-white font-black text-[10px] uppercase tracking-widest px-4 py-1.5 border border-white/10">9:16 VERTICAL</Badge>
          </div>
          
          <h2 className="text-5xl font-manrope font-[900] text-white tracking-tighter mb-4 leading-none">Cinematic Storytelling</h2>
          <p className="text-white/60 text-lg font-medium max-w-xl leading-relaxed mb-10">
             A masterclass template for high-impact visual narratives with dynamic transitions.
          </p>
          
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-black overflow-hidden bg-neutral-800">
                        <img src={`https://i.pravatar.cc/100?u=${i}`} className="w-full h-full object-cover" />
                     </div>
                   ))}
                   <div className="w-10 h-10 rounded-full border-2 border-black bg-white/10 backdrop-blur-md flex items-center justify-center text-[10px] font-black text-white">
                      +12k
                   </div>
                </div>
                <span className="text-white/40 text-sm font-bold">Creators using this</span>
             </div>
             
             <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black shadow-3xl hover:scale-110 transition-transform active:scale-95">
                <Play fill="black" size={24} />
             </div>
          </div>
       </div>
    </Card>
  );
}

export function TemplateCard({ template }: any) {
  return (
    <Card className="bg-[#161B2E] border-white/5 rounded-[40px] overflow-hidden group cursor-pointer hover:border-primary/40 transition-all p-3">
       <div className="aspect-square rounded-[32px] overflow-hidden relative mb-6 bg-black/20">
          <div className="absolute inset-0 flex items-center justify-center p-8">
             <template.icon size={64} className={cn("transition-all duration-500", template.color)} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#161B2E] via-transparent to-transparent opacity-60" />
       </div>
       <div className="p-4 pt-0 text-center">
          <h4 className="text-white font-manrope font-black text-xl mb-2">{template.title}</h4>
          <p className="text-neutral-500 text-xs font-medium uppercase tracking-widest">{template.subtitle}</p>
       </div>
    </Card>
  );
}

export function RetroTemplateCard() {
  return (
    <Card className="bg-[#161B2E] border-white/5 rounded-[40px] overflow-hidden group cursor-pointer hover:border-primary/40 transition-all p-3">
       <div className="aspect-square rounded-[32px] overflow-hidden relative mb-6">
          <img src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161B2E] via-transparent to-transparent" />
          <div className="absolute top-6 left-6 right-6">
             <p className="text-amber-200/40 text-[40px] font-serif italic text-right">Retro Vibe</p>
          </div>
       </div>
       <div className="p-4 pt-0 text-center">
          <h4 className="text-white font-manrope font-black text-xl mb-2">Retro Vibe</h4>
          <p className="text-neutral-500 text-xs font-medium uppercase tracking-widest">Vintage film look</p>
       </div>
    </Card>
  );
}

export function AIGeneratorCTA() {
  return (
    <Card className="p-16 bg-[#161B2E]/40 border-2 border-dashed border-white/5 rounded-[40px] overflow-hidden relative group text-center flex flex-col items-center">
       <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
       
       <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-10 shadow-glow">
          <Sparkles size={32} />
       </div>
       
       <h3 className="text-3xl font-manrope font-black text-white mb-4 tracking-tight">Can't find what you're looking for?</h3>
       <p className="text-neutral-500 font-medium max-w-xl leading-relaxed mb-12">
          Generate a custom template based on your brand assets using ClipAI's intelligent layout engine.
       </p>
       
       <Button className="bg-[#1E2335] border border-white/5 text-white h-16 px-10 rounded-2xl gap-3 font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-primary transition-all">
          <Sparkles size={18} fill="currentColor" />
          AI Template Generator
       </Button>
    </Card>
  );
}
