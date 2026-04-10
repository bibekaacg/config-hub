import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/store";
import { loadConfigs, createConfigThunk, updateConfigThunk, submitForApprovalThunk } from "@/store/configSlice";
import { Config } from "@/lib/types";
import ConfigTable from "@/components/ConfigTable";
import ConfigForm from "@/components/ConfigForm";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Plus, Pencil } from "lucide-react";

export default function ConfigEditor() {
  const dispatch = useAppDispatch();
  const configs = useAppSelector((s) => s.config.configs);
  const location = useLocation();

  useEffect(() => {
    if (configs.length === 0) dispatch(loadConfigs());
  }, [dispatch, configs.length]);

  const editorConfigs = configs.filter((c) => c.status === "DRAFT" || c.status === "REJECTED");

  const [formMode, setFormMode] = useState<"hidden" | "create" | "edit">("hidden");
  const [editId, setEditId] = useState<string | null>(null);

  // Handle navigation state from Dashboard
  useEffect(() => {
    const state = location.state as { action?: string; editId?: string } | null;
    if (state?.action === "create") {
      setFormMode("create");
      setEditId(null);
    } else if (state?.editId) {
      setEditId(state.editId);
      setFormMode("edit");
    }
    // Clear navigation state
    window.history.replaceState({}, document.title);
  }, [location.state]);

  const openCreate = () => {
    setEditId(null);
    setFormMode("create");
  };

  const openEdit = (c: Config) => {
    setEditId(c.id);
    setFormMode("edit");
  };

  const editConfig = editId ? configs.find((c) => c.id === editId) : undefined;

  const handleSubmitForm = async (configPayload: Partial<Config>) => {
    const currentMode = formMode;
    const currentEditId = editId;
    console.log("handleSubmitForm called", { currentMode, currentEditId, configPayload });
    try {
      if (currentMode === "create") {
        await dispatch(createConfigThunk(configPayload)).unwrap();
        toast.success(`Config created for ${configPayload.marketCode} – ${configPayload.productName}`);
      } else if (currentMode === "edit" && currentEditId) {
        await dispatch(updateConfigThunk({ id: currentEditId, data: configPayload })).unwrap();
        toast.success("Config updated");
      }
    } catch (err) {
      console.error("Submit failed", err);
      toast.error("Operation failed");
    }
    setFormMode("hidden");
    setEditId(null);
  };

  const handleCancel = () => {
    setFormMode("hidden");
    setEditId(null);
  };

  const handleSubmitForApproval = async (id: string) => {
    try {
      await dispatch(submitForApprovalThunk(id)).unwrap();
      toast.success("Submitted for approval");
    } catch {
      toast.error("Submission failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card rounded-lg border border-border">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">Your Configurations</h3>
          <Button size="sm" onClick={openCreate}>
            <Plus size={16} className="mr-1" /> New Config
          </Button>
        </div>

        {editorConfigs.length === 0 ? (
          <ConfigTable configs={[]} />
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
                {editorConfigs.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="px-6 py-3 font-medium">{c.marketCode}</td>
                    <td className="px-6 py-3">{c.productId}</td>
                    <td className="px-6 py-3 font-mono">v{c.version}</td>
                    <td className="px-6 py-3">{c.newValue?.credit?.bureauProvider ?? "—"}</td>
                    <td className="px-6 py-3 font-mono">{c.newValue?.fcc?.amlRiskScoreThreshold ?? "—"}</td>
                    <td className="px-6 py-3 font-mono">{c.newValue?.credit?.minCreditScore ?? "—"}</td>
                    <td className="px-6 py-3 capitalize text-xs">{c.status}</td>
                    <td className="px-6 py-3">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => openEdit(c)}>
                          <Pencil size={14} />
                        </Button>
                        {(c.status === "DRAFT" || c.status === "REJECTED") && (
                          <Button size="sm" variant="outline" onClick={() => handleSubmitForApproval(c.id)}>
                            Submit
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {formMode !== "hidden" && (
        <ConfigForm
          mode={formMode}
          config={editConfig}
          onSubmit={handleSubmitForm}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
