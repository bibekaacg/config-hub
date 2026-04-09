import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/store";
import { loadPendingConfigs, approveConfigThunk, rejectConfigThunk } from "@/store/configSlice";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CheckCircle, XCircle, FileText } from "lucide-react";

export default function Approvals() {
  const dispatch = useAppDispatch();
  const configs = useAppSelector((s) => s.config.configs);
  const loading = useAppSelector((s) => s.config.loading);
  const pending = configs.filter((c) => c.status === "PENDING");

  useEffect(() => {
    dispatch(loadPendingConfigs());
  }, [dispatch]);

  const handleApprove = async (id: string) => {
    try {
      await dispatch(approveConfigThunk(id)).unwrap();
      toast.success("Config approved");
    } catch {
      toast.error("Approval failed");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await dispatch(rejectConfigThunk(id)).unwrap();
      toast.success("Config rejected");
    } catch {
      toast.error("Rejection failed");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-muted-foreground text-sm">Loading approvals...</div>
    );
  }

  if (pending.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border flex flex-col items-center justify-center py-16 text-muted-foreground">
        <FileText size={40} className="mb-3 opacity-40" />
        <p className="text-sm">No pending approvals</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-base font-semibold text-foreground">Pending Approvals</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {["Market", "Product", "Version", "Bureau", "AML Threshold", "Min Score", "Modified By", "Actions"].map((h) => (
                <th key={h} className="text-left px-6 py-3 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pending.map((c) => (
              <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                <td className="px-6 py-3 font-medium">{c.marketCode}</td>
                <td className="px-6 py-3">{c.productName}</td>
                <td className="px-6 py-3 font-mono">v{c.version}</td>
                <td className="px-6 py-3">{c.credit?.bureauProvider ?? "—"}</td>
                <td className="px-6 py-3 font-mono">{c.fcc?.amlRiskScoreThreshold ?? "—"}</td>
                <td className="px-6 py-3 font-mono">{c.credit?.minCreditScore ?? "—"}</td>
                <td className="px-6 py-3 text-xs text-muted-foreground">{c.meta?.lastModifiedBy ?? "unknown"}</td>
                <td className="px-6 py-3">
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleApprove(c.id)} title="Approve">
                      <CheckCircle size={14} className="mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleReject(c.id)} title="Reject">
                      <XCircle size={14} className="mr-1" /> Reject
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
