import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/store";
import { loadConfigs, approveConfigThunk, rejectConfigThunk } from "@/store/configSlice";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CheckCircle, XCircle, FileText } from "lucide-react";

export default function Approvals() {
  const dispatch = useAppDispatch();
  const configs = useAppSelector((s) => s.config.configs);
  const pending = configs.filter((c) => c.status === "PENDING");

  useEffect(() => {
    if (configs.length === 0) dispatch(loadConfigs());
  }, [dispatch, configs.length]);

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

  if (pending.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border flex flex-col items-center justify-center py-16 text-muted-foreground">
        <FileText size={40} className="mb-3 opacity-40" />
        <p className="text-sm">No pending approvals</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {pending.map((c) => (
        <div key={c.id} className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h4 className="font-semibold text-foreground">{c.marketCode} – {c.productName}</h4>
                <Badge className="bg-stat-orange/10 text-stat-orange text-xs">Pending</Badge>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-1 text-sm">
                <p><span className="text-muted-foreground">Version:</span> <span className="font-mono">v{c.version}</span></p>
                <p><span className="text-muted-foreground">Bureau:</span> {c.credit?.bureauProvider ?? "—"}</p>
                <p><span className="text-muted-foreground">AML Threshold:</span> <span className="font-mono">{c.fcc?.amlRiskScoreThreshold ?? "—"}</span></p>
                <p><span className="text-muted-foreground">Min Score:</span> <span className="font-mono">{c.credit?.minCreditScore ?? "—"}</span></p>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Modified by {c.meta?.lastModifiedBy ?? "unknown"}</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => handleReject(c.id)}>
                <XCircle size={14} className="mr-1" /> Reject
              </Button>
              <Button size="sm" onClick={() => handleApprove(c.id)}>
                <CheckCircle size={14} className="mr-1" /> Approve
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
