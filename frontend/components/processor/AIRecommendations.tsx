import { Play, Scissors, Check, X } from "lucide-react";
import { ViralityScore } from "../ui/ViralityScore";
import { Button } from "../ui/Button";

const recommendations = [
  {
    score: 94,
    time: "02:14 - 02:45",
    title: "The Neural Empathy Paradox",
    quote: '"The future of design isn\'t just about pixels, it\'s about neural empathy..."',
    platform: "TIKTOK & REELS",
    thumbnail: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
  },
  {
    score: 85,
    time: "05:20 - 06:10",
    title: "The Productivity Myth Exposed",
    quote: '"Productivity is a lie if you don\'t have a system that works for you..."',
    platform: "YOUTUBE SHORTS",
    thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800",
  },
  {
    score: 76,
    time: "12:45 - 13:12",
    title: "The Power of Imperfection",
    quote: '"Complexity is the enemy of execution. Keep it simple and just start."',
    platform: "CROSS-PLATFORM",
    thumbnail: "https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=800",
  },
];

export function AIRecommendations() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-manrope font-extrabold text-2xl text-white">AI Recommendations</h3>
        <Button variant="outline" size="sm">Export All</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recommendations.map((rec, i) => (
          <div key={i} className="group flex flex-col h-full bg-background-surface/20 border border-neutral-800 rounded-[32px] overflow-hidden hover:border-neutral-600 transition-all">
             <div className="aspect-[9/16] relative overflow-hidden">
                <img src={rec.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={rec.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                
                <div className="absolute top-4 left-4 flex gap-2">
                   <ViralityScore score={rec.score} className="bg-black/40 backdrop-blur-md border-white/10 text-[10px]" />
                </div>
                
                <div className="absolute inset-x-4 bottom-6 space-y-4">
                  <div className="p-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10">
                     <p className="text-xs text-white italic font-medium leading-relaxed">
                        {rec.quote}
                     </p>
                  </div>
                  <div className="flex items-center justify-between text-white/60 text-[10px] font-bold tracking-widest uppercase">
                    <span>{rec.platform}</span>
                    <span>{rec.time}</span>
                  </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="p-4 rounded-full bg-primary shadow-glow">
                      <Play className="fill-current" />
                   </div>
                </div>
             </div>

             <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
                <div>
                   <h4 className="font-manrope font-bold text-white mb-2">{rec.title}</h4>
                   <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Potential: High Viral Potential</p>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                   <Button variant="secondary" className="h-10 text-[10px] bg-white/5 border-neutral-800 hover:bg-primary hover:border-primary">
                      Accept
                   </Button>
                   <Button variant="secondary" className="h-10 text-[10px] bg-white/5 border-neutral-800 hover:bg-neutral-700">
                      Adjust
                   </Button>
                   <Button variant="secondary" className="h-10 text-[10px] bg-white/5 border-neutral-800 hover:bg-error/20 hover:text-error hover:border-error/30">
                      Reject
                   </Button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
