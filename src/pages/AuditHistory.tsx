import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/store";
import { loadConfigs } from "@/store/configSlice";
import ConfigTable from "@/components/ConfigTable";

export default function AuditHistory() {
  const dispatch = useAppDispatch();
  const configs = useAppSelector((s) => s.config.configs);

  useEffect(() => {
    if (configs.length === 0) dispatch(loadConfigs());
  }, [dispatch, configs.length]);

  const sorted = [...configs].sort((a, b) => {
    const aDate = a.meta?.lastModifiedAt ?? "";
    const bDate = b.meta?.lastModifiedAt ?? "";
    return new Date(bDate).getTime() - new Date(aDate).getTime();
  });

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-base font-semibold text-foreground">Audit History</h3>
      </div>
      <ConfigTable configs={sorted} />
    </div>
  );
}
