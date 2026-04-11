"use client";

import { 
  Type, 
  Music, 
  Layout, 
  Plus, 
  ChevronRight, 
  Undo2, 
  Redo2, 
  Scissors, 
  Copy, 
  Trash2, 
  Search,
  Maximize2,
  ZoomIn,
  RefreshCw,
  MoreHorizontal,
  Sparkles,
  Smartphone
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { cn } from "@/lib/utils";

// --- Editor Sidebar (Left) ---
export function EditorSidebar() {
  return (
    <div className="w-[340px] border-r border-white/5 bg-[#0B0F1C] flex flex-col overflow-hidden">
       <div className="flex border-b border-white/5">
          {["Labels", "Audio", "Templates"].map((tab, i) => (
             <button key={tab} className={cn(
                "flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all relative",
                i === 0 ? "text-white" : "text-neutral-500 hover:text-white"
             )}>
                {tab}
                {i === 0 && <div className="absolute bottom-0 inset-x-0 h-0.5 bg-primary shadow-glow" />}
             </button>
          ))}
       </div>

       <div className="flex-1 overflow-y-auto p-6 space-y-10 custom-scrollbar">
          {/* Caption Styling */}
          <section className="space-y-6">
             <h4 className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em]">Caption Styling</h4>
             <div className="space-y-4">
                <p className="text-xs font-bold text-white">Font Family</p>
                <div className="grid grid-cols-2 gap-3">
                   <Button variant="outline" className="h-12 bg-white/5 border-primary text-white font-black">Manrope</Button>
                   <Button variant="outline" className="h-12 bg-white/5 border-white/5 text-neutral-500">Inter</Button>
                </div>
             </div>
             
             <div className="space-y-4">
                <p className="text-xs font-bold text-white">Typography Presets</p>
                <div className="space-y-3">
                   <Card className="p-4 bg-white/5 border-primary/20 hover:border-primary/50 transition-all cursor-pointer">
                      <p className="text-lg font-black italic text-white uppercase tracking-tighter">The Enigma</p>
                      <p className="text-[9px] text-neutral-500 mt-1 uppercase">Heavy, Italic, Outline 2px</p>
                   </Card>
                   <Card className="p-4 bg-white/5 border-white/5 hover:border-primary/50 transition-all cursor-pointer">
                      <p className="text-lg font-bold text-primary tracking-tight">Clarity Flow</p>
                      <p className="text-[9px] text-neutral-500 mt-1 uppercase">Medium, Primary Blue, Soft Shadow</p>
                   </Card>
                </div>
             </div>
          </section>

          {/* Entrance Animation */}
          <section className="space-y-6 pt-6 border-t border-white/5">
             <h4 className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em]">Entrance Animation</h4>
             <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Plus, label: "Pop Up" },
                  { icon: Layout, label: "Soft Fade" },
                  { icon: Type, label: "Typewriter" },
                ].map((item, i) => (
                  <Card key={item.label} className={cn(
                    "aspect-square flex flex-col items-center justify-center p-2 gap-2 cursor-pointer transition-all",
                    i === 0 ? "bg-primary/10 border-primary" : "bg-white/5 border-white/5 hover:border-white/20"
                  )}>
                     <item.icon size={18} className={i === 0 ? "text-primary" : "text-neutral-500"} />
                     <span className="text-[8px] font-black uppercase tracking-tight text-white">{item.label}</span>
                  </Card>
                ))}
             </div>
          </section>
       </div>
    </div>
  );
}

// --- Properties Panel (Right) ---
export function PropertiesPanel() {
  return (
    <div className="w-[340px] border-l border-white/5 bg-[#0B0F1C] flex flex-col p-8 space-y-10 overflow-y-auto custom-scrollbar">
       <div className="flex justify-between items-center mb-4">
          <h3 className="text-xs font-black text-white uppercase tracking-widest">Properties</h3>
          <X className="w-4 h-4 text-neutral-500 cursor-pointer" />
       </div>

       <Card className="p-4 bg-white/5 border-white/5 flex items-center gap-4 rounded-2xl">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
             <Type size={18} />
          </div>
          <div>
             <p className="text-sm font-bold text-white">Main Caption</p>
             <p className="text-[10px] text-neutral-500 font-medium">Selected Layer</p>
          </div>
       </Card>

       <section className="space-y-6">
          <h4 className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Transform</h4>
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <label className="text-[10px] font-bold text-neutral-500 uppercase">Position X</label>
                <input type="text" value="1080" readOnly className="w-full h-12 bg-white/5 border border-white/5 rounded-xl px-4 text-white text-sm" />
             </div>
             <div className="space-y-2">
                <label className="text-[10px] font-bold text-neutral-500 uppercase">Position Y</label>
                <input type="text" value="1920" readOnly className="w-full h-12 bg-white/5 border border-white/5 rounded-xl px-4 text-white text-sm" />
             </div>
          </div>
          <div className="space-y-4">
             <div className="flex justify-between">
                <label className="text-[10px] font-bold text-neutral-500 uppercase">Opacity</label>
                <span className="text-[10px] font-bold text-white">100%</span>
             </div>
             <div className="h-1 w-full bg-white/10 rounded-full relative">
                <div className="absolute inset-y-0 left-0 w-full bg-primary rounded-full shadow-glow" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary rounded-full" />
             </div>
          </div>
       </section>

       <section className="space-y-6 pt-6 border-t border-white/5">
          <h4 className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Appearance</h4>
          <div className="space-y-4">
             <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-white">Text Color</span>
                <div className="flex items-center gap-3">
                   <span className="text-[10px] font-bold text-neutral-500">#FFFFFF</span>
                   <div className="w-6 h-6 rounded bg-white" />
                </div>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-white">Glow Intensity</span>
                <div className="w-8 h-4 bg-primary rounded-full p-0.5 flex justify-end">
                   <div className="w-3 h-3 bg-white rounded-full" />
                </div>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-white">Text Shadow</span>
                <div className="w-8 h-4 bg-primary rounded-full p-0.5 flex justify-end">
                   <div className="w-3 h-3 bg-white rounded-full" />
                </div>
             </div>
          </div>
       </section>
    </div>
  );
}

// --- Bottom Timeline ---
export function EditorTimeline() {
  return (
    <div className="h-[280px] bg-[#05070A] border-t border-white/5 flex flex-col z-20">
       <div className="h-12 border-b border-white/5 flex items-center justify-between px-6">
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-1">
                <button className="p-1.5 text-neutral-500 hover:text-white"><Undo2 size={16} /></button>
                <button className="p-1.5 text-neutral-500 hover:text-white"><Redo2 size={16} /></button>
             </div>
             <div className="h-4 w-px bg-white/10" />
             <div className="flex items-center gap-1">
                <button className="p-1.5 text-neutral-500 hover:text-white"><Scissors size={16} /></button>
                <button className="p-1.5 text-neutral-500 hover:text-white"><Copy size={16} /></button>
                <button className="p-1.5 text-neutral-500 hover:text-error"><Trash2 size={16} /></button>
             </div>
          </div>
          <div className="text-[10px] font-black text-white uppercase tracking-widest">
             00:00:12:45 <span className="text-neutral-600">/ 00:01:30:00</span>
          </div>
          <div className="flex items-center gap-4">
             <Search size={14} className="text-neutral-500" />
             <div className="w-32 h-1 bg-white/10 rounded-full relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-neutral-400 rounded-full" />
             </div>
             <Maximize2 size={14} className="text-neutral-500" />
          </div>
       </div>

       <div className="flex-1 overflow-hidden flex">
          <div className="w-[120px] border-r border-white/5 flex flex-col text-[10px] font-black text-neutral-600 uppercase tracking-widest">
             <div className="h-10 border-b border-white/5 flex items-center px-4">Captions</div>
             <div className="h-10 border-b border-white/5 flex items-center px-4">Text</div>
             <div className="h-12 border-b border-white/5 flex items-center px-4 bg-primary/5 text-primary">Video</div>
             <div className="h-10 flex items-center px-4">Audio</div>
          </div>

          <div className="flex-1 relative overflow-x-auto custom-scrollbar bg-[rgba(255,255,255,0.01)] bg-grid-white bg-grid-small">
             {/* Playhead */}
             <div className="absolute top-0 bottom-0 left-[200px] w-px bg-primary z-10">
                <div className="absolute top-0 -left-1.5 w-3 h-3 bg-primary transform rotate-45 translate-y-[-50%]" />
             </div>

             {/* Tracks Content */}
             <div className="h-full">
                <div className="h-10 border-b border-white/5 flex items-center gap-1 px-4">
                   <div className="h-6 w-32 bg-primary/20 border border-primary/40 rounded-lg flex items-center px-2 text-[8px] font-bold text-white">Crafting...</div>
                   <div className="h-6 w-48 bg-primary/20 border border-primary/40 rounded-lg flex items-center px-2 text-[8px] font-bold text-white">the future of...</div>
                   <div className="h-6 w-24 bg-primary text-white rounded-lg flex items-center px-2 text-[8px] font-black shadow-glow">digital content</div>
                </div>
                <div className="h-10 border-b border-white/5 flex items-center px-4">
                   <div className="h-6 w-64 bg-orange-500/20 border border-orange-500/40 rounded-lg flex items-center px-2 text-[8px] font-bold text-white ml-64">Overlay Title v1</div>
                </div>
                <div className="h-12 border-b border-white/5 bg-white/5 relative">
                    <div className="absolute inset-y-0 left-4 w-[600px] bg-neutral-800 rounded-lg overflow-hidden flex items-center">
                       <img src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=400" className="h-full aspect-square object-cover" />
                       <div className="px-3 flex-1">
                          <p className="text-[8px] font-bold text-white">Marketing_Clip_Main_01.mp4</p>
                       </div>
                    </div>
                </div>
                <div className="h-10 border-b border-white/5 relative">
                   <div className="absolute inset-y-2 left-10 right-20 bg-primary/10 border border-primary/20 rounded-md flex items-center px-4 opacity-50">
                      <div className="flex gap-0.5 items-end h-full py-1">
                         {[5,8,3,9,4,7,6,10,3].map((h, i) => <div key={i} className="w-1 bg-primary/50" style={{height: h*2}} />)}
                      </div>
                      <span className="text-[8px] font-bold text-primary ml-4">Synth_Arp_Evolution_95bpm.wav</span>
                   </div>
                </div>
             </div>

             {/* AI Insight Box */}
             <div className="absolute bottom-6 right-6 p-4 rounded-3xl glass-morphism border-primary/30 flex items-center gap-4 animate-float shadow-2xl">
                <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center text-white shadow-glow">
                   <Sparkles size={20} />
                </div>
                <div className="pr-4">
                   <p className="text-white font-black text-sm">AI Assistant Active</p>
                   <p className="text-neutral-500 text-[9px] font-medium leading-tight">Suggesting caption layouts based on rhythm...</p>
                </div>
                <ChevronRight size={16} className="text-neutral-600" />
             </div>
          </div>
       </div>
    </div>
  );
}

function X(props: any) {
   return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
   )
}
