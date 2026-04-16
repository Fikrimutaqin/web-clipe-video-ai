"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { UploadCloud, FileText, Search, Zap, DownloadCloud, Check } from "lucide-react";

interface Props {
  jobId: string | null;
  onComplete: () => void;
  onCancel: () => void;
}

const STAGES = [
  { id: "upload", label: "Upload", icon: UploadCloud, weight: 10 },
  { id: "transcribe", label: "Transcribe", icon: FileText, weight: 20 },
  { id: "detect", label: "Detect", icon: Search, weight: 30 },
  { id: "score", label: "Score", icon: Zap, weight: 25 },
  { id: "export", label: "Export", icon: DownloadCloud, weight: 15 },
];

export function ProcessingState({ jobId, onComplete, onCancel }: Props) {
  const [progress, setProgress] = React.useState(0);
  const [currentStageIdx, setCurrentStageIdx] = React.useState(0);
  
  React.useEffect(() => {
    // In real app, connect to WebSocket: `ws://${process.env.NEXT_PUBLIC_API_URL}/ws/jobs/${jobId}`
    // Since we don't have a real WS connection for this mockup, we simulate progress visually.
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += (Math.random() * 2 + 0.5); // animate chunks
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(onComplete, 600);
      }
      setProgress(currentProgress);
      
      let calcWeight = 0;
      for (let i = 0; i < STAGES.length; i++) {
        calcWeight += STAGES[i].weight;
        if (currentProgress <= calcWeight) {
          setCurrentStageIdx(i);
          break;
        }
      }
    }, 150);

    return () => clearInterval(interval);
  }, [jobId, onComplete]);

  const activeStage = STAGES[currentStageIdx];

  return (
    <div className="max-w-3xl mx-auto space-y-10 mt-10">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold font-manrope text-white animate-pulse">AI is Working its Magic...</h2>
        <p className="text-neutral-400">Please wait while our models analyze your video</p>
      </div>

      <Card className="p-10 md:p-14 border-neutral-800 relative overflow-hidden bg-background-surface">
        {/* Animated Background Mesh Gradient effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-blue/10 via-transparent to-transparent opacity-50 animate-spin-slow pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center">
           {/* Percentage indicator */}
           <div className="text-7xl font-bold font-manrope text-white mb-2 tracking-tighter">{Math.floor(progress)}<span className="text-4xl text-neutral-500">%</span></div>
           <p className="text-brand-cyan font-bold mb-10 text-sm tracking-widest uppercase animate-pulse">
             {currentStageIdx < STAGES.length ? `Analyzing: ${activeStage.label}...` : "Finishing up!"}
           </p>

           {/* Progress Bar Container */}
           <div className="w-full h-4 bg-neutral-900 rounded-full overflow-hidden mb-16 shadow-inner border border-neutral-800">
             {/* Smooth Width transition */}
             <div 
               className="h-full bg-gradient-ai transition-all duration-300 ease-out rounded-full shadow-glow-cyan"
               style={{ width: `${progress}%` }} 
             />
           </div>

           {/* Stage Indicators */}
           <div className="w-full flex justify-between relative px-2 md:px-8">
              {/* Connector line behind stages */}
              <div className="absolute left-[8%] right-[8%] top-[1.15rem] h-1 bg-neutral-800 -translate-y-1/2 z-0 rounded-full" />
              
              {STAGES.map((stage, idx) => {
                const isCompleted = idx < currentStageIdx || progress >= 100;
                const isActive = idx === currentStageIdx && progress < 100;
                
                return (
                  <div key={stage.id} className="relative z-10 flex flex-col items-center gap-3">
                    <div 
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-500 border-[3px] ${
                        isCompleted ? "bg-success border-success text-white shadow-[0_0_20px_-3px_#10B981]" :
                        isActive ? "bg-black border-brand-cyan text-brand-cyan shadow-[0_0_20px_-3px_#22D3EE] scale-110" :
                        "bg-neutral-900 border-neutral-700 text-neutral-600"
                      }`}
                    >
                      {isCompleted ? <Check className="w-5 h-5 md:w-6 md:h-6" /> : <stage.icon className={`w-4 h-4 md:w-5 md:h-5 ${isActive ? 'animate-bounce' : ''}`} />}
                    </div>
                    <span className={`text-[10px] md:text-xs font-bold uppercase tracking-wider absolute -bottom-7 w-max ${
                      isActive ? "text-brand-cyan" : isCompleted ? "text-white" : "text-neutral-600"
                    }`}>
                      {stage.label}
                    </span>
                  </div>
                );
              })}
           </div>
           
           <div className="mt-20 w-full flex justify-center border-t border-neutral-800 pt-8">
             <Button variant="ghost" className="text-neutral-500 hover:text-white hover:bg-neutral-800 gap-2 transition-colors" onClick={onCancel}>
               <XIcon /> Cancel Analysis
             </Button>
           </div>
        </div>
      </Card>
    </div>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  );
}
