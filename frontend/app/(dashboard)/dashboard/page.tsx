import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { type DashboardData } from "@/types/dashboard";

// Since we are in a monorepo and might have issues with local DNS/Docker during build,
// we'll handle initial data carefully.
async function getDashboardData(): Promise<DashboardData | undefined> {
  try {
    const url = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    // Use no-store to ensure the Server Component always fetches fresh data on load
    const res = await fetch(`${url}/api/v1/dashboard/summary`, {
      cache: 'no-store'
    });
    
    if (!res.ok) return undefined;
    return await res.json() as DashboardData;
  } catch (error) {
    console.error("Server-side dashboard fetch failed:", error);
    return undefined;
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData();
  
  return (
    <DashboardClient initialData={data} />
  );
}
