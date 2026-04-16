"use client";

import * as React from "react";
import { useEditorStore } from "@/stores/editorStore";
import { Eye, EyeOff, MousePointer2 } from "lucide-react";

export function LabelsTab() {
  const textLayers = useEditorStore(state => state.textLayers);
  const selectedLayerId = useEditorStore(state => state.selectedLayerId);
  const addTextLayer = useEditorStore(state => state.addTextLayer);
  const setSelectedLayerId = useEditorStore(state => state.setSelectedLayerId);
  const toggleLayerVisibility = useEditorStore(state => state.toggleLayerVisibility);

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">Text & Labels</h3>
      <button 
        onClick={() => addTextLayer({ text: "Viral Hook Title!" })}
        className="w-full py-4 bg-brand-blue/10 border border-brand-blue/30 hover:bg-brand-blue/20 hover:border-brand-blue/50 text-brand-blue font-bold rounded-xl transition-all shadow-glow-cyan/20"
      >
        + Add Text Layer
      </button>

      <div className="mt-6 flex flex-col gap-2">
        {textLayers.map(layer => (
          <div 
            key={layer.id}
            onClick={() => setSelectedLayerId(layer.id)}
            className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${
              selectedLayerId === layer.id 
                ? "bg-brand-blue/10 border-brand-blue text-white" 
                : "bg-[#05070A] border-neutral-800 text-neutral-400 hover:border-neutral-600"
            }`}
          >
            <div className="flex items-center gap-3 overflow-hidden">
               <MousePointer2 className="w-4 h-4 shrink-0" />
               <span className="text-sm font-bold truncate">{layer.text || "Empty Layer"}</span>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); toggleLayerVisibility(layer.id); }}
              className="text-neutral-400 hover:text-white transition-colors focus:outline-none p-1"
            >
              {layer.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 text-neutral-600" />}
            </button>
          </div>
        ))}
        {textLayers.length === 0 && (
          <div className="text-center py-10 opacity-40">
             <p className="text-[10px] font-bold uppercase tracking-widest">No Layers Yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
