"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { Plus } from "lucide-react";
import type { DashboardData } from "@/types/dashboard";

interface Props {
  user?: DashboardData['user'];
  isLoading: boolean;
}

export function DashboardHeader({ user, isLoading }: Props) {
  const formatGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const todayStr = new Intl.DateTimeFormat('en-US', {
    weekday: 'long', 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric'
  }).format(new Date());

  if (isLoading) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-5 w-48" />
        </div>
        <Skeleton className="h-11 w-36 rounded-lg" />
      </div>
    );
  }

  const name = user?.name?.split(' ')[0] || "Creator";

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl lg:text-4xl font-manrope font-bold text-white tracking-tight">
          {formatGreeting()}, <span className="text-brand-blue">{name}</span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 mt-1">
          {todayStr}
        </p>
      </div>
      <Button variant="primary" size="md" className="gap-2 shrink-0 self-start sm:self-auto rounded-xl">
        <Plus className="w-5 h-5" />
        New Clip
      </Button>
    </div>
  );
}
