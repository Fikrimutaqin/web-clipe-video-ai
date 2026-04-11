"use client";

import {
   User,
   Link as LinkIcon,
   Bell,
   Shield,
   Code,
   Smartphone,
   Monitor,
   Trash2,
   Copy,
   ExternalLink,
   ChevronRight,
   Camera,
   SmartphoneIcon,
   Globe,
   Clock,
   Instagram
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { cn } from "@/lib/utils";

// --- Left Navigation ---
export function SettingsNavigation() {
   const menu = [
      { name: "Account", icon: User, active: true },
      { name: "Connected Accounts", icon: LinkIcon, active: false },
      { name: "Notifications", icon: Bell, active: false },
      { name: "Security", icon: Shield, active: false },
      { name: "API Access", icon: Code, active: false },
   ];

   return (
      <div className="w-[280px] space-y-10">
         <Card className="bg-[#161B2E] border-white/5 rounded-[32px] p-4">
            <div className="space-y-2">
               {menu.map((item) => (
                  <button
                     key={item.name}
                     className={cn(
                        "w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest",
                        item.active ? "bg-primary text-white shadow-glow" : "text-neutral-500 hover:text-white"
                     )}
                  >
                     <item.icon size={16} />
                     {item.name}
                  </button>
               ))}
            </div>
         </Card>

         <Card className="bg-[#161B2E] border-white/5 rounded-[32px] p-8 space-y-6">
            <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Storage Used</p>
            <div>
               <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-manrope font-black text-white">42.8 GB</span>
                  <span className="text-xs text-neutral-600 font-bold">of 100 GB</span>
               </div>
               <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[43%] shadow-glow" />
               </div>
            </div>
            <p className="text-[10px] text-neutral-600 leading-relaxed font-medium">
               You're using 42% of your premium storage. Clear old exports to free up space.
            </p>
         </Card>
      </div>
   );
}

// --- Main Form Sections ---

export function AccountInfo() {
   return (
      <Card className="p-10 bg-[#161B2E] border-white/5 rounded-[40px] space-y-8">
         <h3 className="text-lg font-manrope font-black text-white tracking-tight">Account Information</h3>
         <div className="flex gap-10">
            <div className="relative group shrink-0">
               <div className="w-32 h-32 rounded-[32px] overflow-hidden bg-neutral-800">
                  <img src="https://i.pravatar.cc/300?u=alex" className="w-full h-full object-cover" />
               </div>
               <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-glow border-2 border-[#161B2E]">
                  <Camera size={14} />
               </button>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-8">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Full Name</label>
                  <input type="text" defaultValue="Alex Rivera" className="w-full h-12 bg-black/40 border border-white/5 rounded-xl px-4 text-white text-sm" />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Email Address</label>
                  <input type="email" defaultValue="alex.rivera@clipai.dev" className="w-full h-12 bg-black/40 border border-white/5 rounded-xl px-4 text-white text-sm" />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Timezone</label>
                  <div className="relative">
                     <select className="w-full h-12 bg-black/40 border border-white/5 rounded-xl px-4 text-white text-sm appearance-none">
                        <option>(GMT-08:00) Pacific Time</option>
                     </select>
                     <Clock className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-600" size={14} />
                  </div>
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Language</label>
                  <div className="relative">
                     <select className="w-full h-12 bg-black/40 border border-white/5 rounded-xl px-4 text-white text-sm appearance-none">
                        <option>English (United States)</option>
                     </select>
                     <Globe className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-600" size={14} />
                  </div>
               </div>
            </div>
         </div>
      </Card>
   );
}

export function ConnectedPlatforms() {
   return (
      <div className="space-y-6">
         <div className="flex justify-between items-center">
            <h3 className="text-lg font-manrope font-black text-white tracking-tight">Connected Accounts</h3>
            <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Manage All Connections</button>
         </div>
         <div className="grid grid-cols-2 gap-8">
            <Card className="p-6 bg-[#161B2E] border-white/5 rounded-[32px] flex items-center justify-between group">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-black border border-white/10 flex items-center justify-center">
                     <img src="https://www.tiktok.com/favicon.ico" className="w-6 h-6 invert" />
                  </div>
                  <div>
                     <p className="text-sm font-bold text-white">TikTok</p>
                     <p className="text-[10px] text-neutral-500">@alex_creates_clips</p>
                     <Badge className="bg-success/10 text-success border-none text-[8px] font-black mt-1">ACTIVE</Badge>
                  </div>
               </div>
               <button className="p-2 text-neutral-600 hover:text-white"><ExternalLink size={16} /></button>
            </Card>

            <Card className="p-6 bg-[#161B2E] border-white/5 rounded-[32px] flex items-center justify-between group">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center text-white">
                     <Instagram size={24} />
                  </div>
                  <div>
                     <p className="text-sm font-bold text-white">Instagram</p>
                     <p className="text-[10px] text-neutral-500">Not Connected</p>
                  </div>
               </div>
               <Button size="sm" className="bg-white/5 border border-white/10 text-white rounded-xl h-10 px-6 font-black text-[10px] uppercase">Connect</Button>
            </Card>
         </div>
      </div>
   );
}
