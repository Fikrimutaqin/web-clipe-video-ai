import { 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  Type, 
  Music, 
  Video, 
  Sparkles,
  Maximize2,
  ZoomIn,
  Search,
  ChevronRight
} from "lucide-react";
import { Button } from "../ui/Button";

export function PreviewPlayer() {
  return (
    <div className="flex-1 bg-black/40 flex flex-col relative overflow-hidden">
      {/* Canvas Area */}
      <div className="flex-1 relative flex items-center justify-center p-8">
         <div className="aspect-[9/16] h-full relative group shadow-[0_0_100px_-20px_rgba(0,0,0,0.8)]">
            <img 
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover rounded-lg border border-white/10"
              alt="Video Preview"
            />
            {/* AI Text Overlay */}
            <div className="absolute inset-x-0 bottom-[15%] px-6 text-center">
               <h3 className="font-manrope font-extrabold text-2xl text-primary leading-tight [text-shadow:0_4px_8px_rgba(0,0,0,0.5)]">
                 CRAFTING THE FUTURE OF DIGITAL CONTENT
               </h3>
            </div>
            
            <div className="absolute top-4 right-4">
               <div className="px-3 py-1.5 rounded-full bg-error flex items-center gap-2 shadow-xl">
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">Live AI</span>
               </div>
            </div>

            {/* Playback Controls Overlay (Center) */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <button className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:scale-110 transition-transform">
                  <Play size={24} fill="currentColor" />
               </button>
            </div>
         </div>
      </div>

      {/* Floating Canvas Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 rounded-2xl bg-background-sidebar/80 backdrop-blur-xl border border-white/5 flex items-center gap-6 shadow-2xl">
         <Button variant="ghost" size="icon" className="w-8 h-8 text-neutral-400 hover:text-white"><RotateCcw size={16} /></Button>
         <Button variant="ghost" size="icon" className="w-8 h-8 text-neutral-400 hover:text-white"><ZoomIn size={16} /></Button>
         <Button variant="ghost" size="icon" className="w-8 h-8 text-neutral-400 hover:text-white transition-colors hover:text-primary"><Search size={16} /></Button>
         <div className="w-px h-6 bg-neutral-800" />
         <Button variant="ghost" size="icon" className="w-8 h-8 text-neutral-400 hover:text-white"><Maximize2 size={16} /></Button>
      </div>
    </div>
  );
}

export function EditorTimeline() {
  return (
    <div className="h-64 border-t border-neutral-800 bg-background-sidebar flex flex-col sticky bottom-0 z-30">
       <div className="h-10 border-b border-neutral-800 flex items-center justify-between px-6">
          <div className="flex items-center gap-4 text-xs font-bold text-neutral-500 font-manrope">
            <span className="text-white">00:00:12:45</span>
            <span className="text-neutral-700">/</span>
            <span>00:01:30:00</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-32 h-1 bg-neutral-800 rounded-full overflow-hidden">
               <div className="h-full bg-primary w-2/3 shadow-glow" />
            </div>
            <button className="p-1 hover:text-white transition-colors"><Search size={14} /></button>
          </div>
       </div>

       <div className="flex-1 flex flex-col overflow-hidden">
          {/* Timeline Tracks */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto">
             <div className="flex gap-4">
                <div className="w-20 text-[10px] font-bold text-neutral-600 uppercase pt-2">Captions</div>
                <div className="flex-1 h-8 bg-primary/20 border border-primary/30 rounded-lg flex items-center px-4 gap-4 relative">
                   <div className="h-full w-px bg-white/20 absolute left-1/3" />
                   <div className="h-full w-px bg-white/20 absolute left-2/3" />
                   <span className="text-[10px] text-white font-bold truncate">Crafting...</span>
                   <span className="text-[10px] text-white font-bold truncate italic">the future...</span>
                </div>
             </div>
             
             <div className="flex gap-4">
                <div className="w-20 text-[10px] font-bold text-neutral-600 uppercase pt-2">Video</div>
                <div className="flex-1 h-12 bg-white/5 border border-white/10 rounded-lg overflow-hidden flex">
                   <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=200" className="w-20 h-full object-cover grayscale opacity-50" alt="Video track" />
                   <div className="flex-1 p-2 flex items-center justify-between">
                     <span className="text-[10px] text-neutral-500 font-medium">Marketing_Clip_Main_01.mp4</span>
                     <Sparkles size={14} className="text-primary animate-pulse" />
                   </div>
                </div>
             </div>

             <div className="flex gap-4">
                <div className="w-20 text-[10px] font-bold text-neutral-600 uppercase pt-2">Audio</div>
                <div className="flex-1 h-8 bg-indigo-500/20 border border-indigo-500/30 rounded-lg flex items-center px-4 relative">
                   <div className="w-full h-4 bg-[url('https://www.free-icon-rainbow.com/i/icon_01869/icon_018690_256.png')] opacity-20 bg-repeat-x" />
                   <span className="absolute left-4 text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Synth_Wave_Evolution.wav</span>
                </div>
             </div>
          </div>
       </div>

       {/* Floating AI Assistant Box */}
       <div className="absolute right-8 bottom-24 w-80 p-4 rounded-3xl bg-neutral-900 shadow-2xl border border-white/5 z-50 group hover:border-primary/50 transition-all cursor-pointer">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded-2xl bg-gradient-ai flex items-center justify-center shadow-glow">
                <Sparkles className="text-white fill-current animate-pulse" />
             </div>
             <div className="flex-1">
                <p className="text-xs font-bold text-white mb-1">AI Assistant Active</p>
                <p className="text-[10px] text-neutral-500">Suggesting caption layouts based on rhythm...</p>
             </div>
             <ChevronRight className="text-neutral-700 group-hover:text-primary transition-colors" />
          </div>
       </div>
    </div>
  );
}
