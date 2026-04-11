"use client";

import * as React from "react";
import { Play, Check, Edit3, X, ArrowUpDown, ChevronDown } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { ViralityScore } from "../ui/ViralityScore";
import { cn } from "@/lib/utils";

interface Clip {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  start_time: string;
  end_time: string;
  score: number;
  score_color: string;
  caption: string;
  platform_recommendation: string;
}

interface ResultsGridProps {
  clips: Clip[];
}

export function ResultsGrid({ clips }: ResultsGridProps) {
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  return (
    <div className="space-y-10 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
         <div>
            <h2 className="text-3xl font-manrope font-[900] text-white tracking-tight">AI found {clips.length} viral clips</h2>
            <p className="text-neutral-500 font-medium mt-1">Ready to export to your favorite platforms</p>
         </div>
         
         <div className="flex items-center gap-3">
            <div className="bg-white/5 border border-white/5 rounded-2xl px-4 py-2 flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-all">
               <ArrowUpDown size={14} className="text-neutral-500" />
               <span className="text-[10px] font-black text-white uppercase tracking-widest">Sort by Score</span>
               <ChevronDown size={14} className="text-neutral-500" />
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {clips.map((clip) => (
          <Card key={clip.id} className="group flex flex-col bg-[#161B2E] border-white/5 hover:border-primary/30 transition-all duration-500 rounded-[40px] overflow-hidden">
             {/* Thumbnail Area */}
             <div className="aspect-[9/16] relative overflow-hidden bg-black/20">
                <img src={clip.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={clip.title} />
                
                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-16 h-16 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-glow">
                      <Play size={24} fill="currentColor" />
                   </div>
                </div>

                {/* Badges */}
                <div className="absolute top-6 right-6">
                   <ViralityScore score={clip.score} className="scale-110 shadow-2xl" />
                </div>
                
                <div className="absolute top-6 left-6">
                   <div className="px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-black text-white uppercase tracking-widest">
                      {clip.platform_recommendation}
                   </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                   <div className="flex items-center justify-between">
                      <div className="px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[9px] font-black text-white uppercase tracking-widest">
                         {clip.duration}
                      </div>
                      <div className="text-[9px] font-black text-white/60 uppercase tracking-widest">
                         {clip.start_time} - {clip.end_time}
                      </div>
                   </div>
                </div>
             </div>

             {/* Content Area */}
             <div className="p-8 flex-1 flex flex-col">
                <h4 className="text-xl font-manrope font-[900] text-white mb-4 leading-tight">{clip.title}</h4>
                
                <div className="space-y-3 flex-1">
                   <p className={cn(
                     "text-[13px] font-medium text-neutral-400 leading-relaxed",
                     expandedId !== clip.id && "line-clamp-3"
                   )}>
                      {clip.caption}
                   </p>
                   <button 
                     onClick={() => setExpandedId(expandedId === clip.id ? null : clip.id)}
                     className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline"
                   >
                      {expandedId === clip.id ? "Show less" : "See full caption"}
                   </button>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-8">
                   <Button size="lg" className="bg-success hover:bg-success/90 text-[10px] font-black uppercase tracking-widest rounded-2xl h-14">
                      <Check size={18} className="mr-2" />
                      Accept
                   </Button>
                   <Button variant="outline" size="lg" className="border-white/10 hover:bg-primary/20 hover:border-primary/40 text-[10px] font-black uppercase tracking-widest rounded-2xl h-14">
                      <Edit3 size={18} className="mr-2 text-primary" />
                      Edit
                   </Button>
                   <Button variant="ghost" className="col-span-2 text-neutral-600 hover:text-white font-bold text-[10px] uppercase tracking-widest">
                      Skip Recommendation
                   </Button>
                </div>
             </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
