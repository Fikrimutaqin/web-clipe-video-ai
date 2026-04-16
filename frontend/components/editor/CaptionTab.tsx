"use client";

import * as React from "react";
import { useEditorStore } from "@/stores/editorStore";
import { Wand2, Check, Trash2 } from "lucide-react";

const STYLES = ["Bold", "Minimal", "Neon", "Newspaper"];

export function CaptionTab() {
  const setCaptions = useEditorStore(state => state.setCaptions);
  const captions = useEditorStore(state => state.captions);
  const captionStyle = useEditorStore(state => state.captionStyle);
  const setCaptionStyle = useEditorStore(state => state.setCaptionStyle);
  const captionColor = useEditorStore(state => state.captionColor);
  const setCaptionColor = useEditorStore(state => state.setCaptionColor);
  const captionFontSize = useEditorStore(state => state.captionFontSize);
  const setCaptionFontSize = useEditorStore(state => state.setCaptionFontSize);
  const deleteCaptionSegment = useEditorStore(state => state.deleteCaptionSegment);
  const updateCaptionSegment = useEditorStore(state => state.updateCaptionSegment);
  const sourceYoutubeUrl = useEditorStore(state => state.sourceYoutubeUrl);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [isApplied, setIsApplied] = React.useState(false);

  const handleApply = () => {
     setIsApplied(true);
     setTimeout(() => setIsApplied(false), 2000);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    if (sourceYoutubeUrl) {
       try {
          const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
          const res = await fetch(`${baseUrl}/api/v1/videos/captions?url=${encodeURIComponent(sourceYoutubeUrl)}`);
          if (res.ok) {
             const data = await res.json();
             if (data.captions && data.captions.length > 0) {
                 setCaptions(data.captions);
                 setIsGenerating(false);
                 return;
             }
          }
       } catch (e) {
          console.error("Failed to fetch youtube auto subs", e);
       }
    }

    // Simulate API call fallback
    setTimeout(() => {
       setCaptions([
         { id: "1", word: "Watch", startSec: 0.5, endSec: 1.0 },
         { id: "2", word: "till", startSec: 1.0, endSec: 1.5 },
         { id: "3", word: "the", startSec: 1.5, endSec: 1.8 },
         { id: "4", word: "end", startSec: 1.8, endSec: 2.5 },
         { id: "5", word: "for", startSec: 2.5, endSec: 3.0 },
         { id: "6", word: "a", startSec: 3.0, endSec: 3.3 },
         { id: "7", word: "surprise!", startSec: 3.3, endSec: 4.5 },
       ]);
       setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">Automated Captions</h3>
      
      {!captions.length ? (
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-4 bg-brand-indigo/10 border border-brand-indigo/30 hover:bg-brand-indigo/20 text-brand-indigo font-bold rounded-xl transition-all shadow-[0_0_20px_-5px_#6366F1] flex items-center justify-center gap-2"
        >
          {isGenerating ? <div className="animate-spin w-4 h-4 border-2 border-brand-indigo border-t-transparent rounded-full" /> : <Wand2 className="w-4 h-4" />}
          {isGenerating ? "Analyzing Speech..." : "Generate Captions"}
        </button>
      ) : (
        <div className="space-y-6">
           <div>
             <p className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 mb-3">Templates</p>
             <div className="grid grid-cols-2 gap-3">
               {STYLES.map(style => (
                 <div 
                   key={style}
                   onClick={() => setCaptionStyle(style)}
                   className={`aspect-[4/3] rounded-xl border flex items-center justify-center cursor-pointer transition-all ${
                     captionStyle === style ? "bg-brand-indigo/20 border-brand-indigo ring-1 ring-brand-indigo" : "bg-[#05070A] border-neutral-800 hover:border-neutral-600"
                   }`}
                 >
                    <span className={`text-sm tracking-tight ${
                      style === 'Bold' ? 'font-black uppercase text-brand-cyan' :
                      style === 'Minimal' ? 'font-mono text-neutral-300' :
                      style === 'Neon' ? 'font-bold text-[#F0F] drop-shadow-[0_0_8px_#F0F]' :
                      'font-serif italic text-white bg-black/80 px-2'
                    }`}>{style}</span>
                 </div>
               ))}
              </div>
           </div>

           <div>
             <p className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 mb-3">Settings</p>
             <div className="grid grid-cols-2 gap-3 mb-6">
               <div className="flex flex-col gap-2">
                 <label className="text-[10px] font-bold text-neutral-500 uppercase">Color</label>
                 <div className="flex items-center gap-2 bg-[#05070A] border border-neutral-800 rounded-lg p-2">
                   <input
                     type="color"
                     value={captionColor}
                     onChange={(e) => setCaptionColor(e.target.value)}
                     className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 p-0"
                   />
                   <span className="text-xs font-mono">{captionColor}</span>
                 </div>
               </div>
               <div className="flex flex-col gap-2">
                 <label className="text-[10px] font-bold text-neutral-500 uppercase">Size</label>
                 <div className="flex items-center gap-2 bg-[#05070A] border border-neutral-800 rounded-lg p-2">
                   <input
                     type="number"
                     value={captionFontSize}
                     onChange={(e) => setCaptionFontSize(Number(e.target.value))}
                     className="w-full bg-transparent border-none outline-none text-xs text-white"
                     min="12"
                     max="120"
                   />
                   <span className="text-xs text-neutral-500">px</span>
                 </div>
               </div>
             </div>
           </div>

           <div>
              <div className="flex items-center justify-between mb-3">
                 <p className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Segments</p>
              </div>
              <div className="space-y-2 max-h-[250px] overflow-y-auto custom-scrollbar pr-2 pb-2">
                 {captions.map((cap) => (
                    <div key={cap.id} className="group bg-[#05070A] border border-neutral-800 rounded-lg p-3 flex flex-col gap-2 relative">
                       <div className="flex justify-between items-center opacity-50">
                         <span className="text-[10px] font-mono font-bold text-brand-indigo">{cap.startSec.toFixed(1)}s - {cap.endSec.toFixed(1)}s</span>
                       </div>
                       <input 
                         className="bg-transparent border-none outline-none text-sm font-bold text-white w-full pr-8"
                         value={cap.word}
                         onChange={(e) => updateCaptionSegment(cap.id, e.target.value)}
                       />
                       <button
                         onClick={() => deleteCaptionSegment(cap.id)}
                         className="absolute right-3 top-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-500/10 text-red-500 rounded-lg"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                    </div>
                 ))}
              </div>
               <button 
                  onClick={handleApply}
                  className={`w-full py-4 mt-6 ${isApplied ? 'bg-success border-success text-black' : 'bg-success/10 border border-success/30 text-success hover:bg-success/20 hover:border-success/50'} font-bold rounded-xl transition-all shadow-[0_0_15px_-5px_#10B981] flex items-center justify-center gap-2`}
               >
                  {isApplied ? <Check className="w-5 h-5 text-black" /> : null}
                  {isApplied ? "Applied!" : "Apply to Timeline"}
               </button>
            </div>
         </div>
      )}
    </div>
  );
}
