"use client";

import { 
  StepperHeader, 
  AssetSelector, 
  PublicationQueue, 
  AnalyticsCard 
} from "@/components/publish/PublishComponents";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { 
  Smartphone, 
  Instagram, 
  Youtube, 
  RefreshCw, 
  Calendar, 
  Clock,
  Sparkles,
  Hash
} from "lucide-react";

export default function PublishPage() {
  return (
    <div className="flex flex-col min-h-full bg-dashboard relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.02] pointer-events-none" />
      
      {/* Top Header */}
      <div className="px-10 pt-10 pb-6 flex items-center justify-between relative z-10">
         <div>
            <h1 className="text-4xl font-manrope font-[900] text-white tracking-tight">Publish Center</h1>
            <p className="text-neutral-500 font-medium text-sm mt-2">Deploy your content across the ecosystem with AI-enhanced distribution.</p>
         </div>
         <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-neutral-500 hover:text-white font-black text-xs uppercase tracking-widest px-8">
               Drafts
            </Button>
            <Button className="bg-gradient-primary border-none shadow-glow px-8 h-12 rounded-2xl font-black text-xs uppercase tracking-widest text-white">
               New Project
            </Button>
         </div>
      </div>

      <main className="flex-1 px-10 py-6 grid grid-cols-1 xl:grid-cols-12 gap-10 relative z-10">
         
         {/* Main Form Area (Left) */}
         <div className="xl:col-span-8 space-y-12">
            <StepperHeader />
            
            <AssetSelector />

            {/* Select Platforms */}
            <div className="space-y-6">
               <h3 className="text-xs font-black text-white uppercase tracking-widest">Select Platforms</h3>
               <div className="flex gap-4">
                  <Button className="bg-primary/20 border-primary border-2 text-white h-14 px-8 rounded-2xl gap-3 shadow-glow group">
                     <Smartphone size={18} className="text-primary" />
                     <span className="font-black text-xs uppercase tracking-widest">TikTok</span>
                  </Button>
                  <Button variant="outline" className="bg-[#161B2E] border-white/5 text-neutral-500 h-14 px-8 rounded-2xl gap-3 hover:text-white transition-all">
                     <Instagram size={18} />
                     <span className="font-black text-xs uppercase tracking-widest">Instagram Reels</span>
                  </Button>
                  <Button variant="outline" className="bg-[#161B2E] border-white/5 text-neutral-500 h-14 px-8 rounded-2xl gap-3 hover:text-white transition-all">
                     <Youtube size={18} />
                     <span className="font-black text-xs uppercase tracking-widest">YouTube Shorts</span>
                  </Button>
               </div>
            </div>

            {/* Content Metadata */}
            <div className="space-y-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest">Content Metadata</h3>
                  <Button variant="ghost" className="text-primary hover:text-primary/80 gap-2 h-10 px-4 rounded-xl">
                     <RefreshCw size={14} className="animate-spin-slow" />
                     <span className="text-[10px] font-black uppercase tracking-widest">Regenerate with AI</span>
                  </Button>
               </div>
               
               <Card className="p-8 bg-[#161B2E] border-white/5 rounded-[40px] space-y-6 relative overflow-hidden">
                  <div className="flex justify-between items-center">
                     <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Caption Suggestion</p>
                     <Badge className="bg-primary/10 text-primary border-primary/20 font-black text-[10px]">92% Engagement Score</Badge>
                  </div>
                  <textarea 
                    className="w-full h-24 bg-transparent border-none text-white text-sm font-medium leading-relaxed resize-none focus:outline-none placeholder:text-neutral-700"
                    defaultValue="Discover the future of digital curation with ClipAI. We're breaking the traditional SaaS box with editorial-grade motion design. 🚀 #TechInnovation #ClipAI"
                  />
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                     {["#DigitalCurator", "#AIVideo", "#ContentCreation"].map(tag => (
                        <Badge key={tag} className="bg-white/5 border-white/10 text-neutral-400 font-bold hover:bg-white/10 cursor-pointer">{tag}</Badge>
                     ))}
                     <Badge className="bg-white/5 border-dashed border-white/20 text-neutral-600 font-bold hover:text-white cursor-pointer">+ Add Hashtag</Badge>
                  </div>
               </Card>
            </div>

            {/* Schedule for Publication */}
            <div className="space-y-6">
               <h3 className="text-xs font-black text-white uppercase tracking-widest">Schedule for Publication</h3>
               <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 rounded-3xl bg-[#161B2E] border border-white/5 flex items-center gap-4 group hover:border-primary/40 transition-all cursor-pointer">
                     <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-neutral-500 group-hover:text-primary transition-colors">
                        <Calendar size={20} />
                     </div>
                     <div>
                        <p className="text-[9px] font-black text-neutral-500 uppercase tracking-widest">Date</p>
                        <p className="text-white font-black text-lg">Oct 24, 2023</p>
                     </div>
                  </div>
                  <div className="p-6 rounded-3xl bg-[#161B2E] border border-white/5 flex items-center gap-4 group hover:border-primary/40 transition-all cursor-pointer">
                     <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-neutral-500 group-hover:text-primary transition-colors">
                        <Clock size={20} />
                     </div>
                     <div>
                        <p className="text-[9px] font-black text-neutral-500 uppercase tracking-widest">Time (UTC)</p>
                        <p className="text-white font-black text-lg">18:30</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="pt-8 flex items-center justify-between border-t border-white/5">
               <button className="text-neutral-500 hover:text-white font-black text-[10px] uppercase tracking-widest transition-colors">Save as Template</button>
               <Button className="bg-gradient-primary border-none shadow-huge px-12 h-16 rounded-[24px] font-black text-sm uppercase tracking-widest text-white hover:scale-[1.02] transition-transform">
                  Confirm & Schedule
               </Button>
            </div>
         </div>

         {/* Sidebar Area (Right) */}
         <div className="xl:col-span-4 space-y-10">
            <PublicationQueue />
            <AnalyticsCard />
         </div>
      </main>
    </div>
  );
}
