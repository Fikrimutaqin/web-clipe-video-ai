"use client";

import { 
  StorageUsageBar, 
  FileCard, 
  FolderCard, 
  SelectionBar 
} from "@/components/storage/StorageComponents";
import { Button } from "@/components/ui/Button";
import { 
  Plus, 
  Upload, 
  LayoutGrid, 
  List, 
  Trash2 
} from "lucide-react";

const storageFiles = [
  { id: 1, title: "Cinematic_Forest_Intro.mp4", size: "428 MB", time: "2h ago", duration: "04:12", selected: true, thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800" },
  { id: 2, title: "Studio_Session_RAW.mov", size: "1.2 GB", time: "Yesterday", duration: "02:45", selected: true, thumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800" },
  { id: 3, title: "Dev_Vlog_Draft_V2.mp4", size: "850 MB", time: "Oct 24", duration: "12:30", selected: false, thumbnail: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=800" },
  { id: 4, title: "Social_Clip_01.mp4", size: "12 MB", time: "5m ago", duration: "00:15", selected: false, thumbnail: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800" },
];

const storageFolders = [
  { id: 1, title: "Marketing Assets", files: 12, size: "3.2 GB" },
  { id: 2, title: "Podcast B-Roll", files: 45, size: "8.1 GB" },
  { id: 3, title: "Export Archive", files: 3, size: "256 MB" },
  { id: 4, title: "Unsorted", files: 0, size: "0 KB" },
];

export default function StoragePage() {
  return (
    <div className="flex flex-col min-h-full bg-dashboard relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.02] pointer-events-none" />
      
      <main className="flex-1 px-10 py-12 space-y-16 relative z-10">
        <StorageUsageBar />

        {/* Action Bar */}
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-4">
              <Button variant="outline" className="bg-[#161B2E] border-white/5 text-white h-12 px-6 rounded-xl gap-2 font-black text-xs uppercase tracking-widest">
                 <Plus size={16} />
                 New Folder
              </Button>
              <Button className="bg-gradient-primary border-none shadow-glow text-white h-12 px-8 rounded-xl gap-2 font-black text-xs uppercase tracking-widest">
                 <Upload size={16} />
                 Upload
              </Button>
           </div>

           <div className="flex items-center gap-6">
              <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/5">
                 <button className="p-2 rounded-lg bg-white/10 text-white"><LayoutGrid size={16} /></button>
                 <button className="p-2 rounded-lg text-neutral-500 hover:text-white"><List size={16} /></button>
              </div>
              <div className="h-4 w-px bg-white/10" />
              <Button variant="ghost" className="text-neutral-500 hover:text-error gap-2 font-black text-[10px] uppercase tracking-widest">
                 <Trash2 size={16} />
                 Trash
              </Button>
           </div>
        </div>

        {/* Assets Grid */}
        <section className="space-y-10 pb-32">
           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              {storageFiles.map(file => (
                <FileCard key={file.id} file={file} />
              ))}
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              {storageFolders.map(folder => (
                <FolderCard key={folder.id} folder={folder} />
              ))}
           </div>
        </section>

        <SelectionBar />
      </main>
    </div>
  );
}
