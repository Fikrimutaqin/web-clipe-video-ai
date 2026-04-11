import { CheckCircle2, Cloud, Clock, ExternalLink, Zap } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

interface ActivitySidebarProps {
  activities?: Array<{
    id: string;
    type: string;
    description: string;
    time: string;
    status: string;
  }>;
  isLoading?: boolean;
}

export function ActivitySidebar({ activities, isLoading }: ActivitySidebarProps) {
  if (isLoading || !activities) {
    return (
      <div className="space-y-6">
        <div className="h-6 w-32 bg-white/5 rounded animate-pulse" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 rounded-2xl bg-white/5 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h3 className="font-manrope font-bold text-lg text-white">Activity Feed</h3>
      
      <div className="space-y-4">
        {activities.map((activity) => {
          let Icon = Clock;
          let color = "text-neutral-500";
          
          if (activity.type === "publish") { Icon = CheckCircle2; color = "text-success"; }
          if (activity.type === "process") { Icon = Zap; color = "text-primary"; }
          if (activity.type === "storage") { Icon = Cloud; color = "text-warning"; }

          return (
            <div key={activity.id} className="flex gap-4 p-4 rounded-2xl bg-[#0F121D] border border-white/5 hover:border-white/10 transition-all cursor-pointer group relative overflow-hidden">
               <div className={cn("shrink-0 mt-1", color)}>
                  <Icon size={18} />
               </div>
               <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-bold text-white leading-snug group-hover:text-primary transition-colors">{activity.description}</p>
                  <p className="text-[10px] font-black text-neutral-600 mt-1 uppercase tracking-widest">{activity.time}</p>
               </div>
               <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={14} className="text-neutral-700" />
               </div>
            </div>
          );
        })}
      </div>
      
      {/* Upgrade Promo */}
      <div className="mt-10 p-6 rounded-[32px] bg-gradient-ai relative overflow-hidden group">
         <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] group-hover:bg-black/40 transition-colors" />
         <div className="relative z-10 text-center">
            <h4 className="text-white font-manrope font-[900] text-lg mb-1 tracking-tight">Go Premium</h4>
            <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-6">Unlock AI Features</p>
            <Button variant="secondary" className="w-full bg-white text-primary hover:bg-neutral-100 font-extrabold h-11 rounded-2xl text-[10px] uppercase tracking-widest">
               Upgrade Plan
            </Button>
         </div>
      </div>
    </div>
  );
}

function ArrowUpRight({ className, size }: { className?: string, size?: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M7 7h10v10"/><path d="M7 17 17 7"/>
    </svg>
  );
}
