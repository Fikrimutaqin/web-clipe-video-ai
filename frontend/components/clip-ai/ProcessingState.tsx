"use client";

import * as React from "react";
import { Upload, Mic, Search, Star, Send, X, Check } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

interface ProcessingStateProps {
  stage: string;
  message: string;
  progress: number;
  onCancel: () => void;
}

const stages = [
  { id: "upload", icon: Upload, label: "Upload" },
  { id: "transcribe", icon: Mic, label: "Transcribe" },
  { id: "detect", icon: Search, label: "Detect" },
  { id: "score", icon: Star, label: "Score" },
  { id: "export", icon: Send, label: "Export" },
];

export function ProcessingState({ stage, message, progress, onCancel }: ProcessingStateProps) {
  const currentStageIndex = stages.findIndex(s => s.id === stage);

  return (
    <div className="max-w-3xl mx-auto py-20 px-4">
      <div className="bg-[#161B2E] border border-white/5 rounded-[40px] p-10 sm:p-16 shadow-2xl relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
           <div 
             className="h-full bg-gradient-ai shadow-glow transition-all duration-500 ease-out"
             style={{ width: `${progress}%` }}
           />
        </div>

        <div className="text-center space-y-8 relative z-10">
           {/* Percentage Card */}
           <div className="inline-flex items-center justify-center w-24 h-24 rounded-[32px] bg-gradient-ai p-px">
              <div className="w-full h-full rounded-[31px] bg-[#161B2E] flex items-center justify-center">
                 <span className="text-3xl font-manrope font-[900] text-white">{progress}%</span>
              </div>
           </div>

           <div className="space-y-2">
              <h3 className="text-2xl font-manrope font-[900] text-white tracking-tight">AI is analyzing your video</h3>
              <p className="text-neutral-500 font-medium">{message}</p>
           </div>

           {/* Progress Line */}
           <div className="relative pt-10 pb-6">
              <div className="absolute top-[68px] left-0 w-full h-px bg-white/5" />
              <div className="flex justify-between relative z-10">
                 {stages.map((s, i) => {
                   const isCompleted = i < currentStageIndex;
                   const isActive = i === currentStageIndex;
                   
                   return (
                     <div key={s.id} className="flex flex-col items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
                          isCompleted ? "bg-success text-white" : 
                          isActive ? "bg-primary text-white shadow-glow scale-110" : 
                          "bg-white/5 text-neutral-600"
                        )}>
                           {isCompleted ? <Check size={18} /> : <s.icon size={18} />}
                        </div>
                        <span className={cn(
                          "text-[9px] font-black uppercase tracking-widest",
                          isActive ? "text-white" : "text-neutral-600"
                        )}>
                          {s.label}
                        </span>
                     </div>
                   );
                 })}
              </div>
           </div>

           <div className="pt-8">
              <Button 
                variant="ghost" 
                onClick={onCancel}
                className="text-neutral-500 hover:text-error hover:bg-error/10 font-bold text-xs uppercase tracking-widest gap-2"
              >
                <X size={16} />
                Cancel Process
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}
