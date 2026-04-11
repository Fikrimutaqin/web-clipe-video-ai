import { 
  Type, 
  Palette, 
  Maximize, 
  Settings2, 
  ChevronDown,
  LayoutGrid,
  Zap
} from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

const sections = [
  { icon: Type, label: "Caption Styles" },
  { icon: Palette, label: "Appearance" },
  { icon: Maximize, label: "Transform" },
  { icon: LayoutGrid, label: "Layout Presets" },
  { icon: Settings2, label: "Advanced" },
];

export function EditorProperties() {
  return (
    <aside className="w-80 h-full border-l border-neutral-800 bg-background-sidebar flex flex-col z-30">
      <div className="h-12 border-b border-neutral-800 flex items-center px-6">
        <h3 className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest">Properties</h3>
      </div>

      <div className="flex-1 overflow-y-auto overflow-hidden custom-scrollbar">
        {sections.map((section, i) => (
          <div key={i} className="border-b border-neutral-800">
             <button className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors group">
                <div className="flex items-center gap-4">
                   <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center text-neutral-400 group-hover:text-primary transition-colors">
                     <section.icon size={16} />
                   </div>
                   <span className="text-sm font-bold text-white font-manrope">{section.label}</span>
                </div>
                <ChevronDown size={14} className="text-neutral-600" />
             </button>
             
             {i === 0 && (
               <div className="px-6 pb-8 space-y-6">
                  {/* Style Presets Grid */}
                  <div className="grid grid-cols-2 gap-3">
                     <div className="p-4 rounded-xl border border-primary bg-primary/10 flex flex-col items-center justify-center gap-2 cursor-pointer relative overflow-hidden group/preset">
                        <div className="absolute inset-0 bg-gradient-ai opacity-0 group-hover/preset:opacity-20 transition-opacity" />
                        <span className="text-xl font-extrabold text-primary font-manrope">Aa</span>
                        <span className="text-[10px] font-bold text-white">Modern</span>
                     </div>
                     <div className="p-4 rounded-xl border border-neutral-800 bg-white/5 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-neutral-600 transition-all group/preset">
                        <span className="text-xl font-extrabold text-white/40 font-serif">Aa</span>
                        <span className="text-[10px] font-bold text-neutral-500">Classic</span>
                     </div>
                  </div>

                  <div className="space-y-3">
                     <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Global Color</span>
                        <div className="w-6 h-6 rounded bg-primary border border-white/20" />
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Letter Spacing</span>
                        <span className="text-[10px] font-bold text-white">2.4px</span>
                     </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 space-y-3">
                     <div className="flex items-center gap-2">
                        <Zap size={12} className="text-primary fill-current" />
                        <span className="text-[10px] font-extrabold text-white tracking-widest uppercase">AI Layout Suggestion</span>
                     </div>
                     <p className="text-[10px] text-neutral-400 leading-relaxed">We suggest using the Center-Bottom alignment with high-opacity shadow for this segment.</p>
                     <Button variant="ghost" className="w-full h-8 text-[10px] font-bold border border-primary/30 hover:bg-primary text-primary hover:text-white transition-all">
                        Apply Suggestion
                     </Button>
                  </div>
               </div>
             )}
          </div>
        ))}
      </div>

      <div className="p-6 border-t border-neutral-800 bg-background-base">
         <Button className="w-full h-12 shadow-glow gap-2">
            Finish & Preview
         </Button>
      </div>
    </aside>
  );
}
