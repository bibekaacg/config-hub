import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/store";
import { loadAuditHistory } from "@/store/configSlice";
import ConfigTable from "@/components/ConfigTable";

export default function AuditHistory() {
  const dispatch = useAppDispatch();
  const configs = useAppSelector((s) => s.config.configs);
  const loading = useAppSelector((s) => s.config.loading);

  useEffect(() => {
    dispatch(loadAuditHistory());
  }, [dispatch]);

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-base font-semibold text-foreground">Audit History</h3>
      </div>
      {loading ? (
        <div className="p-6 text-center text-muted-foreground">Loading…</div>
      ) : (
        <ConfigTable configs={configs} />
      )}
    </div>
  );
}
