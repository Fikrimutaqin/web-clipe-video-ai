"use client";

import { 
  SettingsNavigation, 
  AccountInfo, 
  ConnectedPlatforms 
} from "@/components/settings/SettingsComponents";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { 
  Monitor, 
  Smartphone, 
  Trash2, 
  Copy, 
  Code,
  Key
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex flex-col min-h-full bg-dashboard relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.02] pointer-events-none" />
      
      <main className="flex-1 px-10 py-12 space-y-12 relative z-10">
        
        {/* Header */}
        <div>
           <h1 className="text-4xl font-manrope font-[900] text-white tracking-tight">Settings</h1>
           <p className="text-neutral-500 font-medium text-sm mt-1">Manage your account preferences and connected platforms.</p>
        </div>

        <div className="flex gap-10">
           {/* Sidebar */}
           <SettingsNavigation />

           {/* Main Content Area */}
           <div className="flex-1 space-y-12 pb-32">
              <AccountInfo />
              
              <ConnectedPlatforms />

              {/* Active Sessions */}
              <div className="space-y-6">
                 <div className="space-y-1">
                    <h3 className="text-lg font-manrope font-black text-white tracking-tight">Active Sessions</h3>
                    <p className="text-xs text-neutral-500 font-medium leading-relaxed">Manage your active sessions and devices currently logged into ClipAI.</p>
                 </div>
                 
                 <Card className="bg-[#161B2E] border-white/5 rounded-[40px] overflow-hidden">
                    <div className="grid grid-cols-4 gap-4 px-8 py-4 border-b border-white/5 text-[10px] font-black text-neutral-600 uppercase tracking-widest bg-black/10">
                       <span className="col-span-1">Device & Browser</span>
                       <span>Location</span>
                       <span>Last Activity</span>
                       <span className="text-right">Action</span>
                    </div>
                    
                    <div className="px-8 py-2">
                       <div className="grid grid-cols-4 gap-4 py-8 items-center border-b border-white/5 last:border-none">
                          <div className="flex items-center gap-4 col-span-1">
                             <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary">
                                <Monitor size={20} />
                             </div>
                             <div>
                                <p className="text-sm font-bold text-white">MacBook Pro • Chrome</p>
                                <p className="text-[10px] text-neutral-500 font-medium font-mono">IP: 192.168.1.104</p>
                             </div>
                          </div>
                          <span className="text-xs text-neutral-400 font-medium">San Francisco, CA</span>
                          <span className="text-xs text-neutral-400 font-medium">Current Session</span>
                          <div className="text-right">
                             <span className="text-[10px] font-black text-success uppercase">Active</span>
                          </div>
                       </div>

                       <div className="grid grid-cols-4 gap-4 py-8 items-center">
                          <div className="flex items-center gap-4 col-span-1">
                             <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-neutral-500">
                                <Smartphone size={20} />
                             </div>
                             <div>
                                <p className="text-sm font-bold text-white">iPhone 15 Pro • ClipAI App</p>
                                <p className="text-[10px] text-neutral-500 font-medium font-mono">IP: 172.24.55.12</p>
                             </div>
                          </div>
                          <span className="text-xs text-neutral-400 font-medium">Austin, TX</span>
                          <span className="text-xs text-neutral-400 font-medium">2 hours ago</span>
                          <div className="text-right">
                             <button className="text-[10px] font-black text-error uppercase hover:underline">Revoke</button>
                          </div>
                       </div>
                    </div>
                 </Card>
              </div>

              {/* API Access */}
              <div className="space-y-6">
                 <div className="flex justify-between items-end">
                    <div className="space-y-1">
                       <h3 className="text-lg font-manrope font-black text-white tracking-tight">API Access</h3>
                       <p className="text-xs text-neutral-500 font-medium leading-relaxed">Integrate ClipAI with your own development workflow.</p>
                    </div>
                    <Button className="bg-gradient-primary border-none shadow-glow px-8 h-12 rounded-2xl font-black text-[10px] uppercase tracking-widest text-white">
                       Generate New Key
                    </Button>
                 </div>

                 <Card className="p-4 bg-[#161B2E] border-white/5 rounded-[32px]">
                    <div className="flex items-center justify-between p-4 bg-black/40 rounded-[24px] border border-white/5 group">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-neutral-500">
                             <Key size={18} />
                          </div>
                          <div>
                             <p className="text-sm font-bold text-white">Production_Key_v2</p>
                             <p className="text-[9px] text-neutral-500 font-medium">Created on Oct 12, 2023</p>
                          </div>
                       </div>
                       
                       <div className="flex items-center gap-8">
                          <code className="text-[10px] font-mono text-neutral-400 bg-white/5 px-4 py-2 rounded-lg border border-white/5 tracking-widest">
                             sk_live_••••••••••••••••x9r2
                          </code>
                          <div className="flex items-center gap-2">
                             <button className="p-2 text-neutral-500 hover:text-white"><Copy size={16} /></button>
                             <button className="p-2 text-neutral-500 hover:text-error"><Trash2 size={16} /></button>
                          </div>
                       </div>
                    </div>
                 </Card>
              </div>

           </div>
        </div>
      </main>
    </div>
  );
}
