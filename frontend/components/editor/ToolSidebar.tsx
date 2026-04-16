"use client";

import * as React from "react";
import { Type, Music, LayoutTemplate, Download, Captions } from "lucide-react";
import { LabelsTab } from "./LabelsTab";
import { CaptionTab } from "./CaptionTab";
import { ExportTab } from "./ExportTab";

export function ToolSidebar() {
  const [activeTab, setActiveTab] = React.useState("Labels");

  const tabs = [
    { id: "Labels", icon: Type },
    { id: "Captions", icon: Captions },
    { id: "Audio", icon: Music },
    { id: "Export", icon: Download },
  ];

  return (
    <>
      <div className="flex items-center justify-between px-1 pt-4 border-b border-neutral-800/60 bg-[#0A0D14]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1.5 px-3 py-3 relative outline-none transition-colors ${
              activeTab === tab.id ? "text-brand-blue" : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="text-[9px] font-bold uppercase tracking-wider">{tab.id}</span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-2 right-2 h-[3px] bg-brand-blue rounded-t-full shadow-glow-cyan" />
            )}
          </button>
        ))}
      </div>
      
      <div className="p-5 flex-1 overflow-y-auto custom-scrollbar">
        {activeTab === "Labels" && <LabelsTab />}
        {activeTab === "Captions" && <CaptionTab />}
        {activeTab === "Export" && <ExportTab />}
        
        {activeTab === "Audio" && (
          <div className="text-center py-12 animate-in fade-in duration-300">
             <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-neutral-800">
               <Music className="w-8 h-8 text-neutral-600" />
             </div>
             <p className="text-sm font-bold text-white mb-1">Audio Tracks</p>
             <p className="text-xs text-neutral-500 px-4">Upload or select music</p>
          </div>
        )}
      </div>
    </>
  );
}
