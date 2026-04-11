"use client";

import { 
  Folder, 
  FileVideo, 
  Upload, 
  Plus, 
  LayoutGrid, 
  List, 
  Trash2, 
  MoreVertical, 
  Download, 
  Star, 
  Move,
  X,
  Check
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { cn } from "@/lib/utils";

// --- Sub-components ---

export function StorageUsageBar() {
  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
          <div className="space-y-1">
             <h1 className="text-4xl font-manrope font-[900] text-white tracking-tight">Cloud Storage</h1>
             <p className="text-neutral-500 font-medium text-sm">Manage your high-fidelity video assets</p>
          </div>
          <p className="text-sm font-bold text-white">22.5 GB <span className="text-neutral-600">/ 50 GB used</span></p>
       </div>

       <div className="h-2.5 w-full bg-black/40 rounded-full overflow-hidden flex">
          <div className="h-full bg-primary w-[36%] shadow-glow" />
          <div className="h-full bg-orange-500 w-[9%]" />
       </div>

       <div className="flex gap-8">
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-primary" />
             <span className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Video Master Files (18GB)</span>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-orange-500" />
             <span className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Proxies & Metadata (4.5GB)</span>
          </div>
       </div>
    </div>
  );
}

export function FileCard({ file }: any) {
  return (
    <Card className="bg-[#161B2E] border-white/5 rounded-[32px] overflow-hidden group cursor-pointer hover:border-primary/40 transition-all p-2">
       <div className="aspect-video rounded-[24px] overflow-hidden relative mb-4">
          <img src={file.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute top-4 right-4 flex items-center gap-4">
             <div className={cn(
                "w-5 h-5 rounded-md border-2 border-white/10 flex items-center justify-center transition-all",
                file.selected ? "bg-primary border-primary" : "bg-black/40 opacity-0 group-hover:opacity-100"
             )}>
                {file.selected && <Check size={12} className="text-white" />}
             </div>
          </div>
          <div className="absolute bottom-4 right-4 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[10px] font-black text-white">
             {file.duration}
          </div>
       </div>
       <div className="p-4 pt-0">
          <h4 className="text-white font-bold text-sm truncate mb-1">{file.title}</h4>
          <p className="text-[10px] text-neutral-500 font-medium uppercase tracking-widest">{file.size} • Edited {file.time}</p>
       </div>
    </Card>
  );
}

export function FolderCard({ folder }: any) {
  return (
    <Card className="p-8 bg-[#161B2E] border-white/5 rounded-[32px] group cursor-pointer hover:border-primary/40 transition-all space-y-6">
       <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-neutral-400 group-hover:bg-primary/20 group-hover:text-primary transition-all">
          <Folder size={24} />
       </div>
       <div>
          <h4 className="text-white font-bold text-lg mb-1">{folder.title}</h4>
          <p className="text-[10px] text-neutral-500 font-medium uppercase tracking-widest">{folder.files} Files • {folder.size}</p>
       </div>
    </Card>
  );
}

export function SelectionBar() {
  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-10 duration-500">
       <div className="h-16 px-8 rounded-full glass-morphism border border-white/10 flex items-center gap-10 shadow-huge">
          <div className="flex items-center gap-4 border-r border-white/10 pr-10">
             <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-black text-sm">
                2
             </div>
             <p className="text-sm font-bold text-white">Items Selected</p>
          </div>
          
          <div className="flex items-center gap-8">
             <button className="flex items-center gap-2 text-xs font-black text-neutral-400 hover:text-white transition-colors">
                <Move size={16} />
                Move
             </button>
             <button className="flex items-center gap-2 text-xs font-black text-neutral-400 hover:text-white transition-colors">
                <Star size={16} />
                Star
             </button>
             <button className="flex items-center gap-2 text-xs font-black text-neutral-400 hover:text-white transition-colors">
                <Download size={16} />
                Download Zip
             </button>
             <button className="flex items-center gap-2 text-xs font-black text-error hover:scale-105 transition-all bg-error/10 px-4 py-2 rounded-xl">
                <Trash2 size={16} />
                Delete
             </button>
          </div>
          
          <div className="h-4 w-px bg-white/10 mx-2" />
          <button className="p-2 text-neutral-600 hover:text-white">
             <X size={18} />
          </button>
       </div>
    </div>
  );
}
