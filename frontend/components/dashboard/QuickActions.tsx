"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Wand2, Scissors, UploadCloud, Rocket } from "lucide-react";
import Link from "next/link";

const actions = [
  {
    title: "New Clip with AI",
    icon: Wand2,
    href: "/clip-ai",
    color: "text-brand-cyan",
    bg: "bg-brand-cyan/10",
    border: "group-hover:border-brand-cyan/50"
  },
  {
    title: "Open Editor",
    icon: Scissors,
    href: "/editor",
    color: "text-brand-indigo",
    bg: "bg-brand-indigo/10",
    border: "group-hover:border-brand-indigo/50"
  },
  {
    title: "Publish Now",
    icon: UploadCloud,
    href: "/publish",
    color: "text-brand-blue",
    bg: "bg-brand-blue/10",
    border: "group-hover:border-brand-blue/50"
  },
  {
    title: "Upgrade Plan",
    icon: Rocket,
    href: "/billing",
    color: "text-warning",
    bg: "bg-warning/10",
    border: "group-hover:border-warning/50"
  },
];

export function QuickActions() {
  return (
    <Card variant="flat" className="p-6 h-full border-neutral-800">
      <h2 className="text-xl font-bold font-manrope text-white mb-6">Quick Actions</h2>
      
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, i) => {
          const Icon = action.icon;
          return (
            <Link key={i} href={action.href} className="group outline-none">
              <div className={`flex flex-col items-center justify-center p-6 bg-background-surface hover:bg-white/[0.02] border border-neutral-800 ${action.border} rounded-2xl transition-all duration-300 cursor-pointer h-full gap-4`}>
                <div className={`p-3.5 rounded-2xl ${action.bg} ${action.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-white text-center">{action.title}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </Card>
  );
}
