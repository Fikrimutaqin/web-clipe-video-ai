import { 
  TrendingUp, 
  Cloud, 
  Share2, 
  ArrowUpRight,
  MoreHorizontal
} from "lucide-react";
import { Card } from "../ui/Card";
import { StorageBar } from "../ui/StorageBar";

export function StatCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Card 1: Total Performance */}
      <Card className="bg-[#161B2E] border-white/5 p-6 rounded-[32px] overflow-hidden group relative">
        <div className="flex justify-between items-start mb-6">
           <div>
              <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Total Performance</p>
              <h3 className="text-3xl font-manrope font-[900] text-white">1,248,502</h3>
           </div>
           <div className="flex items-center gap-1 text-success bg-success/10 px-2 py-1 rounded-lg">
              <span className="text-[10px] font-bold">+12.4%</span>
              <ArrowUpRight size={10} />
           </div>
        </div>
        
        <div className="h-20 w-full mt-4 -mx-2">
           <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
              <defs>
                 <linearGradient id="chart-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#4F80FF" />
                    <stop offset="100%" stopColor="#22D3EE" />
                 </linearGradient>
                 <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F80FF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#4F80FF" stopOpacity="0" />
                 </linearGradient>
              </defs>
              <path 
                d="M0 35 Q 15 10, 30 25 T 60 15 T 90 20 T 105 5" 
                fill="none" 
                stroke="url(#chart-grad)" 
                strokeWidth="3" 
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_rgba(79,128,255,0.4)]"
              />
              <path 
                d="M0 35 Q 15 10, 30 25 T 60 15 T 90 20 T 105 5 V 40 H 0 Z" 
                fill="url(#area-grad)"
              />
           </svg>
        </div>
      </Card>

      {/* Card 2: Cloud Storage */}
      <Card className="bg-[#161B2E] border-white/5 p-6 rounded-[32px]">
        <div className="flex justify-between items-start mb-6">
           <div>
              <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Cloud Storage</p>
              <h3 className="text-3xl font-manrope font-[900] text-white">45.2GB</h3>
           </div>
           <Cloud className="text-neutral-500" size={20} />
        </div>
        <div className="mt-8">
           <StorageBar value={45.2} className="h-2 rounded-full bg-black/40" barClassName="bg-gradient-ai shadow-glow" />
           <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mt-4">54.8GB Remaining</p>
        </div>
      </Card>

      {/* Card 3: Platform Share */}
      <Card className="bg-[#161B2E] border-white/5 p-6 rounded-[32px]">
        <div className="flex justify-between items-start mb-6">
           <div>
              <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Platform Share</p>
              <h3 className="text-3xl font-manrope font-[900] text-white">Active Social</h3>
           </div>
           <Share2 className="text-neutral-500" size={20} />
        </div>
        <div className="flex gap-1.5 mt-8">
           <div className="h-2.5 flex-1 bg-primary rounded-full" />
           <div className="h-2.5 w-1/4 bg-brand-cyan rounded-full" />
           <div className="h-2.5 w-1/6 bg-indigo-500 rounded-full" />
        </div>
        <div className="flex justify-between mt-4">
           {["TT", "YT", "IG"].map((p, i) => (
             <div key={p} className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-primary' : i === 1 ? 'bg-brand-cyan' : 'bg-indigo-500'}`} />
                <span className="text-[9px] font-black text-neutral-500">{p}</span>
             </div>
           ))}
        </div>
      </Card>
    </div>
  );
}
