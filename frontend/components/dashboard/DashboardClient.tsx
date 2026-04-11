"use client";

import * as React from "react";
import { DashboardHeader } from "./DashboardHeader";
import { StatsRow } from "./StatsRow";
import { RecentClipsRow } from "./RecentClipsRow";
import { PublishQueue } from "./PublishQueue";
import { QuickActions } from "./QuickActions";
import { ActivitySidebar } from "./ActivitySidebar";

interface DashboardData {
  user: { name: string; plan: string };
  stats: any;
  recent_clips: any[];
  publish_queue: any[];
  activities: any[];
}

export function DashboardClient({ initialData }: { initialData?: DashboardData }) {
  const [data, setData] = React.useState<DashboardData | undefined>(initialData);
  const [isLoading, setIsLoading] = React.useState(!initialData);

  React.useEffect(() => {
    if (!initialData) {
      const fetchData = async () => {
        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/dashboard/summary`);
          const json = await res.json();
          setData(json);
        } catch (error) {
          console.error("Dashboard fetch failed:", error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchData();
    }
  }, [initialData]);

  return (
    <div className="flex flex-col min-h-screen bg-dashboard relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-[#05070A] bg-grid-white opacity-[0.02] pointer-events-none" />
      
      <main className="flex-1 px-4 sm:px-10 py-10 relative z-10">
        <DashboardHeader user={data?.user} isLoading={isLoading} />
        
        <div className="flex flex-col xl:flex-row gap-10">
           {/* Left Column: Main Dash */}
           <div className="flex-1 space-y-12 min-w-0">
              <StatsRow stats={data?.stats} isLoading={isLoading} />
              
              <RecentClipsRow clips={data?.recent_clips} isLoading={isLoading} />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                 <PublishQueue queue={data?.publish_queue} isLoading={isLoading} />
                 <QuickActions />
              </div>
           </div>

           {/* Right Column: Sidebar */}
           <div className="w-full xl:w-[350px] shrink-0 border-l border-white/5 xl:pl-10">
              <ActivitySidebar activities={data?.activities} isLoading={isLoading} />
           </div>
        </div>
      </main>
    </div>
  );
}
