import { Play, Share2, MoreHorizontal, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Card } from "../ui/Card";
import { ViralityScore } from "../ui/ViralityScore";
import { Button } from "../ui/Button";

const projects = [
  {
    id: 1,
    title: "AI Trends 2026 Showcase",
    thumbnail: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
    status: "Processing",
    progress: 65,
    score: 94,
    date: "2 hours ago",
    views: "1.2M",
    platform: "TikTok"
  },
  {
    id: 2,
    title: "Modern Minimalist Design",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800",
    status: "Completed",
    score: 88,
    date: "5 hours ago",
    views: "850K",
    platform: "Reels"
  },
  {
    id: 3,
    title: "Global Tech Summit Intro",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    status: "Completed",
    score: 76,
    date: "Yesterday",
    views: "420K",
    platform: "YouTube"
  },
];

export function RecentClips() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <h3 className="font-manrope font-[800] text-xl text-white">Active Projects</h3>
         <Button variant="ghost" size="sm" className="text-neutral-500 hover:text-white">View All</Button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <Card key={project.id} className="group overflow-hidden bg-[#161B2E] border-white/5 hover:border-primary/30 transition-all duration-300 rounded-3xl sm:rounded-[32px] p-4">
             <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 sm:items-center">
                {/* Left: Thumbnail */}
                <div className="w-full sm:w-48 aspect-video rounded-xl sm:rounded-2xl overflow-hidden relative shrink-0">
                   <img src={project.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={project.title} />
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
                        <Play size={16} fill="currentColor" />
                      </div>
                   </div>
                   <div className="absolute bottom-2 left-2 sm:hidden">
                       <span className="px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-md text-[8px] font-black text-white uppercase tracking-widest">{project.platform}</span>
                   </div>
                </div>

                {/* Middle: Title & Meta */}
                <div className="flex-1 min-w-0">
                   <div className="flex items-center gap-3 mb-1 sm:mb-2">
                      <span className="hidden sm:inline-block px-2 py-0.5 rounded-lg bg-white/5 text-[10px] font-black text-neutral-400 uppercase tracking-widest">{project.platform}</span>
                      <div className={`flex items-center gap-1.5 font-bold text-[9px] sm:text-[10px] uppercase tracking-widest ${project.status === 'Processing' ? 'text-warning' : 'text-success'}`}>
                         {project.status === 'Processing' ? <Clock size={10} /> : <CheckCircle2 size={10} />}
                         {project.status}
                      </div>
                   </div>
                   <h4 className="font-manrope font-extrabold text-white text-base sm:text-lg truncate group-hover:text-primary transition-colors">{project.title}</h4>
                   <p className="text-[10px] sm:text-xs text-neutral-500 mt-0.5 sm:mt-1 font-medium italic">Edited {project.date}</p>
                </div>

                {/* Right: Stats & Virality */}
                <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-8 sm:pr-4 border-t border-white/5 sm:border-0 pt-3 sm:pt-0">
                   <div className="text-center">
                      <p className="text-[8px] sm:text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-0.5 sm:mb-1">Views</p>
                      <p className="text-base sm:text-lg font-black text-white">{project.views}</p>
                   </div>
                   
                   <div className="h-8 sm:h-10 w-px bg-white/5 hidden sm:block" />

                   <div className="flex items-center gap-2 sm:gap-4">
                      <ViralityScore score={project.score} className="scale-75 sm:scale-90 origin-right" />
                      <div className="flex items-center gap-1">
                         <Button variant="ghost" size="icon" className="w-8 h-8 sm:w-10 sm:h-10 text-neutral-500 hover:text-white">
                            <Share2 size={16} />
                         </Button>
                         <Button variant="ghost" size="icon" className="w-8 h-8 sm:w-10 sm:h-10 text-neutral-500 hover:text-white">
                            <MoreHorizontal size={16} />
                         </Button>
                      </div>
                   </div>
                </div>
             </div>
             
             {project.status === "Processing" && (
                <div className="mt-4 h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                   <div className="h-full bg-primary animate-pulse w-[65%] shadow-glow" />
                </div>
             )}
          </Card>
        ))}
      </div>
    </div>
  );
}
