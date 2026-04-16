"use client";

import * as React from "react";
import { useEditorStore } from "@/stores/editorStore";
import { Settings, MousePointer2, AlignLeft, AlignCenter, AlignRight, Bold, Italic, Type as TypeIcon } from "lucide-react";

export function PropertiesPanel() {
  const selectedLayerId = useEditorStore(state => state.selectedLayerId);
  const textLayers = useEditorStore(state => state.textLayers);
  const updateTextLayer = useEditorStore(state => state.updateTextLayer);
  const updateTextLayerStyle = useEditorStore(state => state.updateTextLayerStyle);
  const deleteTextLayer = useEditorStore(state => state.deleteTextLayer);

  const activeLayer = textLayers.find(l => l.id === selectedLayerId);

  if (!activeLayer) {
    return (
      <div className="flex flex-col h-full bg-[#0A0D14] pointer-events-auto">
        <div className="h-16 border-b border-neutral-800/80 px-6 flex items-center gap-3 shrink-0">
          <Settings className="w-5 h-5 text-neutral-400" />
          <h2 className="text-sm font-bold text-white uppercase tracking-widest">Properties</h2>
        </div>
        <div className="h-full flex flex-col items-center justify-center text-center opacity-30 p-6">
          <MousePointer2 className="w-12 h-12 mb-4 text-neutral-400" />
          <p className="text-[10px] font-bold uppercase tracking-widest text-white max-w-[150px] leading-relaxed">Select a layer element to edit properties</p>
        </div>
      </div>
    );
  }

  const { style } = activeLayer;

  return (
    <div className="flex flex-col h-full bg-[#0A0D14] pointer-events-auto">
      <div className="h-16 border-b border-neutral-800/80 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <Settings className="w-5 h-5 text-neutral-400" />
          <h2 className="text-sm font-bold text-white uppercase tracking-widest">Properties</h2>
        </div>
        <button 
          onClick={() => deleteTextLayer(activeLayer.id)}
          className="text-[10px] uppercase tracking-widest font-bold text-error bg-error/10 hover:bg-error/20 px-3 py-1.5 rounded transition-colors"
        >
          Delete
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
        <div className="space-y-6 animate-in fade-in duration-300 pb-10">
          {/* Text Input */}
          <div>
            <label className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest block mb-2">Text Content</label>
            <textarea 
              value={activeLayer.text}
              onChange={e => updateTextLayer(activeLayer.id, { text: e.target.value })}
              className="w-full bg-[#05070A] border border-neutral-800 hover:border-neutral-700 rounded-xl p-3 text-sm font-medium text-white resize-none h-24 focus:border-brand-blue outline-none transition-colors"
            />
          </div>
          
          <div className="h-px w-full bg-neutral-800/50" />

          {/* Typography */}
          <div>
            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-3">Font Options</label>
            <select 
              value={style.fontFamily}
              onChange={e => updateTextLayerStyle(activeLayer.id, { fontFamily: e.target.value })}
              className="w-full bg-[#05070A] border border-neutral-800 rounded-lg p-3 text-sm font-bold text-white outline-none cursor-pointer mb-3"
            >
              <option value="Inter">Inter</option>
              <option value="Montserrat">Montserrat</option>
              <option value="Oswald">Oswald</option>
              <option value="Bebas Neue">Bebas Neue</option>
              <option value="Arial">Arial</option>
            </select>
            
            <div className="flex gap-2">
               <button onClick={() => updateTextLayerStyle(activeLayer.id, { isBold: !style.isBold })} className={`flex-1 flex justify-center py-2.5 rounded-lg border transition-all ${style.isBold ? 'bg-brand-blue/20 border-brand-blue text-brand-blue shadow-inner' : 'bg-[#05070A] border-neutral-800 text-neutral-500 hover:border-neutral-600'}`}><Bold className="w-4 h-4" /></button>
               <button onClick={() => updateTextLayerStyle(activeLayer.id, { isItalic: !style.isItalic })} className={`flex-1 flex justify-center py-2.5 rounded-lg border transition-all ${style.isItalic ? 'bg-brand-blue/20 border-brand-blue text-brand-blue shadow-inner' : 'bg-[#05070A] border-neutral-800 text-neutral-500 hover:border-neutral-600'}`}><Italic className="w-4 h-4" /></button>
               <button onClick={() => updateTextLayerStyle(activeLayer.id, { isUppercase: !style.isUppercase })} className={`flex-1 flex justify-center py-2.5 rounded-lg border transition-all ${style.isUppercase ? 'bg-brand-blue/20 border-brand-blue text-brand-blue shadow-inner' : 'bg-[#05070A] border-neutral-800 text-neutral-500 hover:border-neutral-600'}`}><TypeIcon className="w-4 h-4" /></button>
            </div>
            
            <div className="flex gap-2 mt-2">
               <button onClick={() => updateTextLayerStyle(activeLayer.id, { textAlign: 'left' })} className={`flex-1 flex justify-center py-2.5 rounded-lg border transition-all ${style.textAlign === 'left' ? 'bg-neutral-800 border-neutral-600 text-white' : 'bg-[#05070A] border-neutral-800 text-neutral-500 hover:border-neutral-600'}`}><AlignLeft className="w-4 h-4" /></button>
               <button onClick={() => updateTextLayerStyle(activeLayer.id, { textAlign: 'center' })} className={`flex-1 flex justify-center py-2.5 rounded-lg border transition-all ${style.textAlign === 'center' ? 'bg-neutral-800 border-neutral-600 text-white' : 'bg-[#05070A] border-neutral-800 text-neutral-500 hover:border-neutral-600'}`}><AlignCenter className="w-4 h-4" /></button>
               <button onClick={() => updateTextLayerStyle(activeLayer.id, { textAlign: 'right' })} className={`flex-1 flex justify-center py-2.5 rounded-lg border transition-all ${style.textAlign === 'right' ? 'bg-neutral-800 border-neutral-600 text-white' : 'bg-[#05070A] border-neutral-800 text-neutral-500 hover:border-neutral-600'}`}><AlignRight className="w-4 h-4" /></button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
             <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Text Size</span>
             <div className="flex items-center gap-2">
               <input 
                 type="range" min="12" max="120" value={style.fontSize}
                 onChange={e => updateTextLayerStyle(activeLayer.id, { fontSize: parseInt(e.target.value) })}
                 className="w-24 accent-brand-blue h-1 outline-none"
               />
               <input 
                 type="number" value={style.fontSize} 
                 onChange={e => updateTextLayerStyle(activeLayer.id, { fontSize: parseInt(e.target.value) })}
                 className="w-14 bg-[#05070A] border border-neutral-800 rounded p-1 text-center text-sm font-bold text-white outline-none" 
               />
             </div>
          </div>

          <div className="h-px w-full bg-neutral-800/50" />

          {/* Color Fill */}
          <div>
            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-3">Color Fill</label>
            <div className="flex gap-3 flex-wrap mb-3">
              {['#FFFFFF', '#000000', '#F59E0B', '#EF4444', '#10B981', '#3B82F6', '#22D3EE', '#6366F1'].map(color => (
                <div 
                  key={color} 
                  onClick={() => updateTextLayerStyle(activeLayer.id, { color })}
                  className={`w-7 h-7 rounded-full border-2 cursor-pointer hover:scale-110 transition-all ${style.color === color ? 'border-brand-blue scale-110 shadow-[0_0_10px_#3B82F6]' : 'border-neutral-700 hover:border-white'}`} 
                  style={{ backgroundColor: color }} 
                />
              ))}
            </div>
            <div className="flex items-center gap-2 bg-[#05070A] border border-neutral-800 rounded-lg p-2">
               <div className="w-5 h-5 rounded shadow-inner" style={{ backgroundColor: style.color }} />
               <input 
                 type="text" value={style.color}
                 onChange={e => updateTextLayerStyle(activeLayer.id, { color: e.target.value })}
                 className="bg-transparent border-none text-xs font-mono font-bold text-white w-full outline-none uppercase"
               />
            </div>
          </div>

          <div className="h-px w-full bg-neutral-800/50" />

          {/* Position X/Y */}
          <div>
             <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-3">Position (%)</label>
             <div className="space-y-4">
               <div className="flex items-center gap-3">
                 <span className="text-xs font-bold text-neutral-500 w-4 bg-[#05070A] rounded text-center px-1">X</span>
                 <input type="range" min="0" max="100" value={activeLayer.x} onChange={e => updateTextLayer(activeLayer.id, { x: parseInt(e.target.value) })} className="flex-1 accent-brand-cyan h-1 outline-none" />
                 <span className="text-xs font-mono text-white w-8 text-right">{activeLayer.x}</span>
               </div>
               <div className="flex items-center gap-3">
                 <span className="text-xs font-bold text-neutral-500 w-4 bg-[#05070A] rounded text-center px-1">Y</span>
                 <input type="range" min="0" max="100" value={activeLayer.y} onChange={e => updateTextLayer(activeLayer.id, { y: parseInt(e.target.value) })} className="flex-1 accent-brand-cyan h-1 outline-none" />
                 <span className="text-xs font-mono text-white w-8 text-right">{activeLayer.y}</span>
               </div>
             </div>
          </div>

          <div className="h-px w-full bg-neutral-800/50" />

          {/* Time Limiters */}
          <div className="grid grid-cols-2 gap-3">
             <div className="bg-[#05070A] p-2 rounded-lg border border-neutral-800">
               <label className="text-[9px] font-bold text-neutral-500 uppercase block mb-1">Start (s)</label>
               <input type="number" step="0.1" value={activeLayer.startSec} onChange={e => updateTextLayer(activeLayer.id, { startSec: parseFloat(e.target.value) || 0 })} className="w-full bg-transparent text-sm text-center font-mono font-bold text-white outline-none" />
             </div>
             <div className="bg-[#05070A] p-2 rounded-lg border border-neutral-800">
               <label className="text-[9px] font-bold text-neutral-500 uppercase block mb-1">End (s)</label>
               <input type="number" step="0.1" value={activeLayer.endSec} onChange={e => updateTextLayer(activeLayer.id, { endSec: parseFloat(e.target.value) || 0 })} className="w-full bg-transparent text-sm text-center font-mono font-bold text-white outline-none" />
             </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-2">Entry Animation</label>
            <select 
              value={style.animation}
              onChange={e => updateTextLayerStyle(activeLayer.id, { animation: e.target.value as any })}
              className="w-full bg-[#05070A] border border-neutral-800 rounded-xl p-3 text-sm font-bold text-white outline-none cursor-pointer"
            >
              <option value="None">None</option>
              <option value="Fade In">Fade In</option>
              <option value="Slide Up">Slide Up</option>
              <option value="Pop">Pop</option>
              <option value="Typewriter">Typewriter</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
