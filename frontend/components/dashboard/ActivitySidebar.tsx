"use client";

import * as React from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import { Scissors, Send, Monitor, Settings, Activity } from "lucide-react";
import type { DashboardData } from "@/types/dashboard";

interface Props {
  activities?: DashboardData['activities'];
  isLoading: boolean;
}

export function ActivitySidebar({ activities, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="w-full">
        <Skeleton className="h-6 w-32 mb-8" />
        <div className="space-y-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex gap-4 items-start">
              <Skeleton className="w-10 h-10 rounded-full shrink-0" />
              <div className="flex-1 pt-1">
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!activities) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'clip_created': return <Scissors className="w-4 h-4" />;
      case 'published': return <Send className="w-4 h-4" />;
      case 'system': return <Settings className="w-4 h-4" />;
      default: return <Monitor className="w-4 h-4" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'clip_created': return "bg-brand-indigo/10 text-brand-indigo ring-brand-indigo/20";
      case 'published': return "bg-success/10 text-success ring-success/20";
      case 'system': return "bg-warning/10 text-warning ring-warning/20";
      default: return "bg-neutral-800 text-neutral-400 ring-neutral-700/50";
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold font-manrope text-white mb-6 flex items-center gap-2">
        <Activity className="w-5 h-5 text-brand-cyan" /> Activity Feed
      </h2>
      
      {/* Activity Timeline */}
      <div className="relative space-y-6 before:absolute before:inset-0 before:ml-[1.15rem] before:-translate-x-px before:w-px before:bg-neutral-800 before:h-full before:bottom-0 block">
        {activities.slice(0, 10).map((activity, idx) => (
          <div key={activity.id} className="relative flex items-start gap-5 group">
            {/* Icon */}
            <div className={`relative z-10 w-9 h-9 rounded-full ring-4 ring-[#05070A] flex items-center justify-center shrink-0 ${getColor(activity.type)}`}>
              {getIcon(activity.type)}
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0 pt-1.5 bg-transparent p-0">
              <p className="text-sm text-neutral-200 font-medium leading-snug">
                {activity.description}
              </p>
              <p className="text-xs text-neutral-500 mt-1.5 font-medium">
                {activity.timestamp}
              </p>
            </div>
          </div>
        ))}
        
        {activities.length === 0 && (
          <div className="text-neutral-500 text-sm py-4 ml-6">
            No recent activity.
          </div>
        )}
      </div>
    </div>
  );
}
