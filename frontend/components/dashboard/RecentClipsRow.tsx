"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { PlatformBadge, Platform } from "@/components/ui/PlatformBadge";
import { ViralityScore } from "@/components/ui/ViralityScore";
import { Badge } from "@/components/ui/Badge";
import { ChevronRight, Play, Upload } from "lucide-react";
import type { DashboardData } from "@/types/dashboard";
import Link from "next/link";

interface Props {
  clips?: DashboardData['recent_clips'];
  isLoading: boolean;
}

export function RecentClipsRow({ clips, isLoading }: Props) {
  if (isLoading) {
    return (
      <section>
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="h-6 w-32" />
        </div>
        <div className="flex gap-4 overflow-x-hidden">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="min-w-[280px] sm:min-w-[320px] shrink-0">
              <Skeleton className="aspect-video w-full mb-3 rounded-xl" />
              <Skeleton className="h-5 w-48 mb-3" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-6 w-16" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!clips || clips.length === 0) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold font-manrope text-white">Recent Clips</h2>
        <Link href="/clips" className="text-sm font-medium text-brand-blue hover:text-brand-cyan flex items-center gap-1 transition-colors">
          View All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory">
        {clips.map((clip) => (
          <div key={clip.id} className="min-w-[280px] sm:min-w-[340px] max-w-[340px] shrink-0 group snap-start cursor-pointer hover:-translate-y-1 transition-transform">
            <div className="relative aspect-video rounded-xl bg-neutral-900 border border-neutral-800 overflow-hidden mb-3">
              {clip.thumbnailUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={clip.thumbnailUrl} alt={clip.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-neutral-700">
                  <Play className="w-10 h-10" />
                </div>
              )}
              
              {/* Overlays top */}
              <div className="absolute top-3 left-3 right-3 flex justify-between items-start pointer-events-none">
                 <Badge variant="neutral" className="bg-black/50 backdrop-blur-md text-white border-transparent shadow-sm">
                   {clip.duration}
                 </Badge>
                 <ViralityScore score={clip.viralityScore} className="bg-black/50 backdrop-blur-md shadow-sm" showIcon />
              </div>
              
              {/* Hover quick action overlay */}
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                <Button variant="primary" size="sm" className="gap-2 shadow-xl scale-95 group-hover:scale-100 transition-transform">
                  <Upload className="w-4 h-4" /> Quick Publish
                </Button>
              </div>
            </div>
            
            <div className="px-1">
              <h3 className="text-base font-bold text-white mb-2 line-clamp-1 group-hover:text-brand-blue transition-colors px-0.5">
                {clip.title}
              </h3>
              <div className="flex gap-2 flex-wrap">
                {clip.platforms.map(p => (
                  <PlatformBadge key={p} platform={p as Platform} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
