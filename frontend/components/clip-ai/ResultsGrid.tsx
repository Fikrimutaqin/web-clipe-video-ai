"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PlatformBadge } from "@/components/ui/PlatformBadge";
import { ViralityScore } from "@/components/ui/ViralityScore";
import { Play, Check, Scissors, X, RefreshCw, Sparkles, Filter, Copy } from "lucide-react";
import type { ClipResult } from "./ClipAIClient";
import { useRouter } from "next/navigation";

interface Props {
  results: ClipResult[];
  sourceUrl?: string;
  onReset: () => void;
  onRemoveClip: (id: string) => void;
}

export function ResultsGrid({ results, sourceUrl, onReset, onRemoveClip }: Props) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 w-full max-w-[1400px] mx-auto pb-10">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 md:p-8 bg-neutral-900/50 border border-neutral-800 rounded-3xl">
        <div>
           <h2 className="text-2xl sm:text-3xl font-bold font-manrope text-white flex items-center gap-3">
             <div className="p-2 bg-brand-cyan/10 text-brand-cyan rounded-xl">
               <Sparkles className="w-6 h-6" />
             </div>
             AI found {results.length} viral clips
           </h2>
           <p className="text-neutral-400 mt-2 font-medium">Review the generated clips, edit them in the studio, or post directly.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
          <div className="relative group">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-brand-blue" />
            <select className="bg-background-surface border border-neutral-700 text-sm font-bold text-white rounded-xl pl-9 pr-8 py-3 outline-none focus:border-brand-blue w-full appearance-none cursor-pointer">
              <option>Sort by: Virality Score</option>
              <option>Sort by: Duration</option>
              <option>Sort by: Title</option>
            </select>
          </div>
          <Button variant="outline" onClick={onReset} className="px-5 py-3 rounded-xl gap-2 shadow-none hover:bg-neutral-800 hover:text-white">
            <RefreshCw className="w-4 h-4" /> Start New
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
        {results.map((clip) => (
          <ClipCard key={clip.id} clip={clip} sourceUrl={sourceUrl} onRemove={() => onRemoveClip(clip.id)} />
        ))}
      </div>
    </div>
  );
}

function ClipCard({ clip, sourceUrl, onRemove }: { clip: ClipResult, sourceUrl?: string, onRemove: () => void }) {
  const [expanded, setExpanded] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const router = useRouter();

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(clip.caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEdit = () => {
    if (sourceUrl) {
       router.push(`/editor/${clip.id}?ytUrl=${encodeURIComponent(sourceUrl)}`);
    } else {
       router.push(`/editor/${clip.id}`);
    }
  };

  return (
    <Card className="flex flex-col overflow-hidden group border-neutral-800 hover:border-neutral-600 bg-background-surface transition-colors duration-300 h-full rounded-[1.5rem]">
      {/* Thumbnail Area - Aspect Vertical 9:16 approx */}
      <div className="relative aspect-[9/13] bg-neutral-900 overflow-hidden shrink-0 border-b border-neutral-800" onClick={handleEdit}>
         {clip.thumbnailUrl ? (
           // eslint-disable-next-line @next/next/no-img-element
           <img src={clip.thumbnailUrl} alt={clip.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
         ) : (
           <div className="w-full h-full bg-gradient-dark flex items-center justify-center p-6 text-center text-neutral-700">
              <Play className="w-16 h-16 opacity-30 mb-2" />
           </div>
         )}
         
         {/* Top overalys */}
         <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none">
           <PlatformBadge platform={clip.platform} className="bg-black/60 backdrop-blur-md shadow-sm border border-white/5 py-1 px-3" />
           <ViralityScore score={clip.viralityScore} className="bg-black/60 backdrop-blur-md shadow-sm border border-white/5 py-1 px-3" showIcon />
         </div>

         {/* Bottom overlays */}
         <div className="absolute bottom-4 left-4 pointer-events-none">
           <Badge variant="neutral" className="bg-black/70 backdrop-blur-md text-white border-transparent text-sm py-1 px-3">
             {clip.duration}
           </Badge>
         </div>

         {/* Center Play Button Overlay on Hover */}
         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
           <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)]">
             <Play className="w-6 h-6 fill-white ml-1" />
           </div>
         </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold font-manrope text-white line-clamp-1 mb-1 group-hover:text-brand-blue transition-colors" title={clip.title}>{clip.title}</h3>
        <p className="text-xs font-mono font-bold text-neutral-500 mb-4 bg-neutral-800/80 px-2 py-1 rounded-md w-max border border-neutral-800">{clip.timestamp}</p>
        
        <div className="mb-6 flex-1">
          <p className="text-sm font-bold text-neutral-400 mb-1.5 uppercase tracking-widest">Caption Sugesstion</p>
          <div className="text-sm text-neutral-300 leading-relaxed bg-neutral-900/50 p-3 rounded-lg border border-neutral-800">
            {expanded || clip.caption.length <= 65 
              ? clip.caption 
              : `${clip.caption.substring(0, 65)}...`}
            {clip.caption.length > 65 && (
              <span 
                className="text-brand-cyan cursor-pointer hover:underline font-bold ml-1"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Show less" : "See more"}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-5 gap-3 pt-4 border-t border-neutral-800 mt-auto">
          <Button 
             variant="primary" 
             onClick={handleCopyCaption}
             className={`col-span-2 ${copied ? 'bg-brand-cyan hover:bg-brand-cyan' : 'bg-success hover:bg-success/90 shadow-[0_0_20px_-5px_#10B981]'} gap-1.5 rounded-xl transition-all`}
          >
            {copied ? <Check className="w-4 h-4 text-black" /> : <Copy className="w-4 h-4" />} 
            <span className={copied ? "text-black" : ""}>{copied ? "Copied" : "Caption"}</span>
          </Button>
          <Button onClick={handleEdit} variant="secondary" className="col-span-2 bg-brand-blue/10 border border-brand-blue/30 text-brand-blue hover:bg-brand-blue hover:border-brand-blue hover:text-white transition-colors shadow-none gap-1.5 rounded-xl">
            <Scissors className="w-4 h-4" /> Edit
          </Button>
          <Button onClick={onRemove} variant="ghost" className="col-span-1 border-2 border-neutral-800 bg-neutral-900 hover:bg-neutral-800 hover:border-neutral-700 px-0 shadow-none rounded-xl text-neutral-400 hover:text-error transition-all">
            <X className="w-5 h-5 flex-shrink-0" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
