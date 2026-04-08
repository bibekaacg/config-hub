import { getAllConfigs } from "@/lib/config-store";
import ConfigTable from "@/components/ConfigTable";

export default function AuditHistory() {
  const configs = getAllConfigs().sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-base font-semibold text-foreground">Audit History</h3>
      </div>
      <ConfigTable configs={configs} />
    </div>
  );
}
