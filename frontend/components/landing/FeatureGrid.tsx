import { Zap, Type, Maximize, Share2 } from "lucide-react";

export function FeatureGrid() {
  return (
    <section className="py-32 relative bg-[#090C19]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <h2 className="font-manrope font-[800] text-3xl md:text-5xl text-white mb-6 tracking-tight">
            Built for the Modern Creator
          </h2>
          <p className="max-w-xl text-neutral-400 font-sans font-medium text-lg leading-relaxed">
            Stop spending hours in the editor. Let AI handle the heavy lifting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Viral AI Detection (Large Horizontal) */}
          <div className="md:col-span-8 group relative rounded-[32px] bg-[#161B2E] border border-white/5 overflow-hidden p-10 flex flex-col justify-between h-[360px] hover:border-primary/40 transition-all duration-300 reveal reveal-delay-1">
             <div className="relative z-10 w-full md:w-1/2">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary mb-6">
                   <Zap size={20} strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-manrope font-extrabold text-white mb-4 italic">Viral AI Detection</h3>
                <p className="text-sm text-neutral-400 font-medium leading-relaxed">
                   Our neural network analyzes speech patterns and engagement metrics 
                   to find the exact moments that spark conversation.
                </p>
             </div>
             
             {/* Background Illustration */}
             <div className="absolute right-0 top-0 bottom-0 w-full md:w-3/5 pointer-events-none opacity-50 group-hover:opacity-80 transition-opacity">
                <img 
                  src="/images/neural-wave.png" 
                  className="w-full h-full object-cover mix-blend-screen" 
                  alt="Neural Wave" 
                />
             </div>
          </div>

          {/* Card 2: Smart Captions (Square Vertical) */}
          <div className="md:col-span-4 group rounded-[32px] bg-[#161B2E] border border-white/5 p-10 flex flex-col justify-start h-[360px] hover:border-orange-500/40 transition-all duration-300 reveal reveal-delay-2">
             <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-500 mb-6">
                <Type size={20} strokeWidth={2.5} />
             </div>
             <h3 className="text-2xl font-manrope font-extrabold text-white mb-4">Smart Captions</h3>
             <p className="text-sm text-neutral-400 font-medium leading-relaxed">
                Perfectly synced, high-retention captions with dynamic styling that boost watch time by up to 45%.
             </p>
          </div>

          {/* Card 3: Auto-Reframe (Square Vertical) */}
          <div className="md:col-span-4 group rounded-[32px] bg-[#161B2E] border border-white/5 p-10 flex flex-col justify-start h-[360px] hover:border-brand-cyan/40 transition-all duration-300 reveal reveal-delay-2">
             <div className="w-10 h-10 rounded-xl bg-brand-cyan/20 flex items-center justify-center text-brand-cyan mb-6">
                <Maximize size={20} strokeWidth={2.5} />
             </div>
             <h3 className="text-2xl font-manrope font-extrabold text-white mb-4">Auto-Reframe</h3>
             <p className="text-sm text-neutral-400 font-medium leading-relaxed">
                Instantly convert 16:9 videos to 9:16 vertical shorts while keeping the speaker perfectly in focus.
             </p>
          </div>

          {/* Card 4: Multi-Platform (Large Horizontal) */}
          <div className="md:col-span-8 group rounded-[32px] bg-[#161B2E] border border-white/5 p-10 flex flex-col justify-between h-[360px] hover:border-primary/40 transition-all duration-300 overflow-hidden reveal reveal-delay-3">
             <div className="w-full md:w-1/2">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white mb-6">
                   <Share2 size={20} strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-manrope font-extrabold text-white mb-4">Multi-Platform Publishing</h3>
                <p className="text-sm text-neutral-400 font-medium leading-relaxed">
                   Schedule and post directly to TikTok, Instagram Reels, YouTube Shorts, and LinkedIn from one dashboard.
                </p>
             </div>
             
             {/* Platform Icon Placeholders */}
             <div className="flex gap-4 mt-8">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-neutral-500 group-hover:text-white transition-colors">
                   <span className="text-xs font-bold uppercase tracking-widest">TT</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-neutral-500 group-hover:text-white transition-colors">
                   <span className="text-xs font-bold uppercase tracking-widest">IG</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-neutral-500 group-hover:text-white transition-colors">
                   <span className="text-xs font-bold uppercase tracking-widest">YT</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
