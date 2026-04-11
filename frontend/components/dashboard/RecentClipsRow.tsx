import { Play, Share2, MoreHorizontal, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Card } from "../ui/Card";
import { ViralityScore } from "../ui/ViralityScore";
import { Button } from "../ui/Button";

interface RecentClipsRowProps {
  clips?: Array<{
    id: string;
    title: string;
    thumbnail: string;
    duration: string;
    score: number;
    platforms: string[];
    status: string;
  }>;
  isLoading?: boolean;
}

export function RecentClipsRow({ clips, isLoading }: RecentClipsRowProps) {
  if (isLoading || !clips) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-6 w-48 bg-white/5 rounded animate-pulse" />
          <div className="h-6 w-16 bg-white/5 rounded animate-pulse" />
        </div>
        <div className="flex gap-6 overflow-hidden">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="min-w-[280px] h-64 rounded-[32px] bg-white/5 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <h3 className="font-manrope font-[800] text-xl text-white">Recent Clips</h3>
         <Button variant="ghost" size="sm" className="text-neutral-500 hover:text-white font-bold text-xs uppercase tracking-widest">
           View All
         </Button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {clips.map((clip) => (
          <Card key={clip.id} className="min-w-[300px] group overflow-hidden bg-[#161B2E] border-white/5 hover:border-primary/30 transition-all duration-300 rounded-[32px]">
             {/* Thumbnail */}
             <div className="aspect-video relative overflow-hidden">
                <img src={clip.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={clip.title} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shadow-glow">
                     <Play size={20} fill="currentColor" />
                   </div>
                </div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                   <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1.5">
                      <Clock size={12} className="text-white" />
                      <span className="text-[10px] font-black text-white">{clip.duration}</span>
                   </div>
                </div>
                
                <div className="absolute top-4 right-4">
                   <ViralityScore score={clip.score} className="scale-75 origin-top-right" />
                </div>
             </div>

             {/* Content */}
             <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                   {clip.platforms.map(p => (
                      <div key={p} className="w-5 h-5 rounded-md bg-white/5 flex items-center justify-center">
                         <div className="w-3 h-3 bg-neutral-500 rounded-sm" />
                      </div>
                   ))}
                </div>
                <h4 className="font-manrope font-extrabold text-white text-base truncate group-hover:text-primary transition-colors">{clip.title}</h4>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                   <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Status: <span className="text-success">{clip.status}</span></p>
                   <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-neutral-500 hover:text-white">
                         <Share2 size={16} />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-neutral-500 hover:text-white">
                         <MoreHorizontal size={16} />
                      </Button>
                   </div>
                </div>
             </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
