import { 
  TrendingUp, 
  TrendingDown,
  Cloud, 
  Share2, 
  Zap,
  BarChart3
} from "lucide-react";
import { Card } from "../ui/Card";
import { StorageBar } from "../ui/StorageBar";
import { cn } from "@/lib/utils";

interface StatsRowProps {
  stats?: {
    total_clips: { value: number; trend: number; is_up: boolean };
    posts_published: { value: number; platforms: string[] };
    storage: { used_gb: number; total_gb: number; percentage: number };
    avg_virality: { value: number };
  };
  isLoading?: boolean;
}

export function StatsRow({ stats, isLoading }: StatsRowProps) {
  if (isLoading || !stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 rounded-[32px] bg-white/5 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Clips */}
      <Card className="bg-[#161B2E] border-white/5 p-6 rounded-[32px] group hover:border-primary/20 transition-all">
        <div className="flex justify-between items-start">
           <div>
              <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Total Clips</p>
              <h3 className="text-3xl font-manrope font-[900] text-white">{stats.total_clips.value.toLocaleString()}</h3>
           </div>
           <div className={cn(
             "flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold",
             stats.total_clips.is_up ? "text-success bg-success/10" : "text-error bg-error/10"
           )}>
             {stats.total_clips.trend}%
             {stats.total_clips.is_up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
           </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-neutral-500">
           <Zap size={12} className="text-primary" />
           <span className="text-[10px] font-medium italic">AI Optimized</span>
        </div>
      </Card>

      {/* Posts Published */}
      <Card className="bg-[#161B2E] border-white/5 p-6 rounded-[32px] group hover:border-brand-cyan/20 transition-all">
        <div className="flex justify-between items-start">
           <div>
              <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Posts Published</p>
              <h3 className="text-3xl font-manrope font-[900] text-white">{stats.posts_published.value}</h3>
           </div>
           <div className="flex -space-x-2">
              {stats.posts_published.platforms.map((p, i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-neutral-800 border-2 border-[#161B2E] flex items-center justify-center">
                   <div className="w-3 h-3 bg-neutral-400 rounded-sm" />
                </div>
              ))}
           </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-neutral-500">
           <BarChart3 size={12} className="text-brand-cyan" />
           <span className="text-[10px] font-medium italic">Highest engagement on Friday</span>
        </div>
      </Card>

      {/* Storage Used */}
      <Card className="bg-[#161B2E] border-white/5 p-6 rounded-[32px] group hover:border-warning/20 transition-all">
        <div className="flex justify-between items-start">
           <div>
              <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Storage used</p>
              <h3 className="text-3xl font-manrope font-[900] text-white">{stats.storage.used_gb}GB</h3>
           </div>
           <Cloud className="text-neutral-500" size={20} />
        </div>
        <div className="mt-5">
           <StorageBar 
             value={stats.storage.percentage} 
             className="h-2 rounded-full bg-black/40" 
             barClassName="bg-gradient-primary shadow-glow" 
           />
           <div className="flex justify-between mt-2">
              <span className="text-[9px] font-bold text-neutral-500">{stats.storage.percentage}% Full</span>
              <span className="text-[9px] font-bold text-neutral-500">{stats.storage.total_gb}GB CAP</span>
           </div>
        </div>
      </Card>

      {/* Virality Score */}
      <Card className="bg-[#161B2E] border-white/5 p-6 rounded-[32px] group hover:border-success/20 transition-all">
        <div className="flex justify-between items-start">
           <div>
              <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Avg Virality</p>
              <div className="flex items-baseline gap-1">
                 <h3 className="text-3xl font-manrope font-[900] text-white">{stats.avg_virality.value}</h3>
                 <span className="text-sm font-bold text-success">/100</span>
              </div>
           </div>
           <div className="w-10 h-10 rounded-full border-2 border-success/20 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full border-2 border-success border-t-transparent animate-spin-slow" />
           </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-neutral-500">
           <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
           <span className="text-[10px] font-medium italic">Top 5% of creators</span>
        </div>
      </Card>
    </div>
  );
}
