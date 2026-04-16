"use client";

import * as React from "react";
import { useEditorStore } from "@/stores/editorStore";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import { renderCanvasFrame } from "@/lib/editor/canvasRenderer";

export function VideoPreview() {
  const videoUrl = useEditorStore(state => state.videoUrl);
  const isPlaying = useEditorStore(state => state.isPlaying);
  const setIsPlaying = useEditorStore(state => state.setIsPlaying);
  const currentTime = useEditorStore(state => state.currentTime);
  const duration = useEditorStore(state => state.duration);
  const setCurrentTime = useEditorStore(state => state.setCurrentTime);
  const seekRequestTrigger = useEditorStore(state => state.seekRequestTrigger);
  const videoDimensions = useEditorStore(state => state.videoDimensions);
  
  // Real-time canvas data
  const textLayers = useEditorStore(state => state.textLayers);
  const captions = useEditorStore(state => state.captions);
  const captionStyle = useEditorStore(state => state.captionStyle);
  const captionColor = useEditorStore(state => state.captionColor);
  const captionFontSize = useEditorStore(state => state.captionFontSize);

  const [isMuted, setIsMuted] = React.useState(false);

  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  
  React.useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.play();
      else videoRef.current.pause();
    }
  }, [isPlaying]);

  React.useEffect(() => {
    if (videoRef.current && seekRequestTrigger > 0) {
       videoRef.current.currentTime = currentTime;
    }
  }, [seekRequestTrigger]);

  React.useEffect(() => {
    let animationFrameId: number;
    const renderLoop = () => {
       if (canvasRef.current && videoRef.current) {
         renderCanvasFrame(
           canvasRef.current, 
           videoRef.current, 
           videoRef.current.currentTime || currentTime, 
           textLayers, 
           captions, 
           captionStyle,
           captionColor,
           captionFontSize
         );
       }
       animationFrameId = requestAnimationFrame(renderLoop);
    };
    renderLoop();
    return () => cancelAnimationFrame(animationFrameId);
  }, [textLayers, captions, captionStyle, captionColor, captionFontSize, currentTime]);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${mins}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center h-full max-h-full max-w-full w-full pointer-events-auto">
      {/* Dynamic Aspect Ratio Container */}
      <div 
         className="relative flex-1 min-h-0 min-w-0 bg-black rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-neutral-800 group transform transition-all"
         style={{ 
            aspectRatio: videoDimensions && (videoDimensions.width && videoDimensions.height) 
                ? `${videoDimensions.width} / ${videoDimensions.height}` 
                : '16/9',
            maxHeight: '100%',
            maxWidth: '100%'
         }}
      >
        {videoUrl && (
          <video
            ref={videoRef}
            src={videoUrl}
            className="w-full h-full object-contain"
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => setIsPlaying(false)}
            playsInline
            muted={isMuted}
          />
        )}
        
        {/* Real-time Canvas overlay for text/caption rendering */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

        {/* Play overlay if paused */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center pointer-events-none transition-opacity">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center justify-center pl-1.5 border border-white/10">
               <Play className="w-10 h-10 fill-white text-white opacity-90" />
            </div>
          </div>
        )}
      </div>

      {/* Custom Controls Bar */}
      <div className="mt-6 bg-[#0A0D14]/80 backdrop-blur-lg border border-neutral-800 px-6 py-3 rounded-2xl flex items-center gap-6 shadow-2xl">
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 rounded-full bg-brand-blue text-white flex items-center justify-center hover:bg-brand-cyan hover:shadow-glow-cyan transition-all outline-none"
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </button>
        
        <div className="flex items-center gap-2 text-sm font-bold font-mono tracking-widest min-w-[100px]">
          <span className="text-white">{formatTime(currentTime)}</span>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-500">{formatTime(duration)}</span>
        </div>

        <div className="w-px h-8 bg-neutral-800 mx-2" />
        
        <button 
           onClick={() => setIsMuted(m => !m)}
           className="text-neutral-400 hover:text-white transition-colors outline-none cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-5 h-5 text-error" /> : <Volume2 className="w-5 h-5" />}
        </button>
        
        <button className="text-neutral-400 hover:text-white transition-colors outline-none cursor-pointer">
          <Maximize className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
