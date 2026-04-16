"use client";

import * as React from "react";
import { useEditorStore } from "@/stores/editorStore";
import { Play, Pause, ZoomIn, ZoomOut, Scissors, Video, Type, Music } from "lucide-react";

export function Timeline() {
  const duration = useEditorStore(state => state.duration) || 15;
  const currentTime = useEditorStore(state => state.currentTime);
  const isPlaying = useEditorStore(state => state.isPlaying);
  const setIsPlaying = useEditorStore(state => state.setIsPlaying);
  const requestSeek = useEditorStore(state => state.requestSeek);

  const textLayers = useEditorStore(state => state.textLayers);
  const captions = useEditorStore(state => state.captions);
  const selectedLayerId = useEditorStore(state => state.selectedLayerId);
  const setSelectedLayerId = useEditorStore(state => state.setSelectedLayerId);

  // Zoom control (simulated via scale)
  const [zoomLevel, setZoomLevel] = React.useState(150); // 150px per second default
  const timelineWidth = duration * zoomLevel; 
  const playheadX = (currentTime / duration) * timelineWidth;

  const rulerRef = React.useRef<HTMLDivElement>(null);

  const handleRulerClick = (e: React.MouseEvent) => {
    if (!rulerRef.current) return;
    const rect = rulerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + rulerRef.current.scrollLeft;
    const newTime = Math.max(0, Math.min(x / zoomLevel, duration));
    requestSeek(newTime);
  };

  const lanes = [
    { id: "video", name: "Main Video", icon: Video },
    { id: "captions", name: "Captions", icon: Type },
    { id: "labels", name: "Text Labels", icon: Type },
    { id: "audio", name: "Audio", icon: Music },
  ];

  return (
    <div className="flex flex-col h-full bg-[#05070A] pointer-events-auto">
       {/* Timeline Toolbar */}
       <div className="h-14 border-b border-neutral-800/80 flex items-center justify-between px-6 shrink-0 bg-[#0A0D14]">
         <div className="flex items-center gap-5">
           <button onClick={() => setIsPlaying(!isPlaying)} className="text-neutral-400 hover:text-white transition-colors">
             {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
           </button>
           <div className="w-px h-6 bg-neutral-800" />
           <button className="text-neutral-400 hover:text-brand-blue transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-neutral-900 px-4 py-2 rounded-lg border border-neutral-800">
             <Scissors className="w-4 h-4" /> Split
           </button>
         </div>
         
         <div className="flex items-center gap-4">
           <button onClick={() => setZoomLevel(Math.max(50, zoomLevel - 20))} className="text-neutral-500 hover:text-white transition-colors p-1"><ZoomOut className="w-4 h-4" /></button>
           <div className="text-xs font-mono text-neutral-500">{zoomLevel}px/s</div>
           <button onClick={() => setZoomLevel(Math.min(300, zoomLevel + 20))} className="text-neutral-500 hover:text-white transition-colors p-1"><ZoomIn className="w-4 h-4" /></button>
         </div>
       </div>

       {/* Timeline Tracks Area */}
       <div className="flex-1 flex relative select-none overflow-hidden">
          {/* Left Fixed Labels */}
          <div className="w-[200px] shrink-0 border-r border-neutral-800 bg-[#0A0D14] flex flex-col pt-8 sticky left-[0px] z-30 shadow-[5px_0_15px_rgba(0,0,0,0.5)]">
            {lanes.map(lane => (
              <div key={lane.id} className="h-[70px] border-b border-neutral-800/40 flex items-center px-5 gap-3 text-neutral-400 bg-[#0A0D14] hover:bg-neutral-900/50 transition-colors cursor-pointer group">
                <div className="p-2 bg-[#05070A] rounded-md border border-neutral-800 group-hover:border-neutral-600 transition-colors">
                  <lane.icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest group-hover:text-white transition-colors">{lane.name}</span>
              </div>
            ))}
          </div>

          {/* Scrollable Tracks Area */}
          <div className="flex-1 relative overflow-x-auto overflow-y-hidden custom-scrollbar" ref={rulerRef}>
             <div className="relative min-w-max h-full" style={{ width: `${Math.max(timelineWidth, 1000)}px` }}>
               
               {/* Time Ruler Top */}
               <div 
                 onClick={handleRulerClick}
                 className="absolute top-0 left-0 right-0 h-8 border-b border-neutral-800 bg-[#05070A]/95 backdrop-blur-md flex items-end overflow-hidden z-20 cursor-pointer hover:bg-brand-blue/5 transition-colors"
               >
                 {[...Array(Math.ceil(duration) + 1)].map((_, i) => (
                   <div key={i} className="absolute bottom-0 border-l border-neutral-600 pl-1 pb-1" style={{ left: `${i * zoomLevel}px` }}>
                     <span className="text-[10px] text-neutral-500 font-mono font-bold">{i}s</span>
                   </div>
                 ))}
               </div>

               {/* Playhead Vertical Line */}
               <div 
                 className="absolute top-0 bottom-0 w-px bg-error z-40 transition-transform duration-75 pointer-events-none shadow-[0_0_10px_#EF4444]"
                 style={{ transform: `translateX(${playheadX}px)` }}
               >
                 <div className="absolute top-0 -translate-x-1/2 w-3.5 h-3.5 bg-error rounded-b-sm flex items-center justify-center">
                    <div className="w-0.5 h-1.5 bg-white/50 rounded-full" />
                 </div>
               </div>

               {/* Tracks Content Containers */}
               <div className="pt-8 flex flex-col w-full relative z-10">
                 
                 {/* Video Track Lane */}
                 <div className="h-[70px] border-b border-neutral-800/20 relative group px-2">
                   <div className="absolute top-2 bottom-2 bg-brand-blue/20 border border-brand-blue/40 rounded-lg flex items-center px-4 overflow-hidden shadow-inner" style={{ left: '0px', width: `${timelineWidth}px` }}>
                      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none mix-blend-overlay" />
                      <span className="text-[10px] font-mono font-bold text-brand-blue">original_video.mp4</span>
                   </div>
                 </div>

                 {/* Captions Track Lane */}
                 <div className="h-[70px] border-b border-neutral-800/20 relative px-2">
                   {captions.map(cap => (
                       <div 
                         key={cap.id} 
                         className="absolute top-4 h-10 bg-brand-indigo/30 border border-brand-indigo/60 rounded-md flex items-center justify-center px-3 hover:bg-brand-indigo/40 cursor-default shadow-inner" 
                         style={{ left: `${cap.startSec * zoomLevel}px`, width: `${Math.max((cap.endSec - cap.startSec) * zoomLevel, 3)}px` }}
                       >
                         <span className="text-[10px] font-bold text-white truncate">{cap.word}</span>
                       </div>
                   ))}
                   {captions.length === 0 && <span className="absolute top-1/2 -translate-y-1/2 left-8 text-[10px] font-bold text-neutral-700 uppercase tracking-widest">No Captions</span>}
                 </div>

                 {/* Labels Track Lane */}
                 <div className="h-[70px] border-b border-neutral-800/20 relative px-2">
                    {textLayers.map(layer => (
                       <div 
                         key={layer.id} 
                         onClick={() => setSelectedLayerId(layer.id)}
                         className={`absolute top-4 h-10 bg-warning/20 border rounded-md flex items-center px-3 cursor-pointer shadow-inner transition-all hover:scale-[1.01] ${selectedLayerId === layer.id ? 'border-warning ring-1 ring-warning bg-warning/40 z-10' : 'border-warning/50 hover:bg-warning/30'}`} 
                         style={{ left: `${layer.startSec * zoomLevel}px`, width: `${Math.max((layer.endSec - layer.startSec) * zoomLevel, 20)}px` }}
                       >
                          <span className="text-[10px] font-bold text-warning truncate">{layer.text || "Empty"}</span>
                       </div>
                    ))}
                 </div>

                 {/* Audio Track Lane */}
                 <div className="h-[70px] border-b border-neutral-800/20 relative px-2">
                    <div className="absolute top-2 bottom-2 left-0 bg-success/10 border border-success/30 rounded-lg flex items-center justify-center overflow-hidden" style={{ width: `${timelineWidth}px` }}>
                      <div className="absolute inset-0 flex items-center gap-0.5 px-2 opacity-30">
                         {[...Array(Math.floor(timelineWidth / 10))].map((_,i) => (
                            <div key={i} className="w-1 bg-success rounded-full shrink-0" style={{ height: `${Math.floor(10 + (Math.sin(i)*50 + 50))}%` }} />
                         ))}
                      </div>
                      <span className="text-[10px] font-mono font-bold text-success z-10 bg-[#05070A]/80 px-2 py-0.5 rounded">Original Audio</span>
                    </div>
                 </div>
               </div>
             </div>
          </div>
       </div>
    </div>
  );
}
