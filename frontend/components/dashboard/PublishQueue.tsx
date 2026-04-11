import { Calendar, MoreVertical, Youtube, Instagram, Twitter } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

interface PublishQueueProps {
  queue?: Array<{
    id: string;
    title: string;
    platform: string;
    scheduled_at: string;
    status: string;
    thumbnail: string;
  }>;
  isLoading?: boolean;
}

export function PublishQueue({ queue, isLoading }: PublishQueueProps) {
  if (isLoading || !queue) {
    return (
      <div className="space-y-6">
        <div className="h-6 w-48 bg-white/5 rounded animate-pulse" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-20 rounded-2xl bg-white/5 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <h3 className="font-manrope font-[800] text-xl text-white">Publish Queue</h3>
         <Button variant="ghost" size="sm" className="text-neutral-500 hover:text-white font-bold text-xs uppercase tracking-widest">
           View Queue
         </Button>
      </div>

      <div className="space-y-3">
        {queue.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
             <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0">
                <img src={item.thumbnail} className="w-full h-full object-cover" alt={item.title} />
             </div>
             
             <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                   <div className="w-4 h-4 rounded bg-primary/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                   </div>
                   <h4 className="text-xs font-bold text-white truncate">{item.title}</h4>
                </div>
                <div className="flex items-center gap-3">
                   <p className="text-[10px] text-neutral-500 font-bold uppercase">{item.scheduled_at}</p>
                   <div className="w-1 h-1 rounded-full bg-neutral-700" />
                   <p className="text-[10px] text-brand-cyan font-black uppercase tracking-tighter">{item.platform}</p>
                </div>
             </div>

             <div className="px-2 py-1 rounded-lg bg-white/5 border border-white/5 text-[9px] font-black text-white uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                {item.status}
             </div>
             
             <button className="p-2 text-neutral-600 hover:text-white">
                <MoreVertical size={16} />
             </button>
          </div>
        ))}
        
        {queue.length === 0 && (
          <div className="py-10 text-center border-2 border-dashed border-white/5 rounded-3xl">
             <Calendar className="w-8 h-8 text-neutral-700 mx-auto mb-3" />
             <p className="text-sm text-neutral-500 font-medium">No items scheduled</p>
          </div>
        )}
      </div>
    </div>
  );
}
