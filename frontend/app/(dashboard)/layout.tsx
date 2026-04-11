import { AppShell } from "@/components/layout/AppShell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell>
      {/* Background Glow */}
      <div className="absolute top-[-100px] right-[10%] w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-[-50px] left-[20%] w-[400px] h-[400px] bg-brand-cyan/10 blur-[120px] rounded-full pointer-events-none" />
      
      {children}
    </AppShell>
  );
}
