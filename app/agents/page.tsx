import { ZnText } from "@/core/ui/ZnText";

export default function AgentsPage() {
  const agents = [
    { id: "agt_1", name: "Architect", role: "Module Generation", status: "Active" },
    { id: "agt_2", name: "Security Officer", role: "Policy Enforcement", status: "Active" },
    { id: "agt_3", name: "QA Analyst", role: "Code Validation", status: "Idle" },
    { id: "agt_4", name: "Orchestrator", role: "Task Routing", status: "Active" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <ZnText variant="title" weight="bold">
          Multi-Agent System
        </ZnText>
        <ZnText variant="subtitle">
          Manage and monitor your specialized AI agents.
        </ZnText>
      </div>

      <div className="border rounded-lg bg-card">
        <table className="w-full text-left border-collapse">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {agents.map((agent) => (
              <tr key={agent.id}>
                <td className="px-6 py-4">{agent.name}</td>
                <td className="px-6 py-4">{agent.role}</td>
                <td className="px-6 py-4">{agent.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
