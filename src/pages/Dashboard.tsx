import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/store";
import { loadConfigs } from "@/store/configSlice";
import StatCard from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, FileText } from "lucide-react";

const statusColor: Record<string, string> = {
  ACTIVE: "bg-stat-green/10 text-stat-green",
  DRAFT: "bg-muted text-muted-foreground",
  PENDING: "bg-stat-orange/10 text-stat-orange",
  REJECTED: "bg-destructive/10 text-destructive",
};

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const configs = useAppSelector((s) => s.config.configs);
  const loading = useAppSelector((s) => s.config.loading);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(loadConfigs());
  }, [dispatch]);

  const stats = useMemo(() => {
    const active = configs.filter((c) => c.status === "ACTIVE").length;
    const markets = new Set(configs.filter((c) => c.status === "ACTIVE").map((c) => c.marketCode));
    const pending = configs.filter((c) => c.status === "PENDING").length;
    const products = new Set(configs.map((c) => `${c.marketCode}-${c.productId}`));
    return { active, markets: Array.from(markets), pending, totalProducts: products.size };
  }, [configs]);

  const handleEdit = (id: string) => {
    navigate("/config-editor", { state: { editId: id } });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Active Configs" value={stats.active} description="across all markets" color="green" />
        <StatCard label="Live Markets" value={stats.markets.length} description={stats.markets.join(" · ") || "none yet"} color="blue" />
        <StatCard label="Pending Approvals" value={stats.pending} description="awaiting four-eyes review" color="orange" />
        <StatCard label="Total Products" value={stats.totalProducts} description="market × product configs" color="purple" />
      </div>

      <div className="bg-card rounded-lg border border-border">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">All Configurations</h3>
          <div className="flex items-center gap-3">
            <Button onClick={() => navigate("/config-editor", { state: { action: "create" } })}>
              <Plus size={16} className="mr-1" /> Add Config
            </Button>
          </div>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-12 text-muted-foreground text-sm">Loading...</div>
        ) : configs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <FileText size={40} className="mb-3 opacity-40" />
            <p className="text-sm">No configurations yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Market", "Product", "Version", "Bureau", "AML Threshold", "Min Credit Score", "Status", "Actions"].map((h) => (
                    <th key={h} className="text-left px-6 py-3 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {configs.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-3 font-medium">{c.marketCode}</td>
                    <td className="px-6 py-3">{c.productName}</td>
                    <td className="px-6 py-3 font-mono">v{c.version}</td>
                    <td className="px-6 py-3">{c.credit?.bureauProvider ?? "—"}</td>
                    <td className="px-6 py-3 font-mono">{c.fcc?.amlRiskScoreThreshold ?? "—"}</td>
                    <td className="px-6 py-3 font-mono">{c.credit?.minCreditScore ?? "—"}</td>
                    <td className="px-6 py-3">
                      <Badge className={`${statusColor[c.status] || ""} capitalize text-xs font-medium`}>{c.status}</Badge>
                    </td>
                    <td className="px-6 py-3">
                      <Button size="sm" variant="ghost" onClick={() => handleEdit(c.id)} title="Edit configuration">
                        <Pencil size={14} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
