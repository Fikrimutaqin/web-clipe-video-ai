"use client";

import * as React from "react";
import { DownloadCloud, CheckCircle2, Film, MonitorPlay } from "lucide-react";
import { useEditorStore } from "@/stores/editorStore";

export function ExportTab() {
  const [isExporting, setIsExporting] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [exportComplete, setExportComplete] = React.useState(false);
  const [resolution, setResolution] = React.useState("1080p");
  const duration = useEditorStore(state => state.duration);
  const videoUrl = useEditorStore(state => state.videoUrl);

  const handleExport = () => {
    setIsExporting(true);
    setProgress(0);
    setExportComplete(false);

    // Simulasi proses rendering ke backend (Memanggil Celery FFmpeg task)
    const interval = setInterval(() => {
      setProgress(prev => {
        const jump = Math.random() * 15;
        if (prev + jump >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setExportComplete(true);
          return 100;
        }
        return prev + jump;
      });
    }, 400);
  };

  const handleDownload = () => {
    if (!videoUrl) return;
    // Menggunakan metode anchor tag untuk mentrigger force-download di browser
    const a = document.createElement("a");
    a.href = videoUrl;
    a.download = `clipai_export_${resolution}.mp4`;
    a.target = "_blank"; // Opsional: Buka tab baru jika cross-origin policy me-reject spesifik download html5
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">Export Video</h3>

      <div className="space-y-4">
        <div>
           <label className="text-[10px] font-bold text-neutral-500 uppercase block mb-3">Resolution</label>
           <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setResolution("1080p")}
                className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all cursor-pointer ${
                  resolution === "1080p" ? "bg-brand-blue/20 border-brand-blue text-white shadow-inner" : "bg-[#05070A] border-neutral-800 text-neutral-400 hover:border-neutral-600"
                }`}
              >
                <MonitorPlay className="w-6 h-6 mb-2" />
                <span className="font-bold">1080p</span>
                <span className="text-[10px] font-mono mt-1 opacity-60">High Quality</span>
              </button>
              
              <button 
                onClick={() => setResolution("720p")}
                className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all cursor-pointer ${
                  resolution === "720p" ? "bg-brand-blue/20 border-brand-blue text-white shadow-inner" : "bg-[#05070A] border-neutral-800 text-neutral-400 hover:border-neutral-600"
                }`}
              >
                <Film className="w-6 h-6 mb-2" />
                <span className="font-bold">720p</span>
                <span className="text-[10px] font-mono mt-1 opacity-60">Fast Render</span>
              </button>
           </div>
        </div>

        <div className="bg-[#05070A] border border-neutral-800 rounded-xl p-4">
           <div className="flex justify-between items-center mb-2">
             <span className="text-xs font-bold text-neutral-400">Duration</span>
             <span className="text-xs font-mono text-white">{duration.toFixed(1)} Sec</span>
           </div>
           <div className="flex justify-between items-center mb-2">
             <span className="text-xs font-bold text-neutral-400">Format</span>
             <span className="text-xs font-mono text-white">MP4 (H.264)</span>
           </div>
           <div className="flex justify-between items-center">
             <span className="text-xs font-bold text-neutral-400">Est. File Size</span>
             <span className="text-xs font-mono text-white">~{resolution === '1080p' ? '12.4 MB' : '6.8 MB'}</span>
           </div>
        </div>
      </div>

      {!exportComplete && (
        <div className="pt-4">
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className={`w-full py-4 font-bold rounded-xl transition-all flex flex-col items-center justify-center gap-1 overflow-hidden relative ${
              isExporting 
                ? "bg-neutral-800 text-brand-cyan border border-brand-cyan/30" 
                : "bg-brand-blue hover:bg-brand-cyan text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            }`}
          >
            {isExporting && (
              <div 
                className="absolute left-0 top-0 bottom-0 bg-brand-cyan/20 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            )}
            <div className="relative z-10 flex items-center gap-2">
               {isExporting ? <div className="animate-spin w-4 h-4 border-2 border-brand-cyan border-t-transparent rounded-full" /> : <DownloadCloud className="w-5 h-5" />}
               <span>{isExporting ? "Rendering Video..." : "Export Video"}</span>
            </div>
            {isExporting && <span className="text-[10px] font-mono relative z-10">{Math.floor(progress)}% • Applying overlays</span>}
          </button>
        </div>
      )}

      {exportComplete && (
        <div className="pt-4 animate-in zoom-in-95 duration-300">
           <div className="bg-success/10 border border-success/30 rounded-xl p-6 text-center shadow-[0_0_20px_-5px_#10B981]">
              <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-3 drop-shadow-[0_0_10px_#10B981]" />
              <p className="font-bold text-white mb-1">Export Completed!</p>
              <p className="text-xs text-neutral-400 mb-4">Your video has been successfully rendered and saved.</p>
              
              <button 
                onClick={handleDownload}
                className="w-full py-3 bg-success hover:bg-success/90 text-white font-bold rounded-xl transition-all shadow-[0_0_15px_-5px_#10B981] flex items-center justify-center gap-2"
              >
                <DownloadCloud className="w-4 h-4" /> Download MP4
              </button>
              
              <button 
                onClick={() => setExportComplete(false)}
                className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 hover:text-white mt-4"
              >
                Start New Export
              </button>
           </div>
        </div>
      )}
    </div>
  );
}
