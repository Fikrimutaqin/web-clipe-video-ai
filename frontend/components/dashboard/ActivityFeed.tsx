import { CheckCircle2, Cloud, Clock, ExternalLink } from "lucide-react";
import { Button } from "../ui/Button";

const activities = [
  {
    icon: CheckCircle2,
    color: "text-success",
    title: "Successfully posted to TikTok",
    time: "45 minutes ago",
  },
  {
    icon: Clock,
    color: "text-neutral-500",
    title: "Video 'Summer Vlog' processed",
    time: "2 hours ago",
  },
  {
    icon: Cloud,
    color: "text-primary",
    title: "Clean up storage",
    time: "Action required",
    description: "12.4GB of raw footage not used in 30 days.",
    action: "Optimize"
  },
];

export function ActivityFeed() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-manrope font-bold text-lg text-white">Activity Feed</h3>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity, i) => (
          <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
             <div className="mt-1">
                <activity.icon className={`w-5 h-5 ${activity.color}`} />
             </div>
             <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white leading-tight">{activity.title}</p>
                <p className="text-[10px] font-medium text-neutral-500 mt-1 uppercase tracking-tight">{activity.time}</p>
                {activity.description && (
                  <div className="mt-3 p-3 rounded-xl bg-black/40 border border-white/5">
                     <p className="text-[11px] text-neutral-400 mb-2">{activity.description}</p>
                     <Button variant="outline" size="sm" className="w-full h-8 text-[10px] font-bold">
                        {activity.action}
                     </Button>
                  </div>
                )}
             </div>
             <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-3 h-3 text-neutral-600" />
             </div>
          </div>
        ))}
      </div>
      
      <div className="pt-6 border-t border-neutral-800">
        <div className="p-6 rounded-3xl bg-gradient-ai relative overflow-hidden group">
           <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] group-hover:bg-black/20 transition-colors" />
           <div className="relative z-10 text-center">
              <h4 className="text-white font-manrope font-bold mb-2">Upgrade Pro</h4>
              <p className="text-white/60 text-xs mb-6">Get 1TB storage & Priority AI</p>
              <Button variant="secondary" className="w-full bg-white text-primary border-transparent hover:bg-neutral-100 font-bold h-10 text-xs">
                 Go Premium
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}
