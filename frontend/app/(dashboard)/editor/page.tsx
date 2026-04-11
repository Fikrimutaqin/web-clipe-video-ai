"use client";

import { 
  EditorSidebar, 
  PropertiesPanel, 
  EditorTimeline 
} from "@/components/editor/EditorComponents";
import { Button } from "@/components/ui/Button";
import { Search, ZoomIn, RefreshCw, Smartphone } from "lucide-react";

export default function VideoEditorPage() {
  return (
    <div className="flex flex-col h-full bg-[#05070A] overflow-hidden">
      {/* Top Workspace Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <EditorSidebar />

        {/* Center Canvas area */}
        <div className="flex-1 bg-[#090E1A] flex flex-col items-center justify-center p-8 relative overflow-hidden">
           {/* Canvas Background Glow */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full" />
           
           {/* Mobile Video Preview Card */}
           <div className="relative w-[360px] aspect-[9/16] bg-black rounded-[48px] border-4 border-white/10 shadow-huge overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
              
              <div className="absolute top-6 left-6 px-4 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/5 flex items-center gap-3">
                 <span className="text-[10px] font-black text-white">00:12:45:02</span>
              </div>

              <div className="absolute top-6 right-6">
                 <div className="px-3 py-1.5 rounded-full bg-error flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Live AI</span>
                 </div>
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center pointer-events-none">
                 <h2 className="text-3xl font-manrope font-[900] text-white tracking-tighter leading-tight drop-shadow-2xl">
                    <span className="text-primary italic">CRAFTING</span> THE FUTURE OF DIGITAL CONTENT
                 </h2>
              </div>

              {/* Floating Controls beneath video */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-fit px-6 py-4 rounded-full bg-black/40 backdrop-blur-2xl border border-white/10 flex items-center gap-8 shadow-3xl opacity-0 group-hover:opacity-100 transition-all duration-500">
                 <div className="p-2 text-white/40 hover:text-white cursor-pointer"><Smartphone size={18} /></div>
                 <div className="h-4 w-px bg-white/10" />
                 <div className="flex items-center gap-6">
                    <Search size={18} className="text-white/40 hover:text-white cursor-pointer" />
                    <ZoomIn size={18} className="text-white/40 hover:text-white cursor-pointer" />
                 </div>
                 <div className="h-4 w-px bg-white/10" />
                 <div className="p-2 text-white/40 hover:text-white cursor-pointer"><RefreshCw size={18} /></div>
              </div>
           </div>
        </div>

        {/* Right Sidebar */}
        <PropertiesPanel />
      </div>

      {/* Bottom Timeline */}
      <EditorTimeline />
    </div>
  );
}
