"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Zap,
  Edit3,
  Send,
  HardDrive,
  Grid,
  CreditCard,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  AudioWaveform as Wave
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SidebarItem } from "./SidebarItem";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

type Plan = 'Free' | 'Starter' | 'Creator Pro' | 'Team';

interface SidebarProps {
  className?: string;
  isCollapsed?: boolean;
  onToggle?: () => void;
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Zap, label: "Clip AI", href: "/clip-ai" },
  { icon: Edit3, label: "Editor", href: "/editor" },
  { icon: Send, label: "Publish", href: "/publish" },
  { icon: HardDrive, label: "Storage", href: "/storage" },
  { icon: Grid, label: "Templates", href: "/templates" },
];

const bottomNavItems = [
  { icon: CreditCard, label: "Plans & Billing", href: "/billing" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar({ className, isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const userPlan: Plan = "Creator Pro"; // Hardcoded for demo to match Figma

  const getPlanVariant = (plan: Plan) => {
    switch (plan) {
      case "Free": return "neutral";
      case "Starter": return "info";
      case "Creator Pro": return "info"; // In Figma it's purple/blue, our 'info' handles this
      case "Team": return "warning"; // Gold
      default: return "neutral";
    }
  };

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-background-sidebar border-r border-neutral-800 transition-all duration-300 relative",
        isCollapsed ? "w-[80px]" : "w-[260px]",
        className
      )}
    >
      {/* Logo Section */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-ai flex items-center justify-center shrink-0 shadow-glow">
          <Wave className="text-white w-6 h-6" />
        </div>
        {!isCollapsed && (
          <span className="font-manrope font-extrabold text-xl text-white tracking-tight">
            ClipAI
          </span>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 space-y-1 mt-4">
        {navItems.map((item) => (
          <SidebarItem
            key={item.href}
            {...item}
            isActive={pathname.startsWith(item.href)}
            isCollapsed={isCollapsed}
          />
        ))}
      </nav>

      {/* Bottom Actions & User Profile */}
      <div className="px-3 border-t border-neutral-800 py-4 space-y-1">
        {bottomNavItems.map((item) => (
          <SidebarItem
            key={item.href}
            {...item}
            isActive={pathname.startsWith(item.href)}
            isCollapsed={isCollapsed}
          />
        ))}

        <div className="pt-4 mt-4 border-t border-neutral-800">
          <div className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-xl transition-all",
            !isCollapsed && "bg-white/5 border border-white/5"
          )}>
            <div className="relative shrink-0">
              <div className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center text-white font-bold">
                AR
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success border-2 border-background-sidebar rounded-full" />
            </div>

            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate font-manrope">Alex Rivera</p>
                <div className="mt-1">
                  <Badge variant={getPlanVariant(userPlan)} className="text-[10px] px-1.5 py-0">
                    {userPlan}
                  </Badge>
                </div>
              </div>
            )}

            {!isCollapsed && (
              <button 
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="text-neutral-500 hover:text-white transition-colors"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Collapse Toggle (Desktop) */}
      <button
        onClick={onToggle}
        className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-neutral-800 border border-neutral-700 rounded-full items-center justify-center text-neutral-400 hover:text-white shadow-xl z-50 transition-colors"
      >
        {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}
