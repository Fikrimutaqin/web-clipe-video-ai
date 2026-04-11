import { Zap, Edit, Send, Crown } from "lucide-react";
import { Card } from "../ui/Card";

export function QuickActions() {
  const actions = [
    {
      title: "New Clip with AI",
      desc: "Magic automation",
      icon: Zap,
      color: "bg-primary",
      shadow: "shadow-primary/20"
    },
    {
      title: "Open Editor",
      desc: "Fine-tune manually",
      icon: Edit,
      color: "bg-brand-cyan",
      shadow: "shadow-brand-cyan/20"
    },
    {
      title: "Publish Now",
      desc: "Scale your reach",
      icon: Send,
      color: "bg-success",
      shadow: "shadow-success/20"
    },
    {
      title: "Upgrade Plan",
      desc: "Unlimited storage",
      icon: Crown,
      color: "bg-warning",
      shadow: "shadow-warning/20"
    }
  ];

  return (
    <div className="space-y-6">
      <h3 className="font-manrope font-[800] text-xl text-white">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action) => (
          <Card 
            key={action.title} 
            className="p-5 bg-white/5 border-white/5 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className={`w-10 h-10 rounded-2xl ${action.color} ${action.shadow} shadow-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
               <action.icon size={20} className="text-white" />
            </div>
            <h4 className="text-sm font-black text-white leading-tight">{action.title}</h4>
            <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-tight mt-1">{action.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
