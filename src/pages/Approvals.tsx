import { useAppSelector, useAppDispatch } from "@/store";
import { setStatus } from "@/store/configSlice";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CheckCircle, XCircle, FileText } from "lucide-react";

export default function Approvals() {
  const dispatch = useAppDispatch();
  const configs = useAppSelector((s) => s.config.configs);
  const pending = configs.filter((c) => c.status === "pending");

  const handleApprove = (id: string) => {
    dispatch(setStatus({ id, status: "approved" }));
    toast.success("Config approved");
  };

  const handleReject = (id: string) => {
    dispatch(setStatus({ id, status: "rejected" }));
    toast.success("Config rejected");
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
                <h4 className="font-semibold text-foreground">{c.market} – {c.product}</h4>
                <Badge className="bg-stat-orange/10 text-stat-orange text-xs">Pending</Badge>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-1 text-sm">
                <p><span className="text-muted-foreground">Version:</span> <span className="font-mono">{c.version}</span></p>
                <p><span className="text-muted-foreground">Bureau:</span> {c.bureau}</p>
                <p><span className="text-muted-foreground">AML Threshold:</span> <span className="font-mono">{c.amlThreshold}</span></p>
                <p><span className="text-muted-foreground">Min Score:</span> <span className="font-mono">{c.minCreditScore}</span></p>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Submitted by {c.createdBy}</p>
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
