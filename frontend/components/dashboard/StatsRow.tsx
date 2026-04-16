"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { StorageBar } from "@/components/ui/StorageBar";
import { TrendingUp, TrendingDown, Video, Send, HardDrive, Zap } from "lucide-react";
import type { DashboardData } from "@/types/dashboard";

interface Props {
  stats?: DashboardData['stats'];
  isLoading: boolean;
}

export function StatsRow({ stats, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="p-6">
            <div className="flex justify-between items-start mb-4">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-8 rounded-lg" />
            </div>
            <Skeleton className="h-8 w-16 mb-2" />
            <Skeleton className="h-4 w-28" />
          </Card>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const totalClips = stats.totalClips || { value: 0, trend: 0 };
  const postsPublished = stats.postsPublished || { value: 0, platforms: [] };
  const storageUsed = stats.storageUsed || { usedGB: 0, totalGB: 100 };
  const avgViralityScore = stats.avgViralityScore || { value: 0, label: "Medium" };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Clips */}
      <Card className="p-5">
        <div className="flex justify-between items-start mb-4">
          <p className="text-sm font-medium text-neutral-400 tracking-wide">Total Clips</p>
          <div className="p-2 bg-brand-blue/10 rounded-lg text-brand-blue">
            <Video className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <h2 className="text-3xl font-bold font-manrope text-white">{totalClips.value}</h2>
          <span className={`text-xs font-bold flex items-center ${totalClips.trend >= 0 ? "text-success" : "text-error"}`}>
            {totalClips.trend >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {Math.abs(totalClips.trend)}%
          </span>
        </div>
      </Card>

      {/* Posts Published */}
      <Card className="p-5">
        <div className="flex justify-between items-start mb-4">
          <p className="text-sm font-medium text-neutral-400 tracking-wide">Posts Published</p>
          <div className="p-2 bg-brand-cyan/10 rounded-lg text-brand-cyan">
            <Send className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <h2 className="text-3xl font-bold font-manrope text-white">{postsPublished.value}</h2>
        </div>
        <p className="text-xs text-neutral-400 mt-2">
          Across {postsPublished.platforms?.length || 0} platform{(postsPublished.platforms?.length || 0) !== 1 ? 's' : ''}
        </p>
      </Card>

      {/* Storage Used */}
      <Card className="p-5">
        <div className="flex justify-between items-start mb-4">
          <p className="text-sm font-medium text-neutral-400 tracking-wide">Storage Used</p>
          <div className="p-2 bg-neutral-800 rounded-lg text-neutral-400">
            <HardDrive className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-1 mb-3">
          <h2 className="text-3xl font-bold font-manrope text-white">{storageUsed.usedGB}</h2>
          <span className="text-sm text-neutral-400">/ {storageUsed.totalGB} GB</span>
        </div>
        <StorageBar used={storageUsed.usedGB} total={storageUsed.totalGB} />
      </Card>

      {/* Avg Virality */}
      <Card className="p-5 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <p className="text-sm font-medium text-neutral-400 tracking-wide">Avg Virality</p>
          <div className="p-2 bg-warning/10 rounded-lg text-warning">
            <Zap className="w-4 h-4" />
          </div>
        </div>
        <div>
          <div className="flex items-baseline gap-2 mb-2">
            <h2 className="text-3xl font-bold font-manrope text-white">{avgViralityScore.value}</h2>
            <span className="text-xs text-neutral-400 font-medium">{avgViralityScore.label}</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div className="h-full bg-success transition-all duration-500" style={{ width: `${avgViralityScore.value}%` }} />
          </div>
        </div>
      </Card>
    </div>
  );
}
