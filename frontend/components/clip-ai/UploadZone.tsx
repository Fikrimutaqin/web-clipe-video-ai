"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { UploadCloud, Youtube, Zap, BrainCircuit, FileVideo } from "lucide-react";

interface Props {
  onAnalyze: (data: { file?: File | null, url?: string, mode: "quick" | "deep" }) => void;
}

export function UploadZone({ onAnalyze }: Props) {
  const [file, setFile] = React.useState<File | null>(null);
  const [url, setUrl] = React.useState("");
  const [mode, setMode] = React.useState<"quick" | "deep">("quick");
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setIsDragging(true);
    else if (e.type === "dragleave") setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setUrl("");
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto mt-4">
      <div className="text-center space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold font-manrope text-white tracking-tight">Generate Clips with AI</h1>
        <p className="text-neutral-400 text-lg">Upload your source video or provide a YouTube link to get started.</p>
      </div>

      <Card className="p-8 md:p-10 border-neutral-800">
        {/* Drag & Drop Zone */}
        <div 
          className={`relative border-2 border-dashed rounded-[2rem] p-12 text-center transition-all duration-300 flex flex-col items-center justify-center cursor-pointer ${
            isDragging ? "border-brand-blue bg-brand-blue/5 scale-[1.01]" : 
            file ? "border-success bg-success/5" : "border-neutral-700 hover:border-neutral-500 hover:bg-neutral-900/80 bg-neutral-900/40"
          }`}
          onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
          onClick={() => document.getElementById('file-upload')?.click()}
        >
          <input 
            type="file" id="file-upload" className="hidden" 
            accept=".mp4,.mov,.avi,.mkv" 
            onChange={e => {
               if (e.target.files?.[0]) {
                 setFile(e.target.files[0]);
                 setUrl("");
               }
            }}
          />
          {file ? (
             <div className="flex flex-col items-center">
               <div className="p-5 bg-success/10 text-success rounded-full mb-4 shadow-[0_0_20px_-5px_#10B981]">
                 <FileVideo className="w-10 h-10" />
               </div>
               <p className="text-xl font-bold text-white mb-2">{file.name}</p>
               <p className="text-sm text-success font-bold uppercase tracking-widest">Ready for analysis</p>
             </div>
          ) : (
            <div className="flex flex-col items-center outline-none">
               <div className="p-5 bg-neutral-800 text-neutral-400 rounded-full mb-5">
                 <UploadCloud className="w-10 h-10" />
               </div>
               <p className="text-lg md:text-xl font-bold text-white mb-2">Drag & drop your video here or click to browse</p>
               <p className="text-sm font-medium text-neutral-500">Accepted: MP4, MOV, AVI, MKV — Max size: 10GB</p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-neutral-800" />
          <span className="text-xs font-bold text-neutral-500 shadow-xl uppercase tracking-widest bg-background-surface px-4 py-2 rounded-full border border-neutral-800">OR</span>
          <div className="flex-1 h-px bg-neutral-800" />
        </div>

        {/* YouTube Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Youtube className="w-6 h-6 text-brand-blue" />
          </div>
          <input
            type="url"
            placeholder="Paste a YouTube URL"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (e.target.value) setFile(null);
            }}
            disabled={!!file}
            className="w-full bg-neutral-900 border border-neutral-800 hover:border-neutral-600 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl py-4 pl-14 pr-4 font-medium text-white placeholder-neutral-500 outline-none transition-all disabled:opacity-50 disabled:hover:border-neutral-800"
          />
        </div>

        {/* Mode Selector */}
        <div className="mt-10">
          <p className="text-sm font-bold text-neutral-400 mb-4 uppercase tracking-widest">Analysis Mode</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div 
               onClick={() => setMode("quick")}
               className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${mode === "quick" ? "border-brand-blue bg-brand-blue/10 scale-[1.02]" : "border-neutral-800 hover:border-neutral-700 bg-neutral-900/50"}`}
             >
               <div className="flex items-center gap-3 mb-2">
                 <div className={`p-2 rounded-xl ${mode === "quick" ? "bg-brand-blue border-brand-blue" : "bg-neutral-800"}`}>
                   <Zap className={`w-5 h-5 ${mode === "quick" ? "text-white" : "text-neutral-400"}`} />
                 </div>
                 <p className={`font-bold text-lg ${mode === "quick" ? "text-white" : "text-neutral-300"}`}>Quick Analysis</p>
               </div>
               <p className="text-sm text-neutral-400 leading-relaxed pl-[3.25rem]">~1 minute. Extracts highlights quickly using robust models.</p>
             </div>

             <div 
               onClick={() => setMode("deep")}
               className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${mode === "deep" ? "border-brand-indigo bg-brand-indigo/10 scale-[1.02]" : "border-neutral-800 hover:border-neutral-700 bg-neutral-900/50"}`}
             >
               <div className="flex items-center gap-3 mb-2">
                 <div className={`p-2 rounded-xl ${mode === "deep" ? "bg-brand-indigo border-brand-indigo" : "bg-neutral-800"}`}>
                   <BrainCircuit className={`w-5 h-5 ${mode === "deep" ? "text-white" : "text-neutral-400"}`} />
                 </div>
                 <p className={`font-bold text-lg ${mode === "deep" ? "text-white" : "text-neutral-300"}`}>Deep Analysis</p>
               </div>
               <p className="text-sm text-neutral-400 leading-relaxed pl-[3.25rem]">~5 minutes. More accurate, analyzes full visual context.</p>
             </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-10 flex flex-col sm:flex-row justify-end items-center gap-4 pt-8 border-t border-neutral-800">
           <Button 
             variant="primary" 
             size="lg" 
             disabled={!file && !url.trim()}
             onClick={() => onAnalyze({ file, url, mode })}
             className="w-full sm:w-auto px-12 h-14 rounded-xl gap-2 text-base font-bold shadow-glow"
           >
             <WandIcon /> Analyze Video
           </Button>
        </div>
      </Card>
    </div>
  );
}

function WandIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>
  );
}
