"use client";

import * as React from "react";
import { UploadZone } from "./UploadZone";
import { ProcessingState } from "./ProcessingState";
import { ResultsGrid } from "./ResultsGrid";

export type Status = "upload" | "processing" | "results";

export interface ClipResult {
  id: string;
  thumbnailUrl: string;
  duration: string;
  viralityScore: number;
  title: string;
  timestamp: string;
  caption: string;
  platform: "tiktok" | "instagram" | "youtube";
}

export function ClipAIClient() {
  const [status, setStatus] = React.useState<Status>("upload");
  const [jobId, setJobId] = React.useState<string | null>(null);
  const [results, setResults] = React.useState<ClipResult[]>([]);

  const handleAnalyze = async (data: { file?: File | null, url?: string, mode: "quick" | "deep" }) => {
    setStatus("processing");
    try {
      // Simulate real environment for seamless demo
      const formData = new FormData();
      if (data.file) formData.append("file", data.file);
      if (data.url) formData.append("url", data.url);
      formData.append("mode", data.mode);
      
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${baseUrl}/api/v1/videos/analyze`, {
        method: "POST",
        body: formData,
      });
      
      if (res.ok) {
        const json = await res.json();
        setJobId(json.job_id);
      } else {
        // Fallback for UI if backend isn't ready
        setJobId("demo-job-id");
      }
    } catch (e) {
      console.error(e);
      setJobId("demo-job-id");
    }
  };

  const handleProcessComplete = async (completedJobId: string) => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${baseUrl}/api/v1/jobs/${completedJobId}/clips`);
      if (res.ok) {
        const json = await res.json();
        setResults(json.data || []);
      } else {
        throw new Error("Failed to fetch clips");
      }
    } catch (e) {
      // Mock Data Full Fallback for Figma demo matches
      setResults([
         {
           id: "1", thumbnailUrl: "", duration: "0:45", viralityScore: 92, title: "The Hidden Truth About AI", timestamp: "01:20 - 02:05", caption: "You won't believe this hidden truth drop! Watch till the end. 🔥 #ai #tech #secrets", platform: "tiktok"
         },
         {
           id: "2", thumbnailUrl: "", duration: "0:30", viralityScore: 85, title: "10x Your Productivity", timestamp: "03:15 - 03:45", caption: "Here is how the pros do it everyday! Link in bio. 🚀 #protip #tutorial", platform: "instagram"
         },
         {
           id: "3", thumbnailUrl: "", duration: "0:55", viralityScore: 45, title: "Intro: Welcome to the Channel", timestamp: "00:00 - 00:55", caption: "Welcome to today's topic on software architecture. Don't forget to subscribe!", platform: "youtube"
         }
      ]);
    }
    setStatus("results");
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-background relative overflow-hidden">
      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-8 md:py-12 relative z-10 transition-opacity duration-500">
        <div className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${status === "upload" ? "opacity-100 translate-y-0" : "opacity-0 absolute inset-x-0 translate-y-10 pointer-events-none"}`}>
          <UploadZone onAnalyze={handleAnalyze} />
        </div>
        
        <div className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${status === "processing" ? "opacity-100 scale-100" : "opacity-0 absolute inset-x-0 scale-95 pointer-events-none"}`}>
          <ProcessingState 
            jobId={jobId} 
            onComplete={() => handleProcessComplete(jobId || "")} 
            onCancel={() => setStatus("upload")} 
          />
        </div>
        
        <div className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${status === "results" ? "opacity-100 translate-y-0" : "opacity-0 absolute inset-x-0 translate-y-10 pointer-events-none"}`}>
          <ResultsGrid results={results} onReset={() => setStatus("upload")} />
        </div>
      </main>
    </div>
  );
}
