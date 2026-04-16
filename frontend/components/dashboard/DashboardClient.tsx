"use client";

import * as React from "react";
import { DashboardHeader } from "./DashboardHeader";
import { StatsRow } from "./StatsRow";
import { RecentClipsRow } from "./RecentClipsRow";
import { PublishQueue } from "./PublishQueue";
import { QuickActions } from "./QuickActions";
import { ActivitySidebar } from "./ActivitySidebar";
import type { DashboardData } from "@/types/dashboard";

export function DashboardClient({ initialData }: { initialData?: DashboardData }) {
  const [data, setData] = React.useState<DashboardData | undefined>(initialData);
  const [isLoading, setIsLoading] = React.useState(!initialData);

  React.useEffect(() => {
    if (!initialData) {
      const fetchData = async () => {
        try {
          const url = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
          const res = await fetch(`${url}/api/v1/dashboard/summary`);
          if (res.ok) {
            const json = await res.json();
            setData(json);
          }
        } catch (error) {
          console.error("Dashboard fetch failed:", error);
        } finally {
          setIsLoading(false);
        }
      };
      // Fetch only if it wasn't pre-fetched seamlessly
      fetchData();
    }
  }, [initialData]);

  return (
    <div className="flex flex-col min-h-screen bg-background relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-[#05070A] opacity-5 pointer-events-none" />
      
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <DashboardHeader user={data?.user} isLoading={isLoading} />
        
        <div className="flex flex-col xl:flex-row gap-8 mt-8">
           {/* Left Column: Main Dash */}
           <div className="flex-1 min-w-0 space-y-8">
              <StatsRow stats={data?.stats} isLoading={isLoading} />
              
              <RecentClipsRow clips={data?.recent_clips} isLoading={isLoading} />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <PublishQueue queue={data?.publish_queue} isLoading={isLoading} />
                 <QuickActions />
              </div>
           </div>

           {/* Right Column: Sidebar Activity Feed */}
           <div className="w-full xl:w-[320px] 2xl:w-[380px] hover:overflow-visible transition-colors shrink-0 xl:border-l border-neutral-800 xl:pl-8">
              <ActivitySidebar activities={data?.activities} isLoading={isLoading} />
           </div>
        </div>
      </main>
    </div>
  );
}
