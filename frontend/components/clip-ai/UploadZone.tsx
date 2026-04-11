"use client";

import * as React from "react";
import { Upload, Link as LinkIcon, Zap, Check } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  onAnalyze: (data: { file?: File; url?: string; mode: string }) => void;
  isLoading?: boolean;
}

export function UploadZone({ onAnalyze, isLoading }: UploadZoneProps) {
  const [dragActive, setDragActive] = React.useState(false);
  const [file, setFile] = React.useState<File | null>(null);
  const [url, setUrl] = React.useState("");
  const [mode, setMode] = React.useState<"quick" | "deep">("quick");

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-2">
         <h2 className="text-3xl font-manrope font-[900] text-white">Upload Video</h2>
         <p className="text-neutral-500 font-medium">Transform your long content into viral clips in seconds</p>
      </div>

      <div className="space-y-8">
        {/* Drop Zone */}
        <div 
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className={cn(
            "relative border-2 border-dashed rounded-[40px] p-12 transition-all group flex flex-col items-center justify-center text-center",
            dragActive ? "border-primary bg-primary/5" : "border-white/10 hover:border-white/20 bg-white/5",
            file && "border-success/50 bg-success/5"
          )}
        >
          <input 
            type="file" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
            onChange={handleChange}
            accept="video/*"
          />
          
          <div className="w-20 h-20 rounded-[32px] bg-gradient-ai flex items-center justify-center mb-6 shadow-glow group-hover:scale-110 transition-transform">
            {file ? <Check className="text-white w-10 h-10" /> : <Upload className="text-white w-10 h-10" />}
          </div>
          
          {file ? (
            <div className="space-y-1">
               <p className="text-white font-bold">{file.name}</p>
               <p className="text-neutral-500 text-xs">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xl font-manrope font-bold text-white">Drag & drop your video here</p>
              <p className="text-neutral-500 text-sm">or click to browse from your device</p>
              <div className="pt-4 flex items-center justify-center gap-4 text-[10px] font-black text-neutral-600 uppercase tracking-widest leading-none">
                 <span>MP4</span>
                 <div className="w-1 h-1 rounded-full bg-neutral-800" />
                 <span>MOV</span>
                 <div className="w-1 h-1 rounded-full bg-neutral-800" />
                 <span>AVI</span>
                 <div className="w-1 h-1 rounded-full bg-neutral-800" />
                 <span>MKV</span>
              </div>
            </div>
          )}
        </div>

        {/* URL Input */}
        <div className="relative group">
           <div className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-primary transition-colors">
              <LinkIcon size={18} />
           </div>
           <input 
             type="text"
             value={url}
             onChange={(e) => setUrl(e.target.value)}
             placeholder="OR paste a YouTube URL"
             className="w-full h-16 bg-white/5 border border-white/5 rounded-2xl pl-14 pr-6 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-primary/50 transition-all"
           />
        </div>

        {/* Mode Selector */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {[
             { id: 'quick', title: 'Quick Analysis', desc: 'Results in ~1 min. Ideal for short content.', icon: Zap },
             { id: 'deep', title: 'Deep Analysis', desc: 'Results in ~5 min. Most accurate scoring.', icon: BarChart3 }
           ].map((m) => (
             <div 
               key={m.id}
               onClick={() => setMode(m.id as any)}
               className={cn(
                 "p-5 rounded-3xl border cursor-pointer transition-all",
                 mode === m.id ? "bg-primary/10 border-primary/50" : "bg-white/5 border-white/5 hover:border-white/10"
               )}
             >
                <div className="flex items-center gap-4">
                   <div className={cn(
                     "w-10 h-10 rounded-xl flex items-center justify-center",
                     mode === m.id ? "bg-primary text-white" : "bg-white/5 text-neutral-500"
                   )}>
                      <m.icon size={20} />
                   </div>
                   <div>
                      <h4 className="font-bold text-white text-sm">{m.title}</h4>
                      <p className="text-[10px] text-neutral-500 font-medium">{m.desc}</p>
                   </div>
                   <div className="ml-auto">
                      <div className={cn(
                        "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                        mode === m.id ? "border-primary bg-primary" : "border-neutral-800"
                      )}>
                        {mode === m.id && <Check size={12} className="text-white" />}
                      </div>
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Action */}
        <Button 
          onClick={() => onAnalyze({ file: file || undefined, url: url || undefined, mode })}
          disabled={(!file && !url) || isLoading}
          className="w-full h-16 rounded-[24px] shadow-glow text-xs font-black uppercase tracking-widest gap-2"
        >
          {isLoading ? "Starting..." : "Analyze Video"}
          {!isLoading && <Zap size={18} className="fill-current" />}
        </Button>
      </div>
    </div>
  );
}

function BarChart3({ size, className }: { size?: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>
    </svg>
  );
}
