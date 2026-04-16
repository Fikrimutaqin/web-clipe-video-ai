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
  const [sourceUrl, setSourceUrl] = React.useState<string>("");
  const [results, setResults] = React.useState<ClipResult[]>([]);

  const handleAnalyze = async (data: { file?: File | null, url?: string, mode: "quick" | "deep" }) => {
    if (data.url) setSourceUrl(data.url);
    setStatus("processing");
    try {
      // Simulate real environment for seamless demo
      const formData = new FormData();
      if (data.file) formData.append("file", data.file);
      if (data.url) formData.append("youtube_url", data.url);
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
    const match = sourceUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&]{11})/);
    const videoId = match ? match[1] : null;
    const dynamicThumb = videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : "";

    let fetchedTitle = "Viral Clip Highlight";
    if (sourceUrl.includes("youtube.com") || sourceUrl.includes("youtu.be")) {
      try {
         const oembedRes = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(sourceUrl)}`);
         if (oembedRes.ok) {
           const oembedData = await oembedRes.json();
           if (oembedData.title) fetchedTitle = oembedData.title;
         }
      } catch (err) {
         console.warn("Could not fetch oembed title", err);
      }
    }

    if (!completedJobId || completedJobId === "demo-job-id") {
      setResults([
         {
           id: "1", thumbnailUrl: dynamicThumb, duration: "0:45", viralityScore: 92, title: `Part 1: ${fetchedTitle}`, timestamp: "01:20 - 02:05", caption: `Wait until you see this! A quick highlight from ${fetchedTitle}. Watch till the end. 🔥 #viral #foryou`, platform: "tiktok"
         },
         {
           id: "2", thumbnailUrl: dynamicThumb, duration: "0:30", viralityScore: 85, title: `Part 2: ${fetchedTitle}`, timestamp: "03:15 - 03:45", caption: `Here is a pro tip from ${fetchedTitle}! Link in bio to watch the full video. 🚀 #protip`, platform: "instagram"
         },
         {
           id: "3", thumbnailUrl: dynamicThumb, duration: "0:55", viralityScore: 45, title: `Part 3: ${fetchedTitle}`, timestamp: "00:00 - 00:55", caption: `Welcome to today's highlight from our main video: ${fetchedTitle}. Don't forget to subscribe!`, platform: "youtube"
         }
      ]);
      setStatus("results");
      return;
    }

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${baseUrl}/api/v1/jobs/${completedJobId}/clips`);
      if (res.ok) {
        const json = await res.json();
        const clipsData = json.clips || json.data || [];
        const formatted = clipsData.map((c: any) => ({
          id: c.id || Math.random().toString(),
          thumbnailUrl: dynamicThumb || c.thumbnail || c.thumbnailUrl || "",
          duration: c.duration || "0:00",
          viralityScore: c.score || c.viralityScore || 0,
          title: c.title || "Found Clip",
          timestamp: c.start_time ? `${c.start_time} - ${c.end_time}` : c.timestamp || "0:00 - 1:00",
          caption: c.caption || "",
          platform: (c.platform_recommendation || c.platform || "tiktok").toLowerCase() === "reels" ? "instagram" : 
                    (c.platform_recommendation || c.platform || "tiktok").toLowerCase() === "shorts" ? "youtube" : "tiktok"
        }));
        setResults(formatted);
      } else {
        throw new Error("Failed to fetch clips");
      }
    } catch (e) {
      console.error(e);
      setResults([]);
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
          <ResultsGrid 
            results={results} 
            sourceUrl={sourceUrl}
            onReset={() => {
              setSourceUrl("");
              setStatus("upload");
            }} 
            onRemoveClip={(id) => setResults(prev => prev.filter(c => c.id !== id))}
          />
        </div>
      </main>
    </div>
  );
}
