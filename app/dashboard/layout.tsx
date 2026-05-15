import { Sidebar } from "@/core/layouts/Sidebar";
import { UserActions } from "@/core/layouts/UserActions";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-primary border-b border-white/10 flex items-center justify-between px-8 shadow-sm">
          <div className="text-xl font-bold text-white tracking-tight">
            AI <span className="text-white/60">Orchestra Platform</span>
          </div>
          <UserActions />
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
