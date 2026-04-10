import { Config } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";

const statusColor: Record<string, string> = {
  ACTIVE: "bg-stat-green/10 text-stat-green",
  DRAFT: "bg-muted text-muted-foreground",
  PENDING: "bg-stat-orange/10 text-stat-orange",
  REJECTED: "bg-destructive/10 text-destructive",
};

export default function ConfigTable({ configs }: { configs: Config[] }) {
  if (configs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
        <FileText size={40} className="mb-3 opacity-40" />
        <p className="text-sm">No configurations yet</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {["Market", "Product", "Version", "Bureau", "AML Threshold", "Min Credit Score", "Status"].map((h) => (
              <th key={h} className="text-left px-6 py-3 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {configs.map((c) => (
            <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
              <td className="px-6 py-3 font-medium">{c.marketCode}</td>
              <td className="px-6 py-3">{c.productId}</td>
              <td className="px-6 py-3 font-mono">v{c.version}</td>
              <td className="px-6 py-3">{c.newValue?.credit?.bureauProvider ?? "—"}</td>
              <td className="px-6 py-3 font-mono">{c.newValue?.fcc?.amlRiskScoreThreshold ?? "—"}</td>
              <td className="px-6 py-3 font-mono">{c.newValue?.credit?.minCreditScore ?? "—"}</td>
              <td className="px-6 py-3">
                <Badge className={`${statusColor[c.status] || ""} capitalize text-xs font-medium`}>
                  {c.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
