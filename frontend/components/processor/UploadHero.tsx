import { Upload, Link as LinkIcon } from "lucide-react";
import { Button } from "../ui/Button";

export function UploadHero() {
  return (
    <div className="flex flex-col items-center justify-center p-12 rounded-[40px] border-2 border-dashed border-neutral-800 bg-white/5 hover:bg-white/10 transition-all group cursor-pointer">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
        <Upload size={32} />
      </div>
      
      <div className="text-center mb-8">
        <h3 className="text-xl font-manrope font-extrabold text-white mb-2">Drop your video here</h3>
        <p className="text-sm text-neutral-500">MP4, MOV up to 2GB. Max resolution 4K.</p>
      </div>

      <div className="flex items-center gap-4 w-full max-w-md">
        <div className="h-px flex-1 bg-neutral-800" />
        <span className="text-[10px] uppercase font-bold text-neutral-600 tracking-widest">or paste url</span>
        <div className="h-px flex-1 bg-neutral-800" />
      </div>

      <div className="mt-8 w-full max-w-md relative group/input">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
          <LinkIcon size={16} />
        </div>
        <input 
          type="text" 
          placeholder="https://youtube.com/watch?v=..." 
          className="w-full h-14 bg-neutral-900 border border-neutral-800 rounded-2xl pl-12 pr-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary shadow-xl transition-all"
        />
        <Button className="absolute right-2 top-2 h-10 px-4">
           Fetch
        </Button>
      </div>
    </div>
  );
}
