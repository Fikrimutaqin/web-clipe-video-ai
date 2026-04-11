import { DashboardClient } from "@/components/dashboard/DashboardClient";

// Since we are in a monorepo and might have issues with local DNS/Docker during build,
// we'll handle initial data carefully.
async function getDashboardData() {
  try {
    // In production/docker this would be the internal service name
    // For local dev, we use localhost
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/v1/dashboard/summary`, {
      cache: 'no-store' // Ensure fresh data
    });
    
    if (!res.ok) return undefined;
    return res.json();
  } catch (error) {
    console.error("Server-side dashboard fetch failed:", error);
    return undefined;
  }
}

export default async function DashboardPage() {
  // Fetch initial data on the server
  const data = await getDashboardData();

  return (
    <DashboardClient initialData={data} />
  );
}
