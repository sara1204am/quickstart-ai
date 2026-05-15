import { ZnText } from "@/core/ui/ZnText";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <ZnText variant="title" weight="bold">
          Platform Overview
        </ZnText>
        <ZnText variant="subtitle">
          Monitor your multi-agent orchestration and dynamic module generation.
        </ZnText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Active Agents", value: "12" },
          { label: "Running Flows", value: "45" },
          { label: "System Health", value: "99.9%" },
          { label: "Governance Compliance", value: "100%" },
        ].map((stat) => (
          <div key={stat.label} className="p-6 rounded-xl border bg-card">
            <ZnText variant="body" className="text-muted-foreground">
              {stat.label}
            </ZnText>
            <ZnText variant="title" weight="bold" className="text-2xl">
              {stat.value}
            </ZnText>
          </div>
        ))}
      </div>
    </div>
  );
}
