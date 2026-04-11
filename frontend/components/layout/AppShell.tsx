"use client";

import * as React from "react";
import { Sidebar } from "./Sidebar";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  // Auto-collapse on smaller desktop/tablet screens
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1280 && window.innerWidth >= 1024) {
        setIsSidebarCollapsed(true);
      } else if (window.innerWidth >= 1280) {
        setIsSidebarCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial check

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex h-screen bg-background-base overflow-hidden relative selection:bg-primary/30">
      {/* Global Background Glows */}
      <div className="absolute top-[-150px] left-[30%] w-[800px] h-[600px] bg-primary/5 blur-[160px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] right-[5%] w-[500px] h-[500px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none z-0" />
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop & Tablet */}
      <Sidebar 
        className={cn(
          "hidden lg:flex shrink-0",
          isSidebarCollapsed ? "w-[80px]" : "w-[260px]"
        )}
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Sidebar - Mobile Drawer */}
      <Sidebar 
        className={cn(
          "fixed inset-y-0 left-0 z-[70] lg:hidden transition-transform duration-300",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header (Only visible on mobile) */}
        <header className="flex lg:hidden items-center justify-between p-4 bg-background-sidebar border-b border-neutral-800">
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
               <span className="text-white font-bold text-xs">C</span>
             </div>
             <span className="font-manrope font-bold text-lg text-white">ClipAI</span>
           </div>
           <button 
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             className="p-2 text-neutral-400 hover:text-white"
           >
             {isMobileMenuOpen ? <X /> : <Menu />}
           </button>
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
