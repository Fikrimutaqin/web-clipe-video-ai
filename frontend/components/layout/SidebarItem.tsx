"use client";

import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  href: string;
  isActive?: boolean;
  isCollapsed?: boolean;
}

export function SidebarItem({
  icon: Icon,
  label,
  href,
  isActive,
  isCollapsed,
}: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-3 py-3 rounded-xl transition-all group relative",
        isActive 
          ? "bg-primary/10 text-primary shadow-[inset_0_0_12px_rgba(79,128,255,0.05)]" 
          : "text-neutral-500 hover:text-white hover:bg-white/5",
        isCollapsed && "justify-center px-0"
      )}
    >
      {/* Active Indicator Bar */}
      {isActive && (
        <div className="absolute left-[-12px] top-1/4 bottom-1/4 w-1 bg-brand-cyan rounded-r-full shadow-glow-cyan" />
      )}

      <Icon 
        size={20} 
        className={cn(
          "shrink-0 transition-transform group-hover:scale-110",
          isActive ? "text-primary" : "text-neutral-500 group-hover:text-white"
        )} 
      />
      {!isCollapsed && (
        <span className={cn(
          "text-sm font-bold font-manrope transition-colors",
          isActive ? "text-white" : "text-neutral-500 group-hover:text-white"
        )}>
          {label}
        </span>
      )}
      
      {/* Tooltip for collapsed state would go here */}
    </Link>
  );
}
