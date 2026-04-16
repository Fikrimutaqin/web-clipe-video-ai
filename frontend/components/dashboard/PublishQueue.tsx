"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { PlatformBadge, Platform } from "@/components/ui/PlatformBadge";
import { Badge } from "@/components/ui/Badge";
import { CalendarClock, ChevronRight, MoreHorizontal, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import type { DashboardData } from "@/types/dashboard";

interface Props {
  queue?: DashboardData['publish_queue'];
  isLoading: boolean;
}

export function PublishQueue({ queue, isLoading }: Props) {
  if (isLoading) {
    return (
      <Card variant="flat" className="p-6 h-full border-neutral-800">
        <Skeleton className="h-6 w-40 mb-6" />
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-4 items-center">
              <Skeleton className="w-14 h-14 rounded-lg shrink-0" />
              <div className="flex-1">
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2" />
              </div>
              <Skeleton className="w-16 h-6 rounded-full" />
            </div>
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card variant="flat" className="p-6 h-full border-neutral-800 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold font-manrope text-white flex items-center gap-2">
          <CalendarClock className="w-5 h-5 text-brand-blue" />
          Publish Queue
        </h2>
        <Link href="/queue" className="text-sm font-medium text-brand-blue hover:text-brand-cyan flex items-center transition-colors">
          View All <ChevronRight className="w-4 h-4 ml-0.5" />
        </Link>
      </div>

      <div className="space-y-1 flex-1">
        {queue?.length ? queue.slice(0, 4).map((item) => (
          <div key={item.id} className="flex items-center gap-4 group p-2 -mx-2 rounded-xl hover:bg-neutral-800/50 transition-colors">
            <div className="w-14 h-14 rounded-lg bg-neutral-900 border border-neutral-800 overflow-hidden shrink-0 relative flex items-center justify-center text-neutral-600">
              {item.thumbnailUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.thumbnailUrl} alt="" className="w-full h-full object-cover" />
              ) : (
                <ImageIcon className="w-5 h-5" />
              )}
            </div>
            
            <div className="flex-1 min-w-0 pr-4">
              <h4 className="text-base font-bold text-white truncate mb-1">{item.title}</h4>
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
                <PlatformBadge platform={item.platform as Platform} />
                <span className="opacity-50">•</span>
                <span>{item.scheduledAt}</span>
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <Badge variant={item.status === 'scheduled' ? 'warning' : item.status === 'processing' ? 'info' : item.status === 'failed' ? 'error' : 'success'}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </Badge>
              <button className="text-neutral-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 p-1">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>
        )) : (
          <div className="flex flex-col items-center justify-center h-40 text-neutral-500">
            <CalendarClock className="w-10 h-10 mb-3 opacity-20" />
            <p className="text-sm">Your queue is empty</p>
          </div>
        )}
      </div>
    </Card>
  );
}
