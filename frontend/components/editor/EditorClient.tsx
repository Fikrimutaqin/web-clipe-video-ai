"use client";

import * as React from "react";
import { useEditorStore } from "@/stores/editorStore";
import { ToolSidebar } from "./ToolSidebar";
import { VideoPreview } from "./VideoPreview";
import { Timeline } from "./Timeline";
import { PropertiesPanel } from "./PropertiesPanel";
import { UploadCloud, Plus, Video, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";

export function EditorClient({ clipId }: { clipId: string }) {
  const setClipId = useEditorStore(state => state.setClipId);
  const videoUrl = useEditorStore(state => state.videoUrl);
  const setVideoUrl = useEditorStore(state => state.setVideoUrl);
  const setDuration = useEditorStore(state => state.setDuration);
  const setVideoDimensions = useEditorStore(state => state.setVideoDimensions);
  const resetEditor = useEditorStore(state => state.resetEditor);
  const inputRef = React.useRef<HTMLInputElement>(null);
  
  const searchParams = useSearchParams();
  const [isInjectingYoutube, setIsInjectingYoutube] = React.useState(false);

  React.useEffect(() => {
    setClipId(clipId);
    
    // Jika user me-routing dari hasil AI Generator
    if (clipId && clipId !== "live-editor-demo") {
       const ytUrl = searchParams.get('ytUrl');
       
       if (ytUrl) {
          useEditorStore.setState({ sourceYoutubeUrl: ytUrl });
          // Resolve yt-dlp ke live mp4 streaming link!
          setIsInjectingYoutube(true);
          const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
          fetch(`${baseUrl}/api/v1/videos/resolve?url=${encodeURIComponent(ytUrl)}`)
            .then(r => r.json())
            .then(data => {
               if (data.stream_url) {
                  setVideoUrl(data.stream_url);
                  setDuration(parseFloat(data.duration) || 60);
               } else {
                  console.error("Resolve error:", data);
                  setVideoUrl("https://www.w3schools.com/html/mov_bbb.mp4");
                  setDuration(15);
               }
            })
            .catch(() => {
               setVideoUrl("https://www.w3schools.com/html/mov_bbb.mp4");
               setDuration(15);
            })
            .finally(() => setIsInjectingYoutube(false));
       } else if (!useEditorStore.getState().videoUrl) {
          // Fallback tanpa ytUrl
          setVideoUrl("https://www.w3schools.com/html/mov_bbb.mp4");
          setDuration(15);
       }
       
       useEditorStore.setState({
           textLayers: [],
           captions: []
       });
    }
  }, [clipId, setClipId, setVideoUrl, setDuration]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoUrl(url);

      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => {
         URL.revokeObjectURL(video.src);
         setDuration(video.duration);
         setVideoDimensions({ width: video.videoWidth, height: video.videoHeight });
      };
      video.src = url;
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-73px)] lg:h-screen w-full bg-[#05070A] overflow-hidden text-neutral-300 pointer-events-auto">
      
      {/* Top Header */}
      <div className="h-16 border-b border-neutral-800 bg-[#0A0D14] flex items-center justify-between px-6 shrink-0 z-20">
         <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-brand-blue/20 border border-brand-blue/30 flex items-center justify-center">
                 <Video className="w-4 h-4 text-brand-blue" />
             </div>
             <span className="font-bold text-white tracking-widest uppercase text-xs hidden sm:block">Clip AI Studio</span>
         </div>
         <button 
            onClick={() => {
              if (window.confirm("Start a new project? This will clear everything!")) {
                 resetEditor();
              }
            }}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-xs font-bold text-white transition-all rounded-lg shadow-sm"
         >
            <Plus className="w-4 h-4" /> New Edit Video
         </button>
      </div>

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {videoUrl ? (
          <>
            {/* Left Panel: Tool Sidebar */}
            <div className="w-[320px] shrink-0 border-r border-neutral-800/80 bg-[#0A0D14] flex flex-col h-full z-10 transition-all shadow-[10px_0_30px_rgba(0,0,0,0.3)]">
              <ToolSidebar />
            </div>

            {/* Center Panel: Preview + Timeline */}
            <div className="flex-1 min-w-0 flex flex-col h-full relative">
              <div className="flex-1 min-h-0 relative p-2 sm:p-4 pb-4 flex items-center justify-center">
                <VideoPreview />
              </div>

              {/* Timeline Area (Slightly Reduced Height for max preview size) */}
              <div className="h-[280px] shrink-0 border-t border-neutral-800/80 bg-[#0A0D14] flex flex-col z-10 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] z-20 relative">
                <Timeline />
              </div>
            </div>

            {/* Right Panel: Properties */}
            <div className="w-[300px] shrink-0 border-l border-neutral-800/80 bg-[#0A0D14] flex flex-col h-full z-10 shadow-[-10px_0_30px_rgba(0,0,0,0.3)]">
              <PropertiesPanel />
            </div>
          </>
        ) : isInjectingYoutube ? (
          <div className="flex-1 flex flex-col items-center justify-center relative p-8">
             <Loader2 className="w-12 h-12 text-brand-blue animate-spin mb-4" />
             <h2 className="text-xl font-bold text-white mb-2">Bypassing YouTube Servers...</h2>
             <p className="text-sm text-neutral-400">Extracting raw mp4 stream for in-browser editing. Please wait.</p>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center relative p-8">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/5 blur-[120px] rounded-full pointer-events-none" />
             <div className="max-w-md w-full bg-[#0A0D14] border border-neutral-800/50 p-8 sm:p-12 rounded-[32px] shadow-2xl text-center relative z-10">
                <div className="w-20 h-20 bg-brand-blue/10 border border-brand-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-6">
                   <UploadCloud className="w-10 h-10 text-brand-blue" />
                </div>
                <h2 className="text-2xl font-[900] text-white tracking-tight mb-3">Drop your video</h2>
                <p className="text-sm font-medium text-neutral-400 mb-8 leading-relaxed">Select an MP4, MOV, or WEBM file from your device to start styling subtitles with ClipAI algorithms.</p>
                
                <input 
                   type="file" 
                   accept="video/mp4,video/mov,video/webm" 
                   className="hidden" 
                   ref={inputRef}
                   onChange={handleFileUpload}
                />
                
                <button 
                  onClick={() => inputRef.current?.click()}
                  className="w-full py-4 bg-brand-blue hover:bg-brand-cyan text-white font-bold rounded-xl shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all flex items-center justify-center gap-2 group"
                >
                   <Plus className="w-5 h-5 group-hover:scale-125 transition-transform" /> Select Video File
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
