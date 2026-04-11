import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { Play } from "lucide-react";

export function LandingHero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[120%] h-[800px] bg-gradient-dark pointer-events-none opacity-40 blur-[100px]" />
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/30 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 mb-8 py-1.5 px-4 rounded-full bg-primary/10 border border-primary/20 shadow-[0_0_20px_rgba(79,128,255,0.1)]">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">THE NEW CLIPAI IS HERE</span>
        </div>
        
        <h1 className="max-w-5xl mx-auto font-manrope font-[900] text-5xl md:text-[84px] text-white mb-8 leading-[1] tracking-[-0.04em]">
          Turn Long Videos into <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-blue italic pr-2">
            Viral Clips
          </span> in Seconds
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-neutral-400 mb-12 font-sans font-medium line-clamp-3">
          ClipAI is the neural curator for the modern creator. Find high-engagement moments, 
          edit in sync with the rhythm, and publish to all platforms instantly.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button size="lg" className="w-full sm:w-auto h-16 px-10 text-lg font-extrabold bg-gradient-primary border-transparent shadow-glow transition-all hover:scale-105 active:scale-95">
            Start Free Now
          </Button>
          <Button size="lg" variant="secondary" className="w-full sm:w-auto h-16 px-10 text-lg font-extrabold gap-3 bg-white/5 border-white/10 backdrop-blur-md hover:bg-white/10 transition-all">
            <Play className="w-6 h-6 fill-current" />
            Watch Demo
          </Button>
        </div>

        {/* Product Preview Mesh */}
        <div className="mt-24 relative max-w-6xl mx-auto px-4">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[300px] bg-primary/40 blur-[180px] rounded-full -z-10" />
          <div className="rounded-[40px] border border-white/10 p-3 bg-white/5 backdrop-blur-xl overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] group">
             <div className="aspect-[16/10] bg-black rounded-[32px] overflow-hidden relative border border-white/5">
                <img 
                  src="/images/dashboard-preview.png" 
                  alt="ClipAI Dashboard"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
