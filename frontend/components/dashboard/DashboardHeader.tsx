import { Search, Bell, Plus, Calendar } from "lucide-react";
import { Button } from "../ui/Button";

interface DashboardHeaderProps {
  user?: { name: string };
  isLoading?: boolean;
}

export function DashboardHeader({ user, isLoading }: DashboardHeaderProps) {
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
       <div>
          {isLoading ? (
            <div className="space-y-2">
              <div className="h-8 w-64 bg-white/5 rounded animate-pulse" />
              <div className="h-4 w-40 bg-white/5 rounded animate-pulse" />
            </div>
          ) : (
            <>
              <h1 className="text-3xl sm:text-4xl font-manrope font-[900] text-white tracking-tight">
                Good morning, {user?.name.split(' ')[0]}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <Calendar size={14} className="text-neutral-500" />
                <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest">
                  {today}
                </p>
              </div>
            </>
          )}
       </div>
       
       <div className="flex items-center gap-4">
          <div className="relative group hidden lg:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-600 group-focus-within:text-white transition-colors" />
            <input
              type="text"
              placeholder="Search anything..."
              className="bg-[#0F121D] border border-white/5 rounded-2xl h-12 pl-12 pr-6 text-xs text-white placeholder:text-neutral-700 focus:outline-none focus:border-primary/40 transition-all w-72"
            />
          </div>

          <button className="relative w-12 h-12 rounded-2xl bg-[#0F121D] border border-white/5 flex items-center justify-center text-neutral-500 hover:text-white transition-all">
             <Bell size={20} />
             <div className="absolute top-3.5 right-3.5 w-1.5 h-1.5 bg-brand-cyan rounded-full border-2 border-[#0F121D]" />
          </button>

          <Button className="gap-2 px-8 h-12 shadow-glow font-black text-[10px] uppercase tracking-widest rounded-2xl">
             <Plus size={18} />
             New Clip
          </Button>
       </div>
    </div>
  );
}
