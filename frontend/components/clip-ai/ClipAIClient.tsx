"use client";

import * as React from "react";
import { UploadZone } from "@/components/clip-ai/UploadZone";
import { ProcessingState } from "@/components/clip-ai/ProcessingState";
import { ResultsGrid } from "@/components/clip-ai/ResultsGrid";

type AppState = "upload" | "processing" | "results";

export function ClipAIClient() {
  const [state, setState] = React.useState<AppState>("upload");
  const [jobId, setJobId] = React.useState<string | null>(null);
  const [progressData, setProgressData] = React.useState({
    stage: "upload",
    message: "Starting upload...",
    progress: 0
  });
  const [clips, setClips] = React.useState([]);

  const handleAnalyze = async (data: { file?: File; url?: string; mode: string }) => {
    setState("processing");
    setProgressData({ stage: "upload", message: "Connecting to server...", progress: 5 });

    try {
      const formData = new FormData();
      if (data.file) formData.append("file", data.file);
      if (data.url) formData.append("youtube_url", data.url);
      formData.append("mode", data.mode);

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/videos/analyze`, {
        method: "POST",
        body: formData,
      });

      const { job_id } = await response.json();
      setJobId(job_id);

      // Connect to WebSocket
      const ws = new WebSocket(`${process.env.NEXT_PUBLIC_API_URL?.replace("http", "ws")}/ws/jobs/${job_id}`);
      
      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.status === "processing") {
          setProgressData({
            stage: msg.stage,
            message: msg.message,
            progress: msg.progress
          });
        } else if (msg.status === "completed") {
          fetchResults(job_id);
        }
      };

      ws.onerror = (error) => {
        console.error("WebSocket error:", error);
      };

    } catch (error) {
      console.error("Analysis failed:", error);
      setState("upload");
    }
  };

  const fetchResults = async (id: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/jobs/${id}/clips`);
      const data = await res.json();
      setClips(data.clips);
      setState("results");
    } catch (error) {
      console.error("Failed to fetch clips:", error);
    }
  };

  const handleCancel = () => {
    setState("upload");
    setJobId(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-dashboard relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-[#05070A] bg-grid-white opacity-[0.02] pointer-events-none" />
      
      <main className="flex-1 px-4 sm:px-10 py-10 relative z-10 transition-all duration-500">
        {state === "upload" && (
          <UploadZone onAnalyze={handleAnalyze} />
        )}

        {state === "processing" && (
          <ProcessingState 
            stage={progressData.stage}
            message={progressData.message}
            progress={progressData.progress}
            onCancel={handleCancel}
          />
        )}

        {state === "results" && (
          <ResultsGrid clips={clips} />
        )}
      </main>
    </div>
  );
}
