import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/store";
import { loadConfigs, createConfigThunk, updateConfigThunk, submitForApprovalThunk } from "@/store/configSlice";
import { getUser } from "@/lib/config-store";
import { Config } from "@/lib/types";
import ConfigTable from "@/components/ConfigTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Pencil } from "lucide-react";
import { useState } from "react";

const markets = ["DE", "SE", "UK", "US", "FR"];
const bureaus = ["Schufa", "UC", "Experian", "Equifax", "TransUnion"];

const emptyForm = {
  market: "",
  product: "",
  version: "",
  bureau: "",
  amlThreshold: "",
  minCreditScore: "",
};

export default function ConfigEditor() {
  const dispatch = useAppDispatch();
  const configs = useAppSelector((s) => s.config.configs);
  const user = getUser();

  useEffect(() => {
    if (configs.length === 0) {
      dispatch(loadConfigs());
    }
  }, [dispatch, configs.length]);

  const editorConfigs = configs.filter((c) => c.status === "draft" || c.status === "rejected");

  const [formMode, setFormMode] = useState<"hidden" | "create" | "edit">("hidden");
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openCreate = () => {
    setForm(emptyForm);
    setEditId(null);
    setFormMode("create");
  };

  const openEdit = (c: Config) => {
    setForm({
      market: c.market,
      product: c.product,
      version: c.version,
      bureau: c.bureau,
      amlThreshold: String(c.amlThreshold),
      minCreditScore: String(c.minCreditScore),
    });
    setEditId(c.id);
    setFormMode("edit");
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.market || !form.product || !form.version || !form.bureau || !form.amlThreshold || !form.minCreditScore) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      if (formMode === "create") {
        await dispatch(createConfigThunk({
          market: form.market,
          product: form.product,
          version: form.version,
          bureau: form.bureau,
          amlThreshold: Number(form.amlThreshold),
          minCreditScore: Number(form.minCreditScore),
          createdBy: user?.email || "unknown",
        })).unwrap();
        toast.success(`Config created for ${form.market} – ${form.product}`);
      } else if (formMode === "edit" && editId) {
        await dispatch(updateConfigThunk({
          id: editId,
          data: {
            market: form.market,
            product: form.product,
            version: form.version,
            bureau: form.bureau,
            amlThreshold: Number(form.amlThreshold),
            minCreditScore: Number(form.minCreditScore),
          },
        })).unwrap();
        toast.success("Config updated");
      }
    } catch {
      toast.error("Operation failed");
    }

    setFormMode("hidden");
    setForm(emptyForm);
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
                    <th key={h} className="text-left px-6 py-3 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {editorConfigs.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="px-6 py-3 font-medium">{c.market}</td>
                    <td className="px-6 py-3">{c.product}</td>
                    <td className="px-6 py-3 font-mono">{c.version}</td>
                    <td className="px-6 py-3">{c.bureau}</td>
                    <td className="px-6 py-3 font-mono">{c.amlThreshold}</td>
                    <td className="px-6 py-3 font-mono">{c.minCreditScore}</td>
                    <td className="px-6 py-3 capitalize text-xs">{c.status}</td>
                    <td className="px-6 py-3">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => openEdit(c)}>
                          <Pencil size={14} />
                        </Button>
                        {(c.status === "draft" || c.status === "rejected") && (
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
        <div className="bg-card rounded-lg border border-border">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-base font-semibold text-foreground">
              {formMode === "create" ? "New Configuration" : "Edit Configuration"}
            </h3>
          </div>
          <form onSubmit={handleSubmitForm} className="p-6 space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label>Market</Label>
                <Select value={form.market} onValueChange={(v) => setForm((f) => ({ ...f, market: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select market" /></SelectTrigger>
                  <SelectContent>
                    {markets.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Product</Label>
                <Input value={form.product} onChange={(e) => setForm((f) => ({ ...f, product: e.target.value }))} placeholder="e.g. Personal Loan" />
              </div>
              <div className="space-y-1.5">
                <Label>Version</Label>
                <Input value={form.version} onChange={(e) => setForm((f) => ({ ...f, version: e.target.value }))} placeholder="e.g. 1.0" />
              </div>
              <div className="space-y-1.5">
                <Label>Bureau</Label>
                <Select value={form.bureau} onValueChange={(v) => setForm((f) => ({ ...f, bureau: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select bureau" /></SelectTrigger>
                  <SelectContent>
                    {bureaus.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>AML Threshold</Label>
                <Input type="number" value={form.amlThreshold} onChange={(e) => setForm((f) => ({ ...f, amlThreshold: e.target.value }))} placeholder="e.g. 75" />
              </div>
              <div className="space-y-1.5">
                <Label>Min Credit Score</Label>
                <Input type="number" value={form.minCreditScore} onChange={(e) => setForm((f) => ({ ...f, minCreditScore: e.target.value }))} placeholder="e.g. 600" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setFormMode("hidden")}>Cancel</Button>
              <Button type="submit">{formMode === "create" ? "Create Config" : "Save Changes"}</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
