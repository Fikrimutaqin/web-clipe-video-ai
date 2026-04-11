import { 
  Plus, 
  Upload, 
  Link as LinkIcon, 
  CheckCircle2, 
  Circle, 
  LucideIcon,
  Zap,
  Lightbulb,
  Play,
  Share2,
  Download,
  X,
  Settings2
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { cn } from "@/lib/utils";

// --- Sub-components ---

interface StepProps {
  label: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
  index: number;
}

function ProcessingStep({ label, description, status, index }: StepProps) {
  return (
    <div className="flex gap-4 group">
      <div className="flex flex-col items-center">
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500",
          status === 'completed' ? "bg-primary border-primary text-white" : 
          status === 'current' ? "border-primary text-primary shadow-glow animate-pulse" : 
          "border-neutral-800 text-neutral-600"
        )}>
          {status === 'completed' ? <CheckCircle2 size={16} /> : <span className="text-[10px] font-bold">0{index}</span>}
        </div>
        {index < 5 && <div className={cn("w-0.5 flex-1 my-1", status === 'completed' ? "bg-primary" : "bg-neutral-800")} />}
      </div>
      <div className="pb-6">
        <h4 className={cn("text-xs font-black uppercase tracking-widest", status !== 'upcoming' ? "text-white" : "text-neutral-600")}>{label}</h4>
        <p className="text-[10px] text-neutral-500 font-medium mt-1">{description}</p>
      </div>
    </div>
  );
}

// --- Main Components ---

export function UploadZone() {
  return (
    <Card className="p-12 border-2 border-dashed border-white/5 bg-[#161B2E]/20 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-primary/40 transition-all rounded-[40px]">
      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-neutral-400 group-hover:scale-110 group-hover:bg-primary/20 group-hover:text-primary transition-all duration-500 mb-6">
        <Upload size={32} />
      </div>
      <h3 className="text-2xl font-manrope font-black text-white mb-2 tracking-tight">Drop your video here</h3>
      <p className="text-sm text-neutral-500 font-medium mb-12">MP4, MOV up to 2GB. Max resolution 4K.</p>
      
      <div className="w-full relative max-w-md">
         <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-white/5" />
         </div>
         <div className="relative flex justify-center text-[10px] uppercase tracking-[0.3em] font-black text-neutral-600">
            <span className="bg-[#0B0F1C] px-4">OR PASTE URL</span>
         </div>
      </div>

      <div className="w-full max-w-md mt-10 relative">
         <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
            <LinkIcon size={18} />
         </div>
         <input 
            type="text" 
            placeholder="https://youtube.com/watch?v=..." 
            className="w-full h-14 bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 text-sm text-white placeholder:text-neutral-700 focus:outline-none focus:border-primary/50 transition-all"
         />
      </div>
    </Card>
  );
}

export function ActiveProcessing() {
  const steps = [
    { label: "Upload", description: "Source media synchronized", status: 'completed' },
    { label: "Transcribe", description: "Speech-to-text conversion complete", status: 'completed' },
    { label: "Detect", description: "Scanning for viral key moments...", status: 'current' },
    { label: "Score", description: "Evaluating virality potential", status: 'upcoming' },
    { label: "Export", description: "Generating vertical clips", status: 'upcoming' },
  ];

  return (
    <Card className="p-10 bg-[#161B2E] border-white/5 rounded-[40px]">
      <div className="flex justify-between items-center mb-10">
         <h3 className="text-lg font-manrope font-black text-white tracking-tight">Active Processing</h3>
         <Badge className="bg-primary/10 text-primary border-primary/20 px-3 font-black text-[10px] uppercase tracking-widest">68% COMPLETE</Badge>
      </div>
      
      <div className="space-y-0">
        {steps.map((step, i) => (
          <ProcessingStep key={i} {...step as any} index={i+1} />
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-white/5">
         <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-ai w-[68%] shadow-glow transition-all duration-1000" />
         </div>
      </div>
    </Card>
  );
}

export function AnalysisOptions() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
       <Card className="p-8 bg-primary/5 border-primary/20 rounded-[32px] group cursor-pointer hover:bg-primary/10 transition-all border-2">
          <div className="flex justify-between items-start mb-6">
             <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-glow">
                <Zap size={24} fill="white" />
             </div>
             <div className="w-5 h-5 rounded-full border-2 border-primary bg-primary" />
          </div>
          <h4 className="text-white font-manrope font-black text-xl mb-2">Quick Analysis</h4>
          <p className="text-neutral-400 text-xs font-medium leading-relaxed max-w-[200px]">
             Basic scene detection & captions. ~2 mins.
          </p>
       </Card>

       <Card className="p-8 bg-[#161B2E] border-white/5 rounded-[32px] group cursor-pointer hover:border-white/10 transition-all">
          <div className="flex justify-between items-start mb-6">
             <div className="w-12 h-12 rounded-2xl bg-white/5 text-neutral-400 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-all">
                <Lightbulb size={24} />
             </div>
             <div className="w-5 h-5 rounded-full border-2 border-neutral-700" />
          </div>
          <h4 className="text-white font-manrope font-black text-xl mb-2">Deep Analysis</h4>
          <p className="text-neutral-500 text-xs font-medium leading-relaxed max-w-[240px]">
             Viral scoring, face tracking, platform optimization. ~10 mins.
          </p>
       </Card>
    </div>
  );
}

export function RecommendationCard({ clip }: any) {
  return (
    <Card className="bg-[#161B2E] border-white/5 rounded-[40px] overflow-hidden p-2 group hover:border-primary/30 transition-all">
       <div className="aspect-[9/16] rounded-3xl overflow-hidden relative mb-6">
          <img src={clip.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
             <p className="text-white text-xs italic font-medium leading-relaxed line-clamp-2">
                "{clip.quote}"
             </p>
          </div>
          <div className="absolute top-4 left-4">
             <Badge className="bg-black/60 backdrop-blur-md border-white/10 text-white font-black text-[10px] py-1 px-3">
               🔥 {clip.score}% VIRAL
             </Badge>
          </div>
          <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/10">
             <Share2 size={14} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
             <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-glow">
                <Play size={24} fill="currentColor" />
             </div>
          </div>
       </div>

       <div className="p-4 pt-0">
          <div className="flex justify-between items-center mb-2">
             <span className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">{clip.platform}</span>
             <span className="text-[10px] font-black text-neutral-500">{clip.timestamp}</span>
          </div>
          <h4 className="text-white font-manrope font-black text-lg mb-6 truncate">{clip.title}</h4>
          
          <div className="grid grid-cols-3 gap-3">
             <Button size="sm" className="bg-white/5 border border-white/10 text-white hover:bg-primary hover:border-primary text-[10px] font-black uppercase rounded-xl h-10">Accept</Button>
             <Button size="sm" variant="ghost" className="text-neutral-500 hover:text-white text-[10px] font-black uppercase rounded-xl h-10">Adjust</Button>
             <Button size="sm" variant="ghost" className="text-neutral-500 hover:text-error text-[10px] font-black uppercase rounded-xl h-10">Reject</Button>
          </div>
       </div>
    </Card>
  );
}
