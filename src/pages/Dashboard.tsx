import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/store";
import { loadConfigs } from "@/store/configSlice";
import StatCard from "@/components/StatCard";
import ConfigTable from "@/components/ConfigTable";
import { Button } from "@/components/ui/button";
import { Plus, Pencil } from "lucide-react";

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
            <Button variant="outline" onClick={() => navigate("/config-editor")}>
              <Pencil size={16} className="mr-1" /> Edit Config
            </Button>
          </div>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-12 text-muted-foreground text-sm">Loading...</div>
        ) : (
          <ConfigTable configs={configs} />
        )}
      </div>
    </div>
  );
}
