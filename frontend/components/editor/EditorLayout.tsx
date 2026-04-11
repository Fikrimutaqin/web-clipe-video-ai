import { 
  Play, 
  Share2, 
  Download, 
  ChevronDown, 
  HelpCircle,
  Undo2,
  Redo2,
  Scissors,
  Layers,
  Trash2
} from "lucide-react";
import { Button } from "../ui/Button";

export function EditorHeader() {
  return (
    <header className="h-16 border-b border-neutral-800 bg-background-base px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 border-r border-neutral-800 pr-6">
           <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-neutral-500 hover:text-white">
             <Undo2 size={18} />
           </Button>
           <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-neutral-500 hover:text-white">
             <Redo2 size={18} />
           </Button>
        </div>
        
        <div className="flex items-center gap-2">
           <h2 className="text-sm font-bold text-white font-manrope">Project: Marketing_V3_Final</h2>
           <ChevronDown size={14} className="text-neutral-500" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" className="gap-2 h-10 px-4 border-neutral-800">
          <Share2 size={16} />
          Share
        </Button>
        <Button size="sm" className="gap-2 h-10 px-5 shadow-glow">
          <Download size={16} />
          Export
        </Button>
        <div className="h-6 w-px bg-neutral-800 mx-2" />
        <button className="text-neutral-500 hover:text-white">
          <HelpCircle size={20} />
        </button>
      </div>
    </header>
  );
}

export function EditorToolbar() {
  return (
    <div className="h-12 border-b border-neutral-800 bg-background-sidebar flex items-center px-4 gap-8">
       {["Labels", "Audio", "Templates", "Settings"].map((tab, i) => (
         <button 
           key={i} 
           className={`h-full px-2 border-b-2 text-xs font-bold uppercase tracking-wider transition-all ${i === 0 ? 'border-primary text-primary' : 'border-transparent text-neutral-500 hover:text-white'}`}
         >
           {tab}
         </button>
       ))}
    </div>
  );
}
