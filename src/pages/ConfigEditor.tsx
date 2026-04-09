import { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "@/store";
import { loadConfigs, createConfigThunk, updateConfigThunk, submitForApprovalThunk } from "@/store/configSlice";
import { Config } from "@/lib/types";
import ConfigTable from "@/components/ConfigTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Pencil } from "lucide-react";

const markets = ["DE", "SE", "UK", "US", "FR", "FI"];

const emptyForm = {
  marketCode: "",
  productId: "",
  productName: "",
  minAmount: "",
  maxAmount: "",
  minTermMonths: "",
  maxTermMonths: "",
  interestRateModel: "FIXED",
  interestRateMin: "",
  interestRateMax: "",
  bureauProvider: "",
  minCreditScore: "",
  amlRiskScoreThreshold: "",
  fraudScoreThreshold: "",
};

export default function ConfigEditor() {
  const dispatch = useAppDispatch();
  const configs = useAppSelector((s) => s.config.configs);

  useEffect(() => {
    if (configs.length === 0) dispatch(loadConfigs());
  }, [dispatch, configs.length]);

  const editorConfigs = configs.filter((c) => c.status === "DRAFT" || c.status === "REJECTED");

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
      marketCode: c.marketCode,
      productId: c.productId,
      productName: c.productName,
      minAmount: String(c.product?.minAmount ?? ""),
      maxAmount: String(c.product?.maxAmount ?? ""),
      minTermMonths: String(c.product?.minTermMonths ?? ""),
      maxTermMonths: String(c.product?.maxTermMonths ?? ""),
      interestRateModel: c.product?.interestRateModel ?? "FIXED",
      interestRateMin: String(c.product?.interestRateMin ?? ""),
      interestRateMax: String(c.product?.interestRateMax ?? ""),
      bureauProvider: c.credit?.bureauProvider ?? "",
      minCreditScore: String(c.credit?.minCreditScore ?? ""),
      amlRiskScoreThreshold: String(c.fcc?.amlRiskScoreThreshold ?? ""),
      fraudScoreThreshold: String(c.fcc?.fraudScoreThreshold ?? ""),
    });
    setEditId(c.id);
    setFormMode("edit");
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.marketCode || !form.productId || !form.productName) {
      toast.error("Please fill required fields (Market, Product ID, Product Name)");
      return;
    }

    const configPayload: Partial<Config> = {
      marketCode: form.marketCode,
      productId: form.productId,
      productName: form.productName,
      product: {
        minAmount: Number(form.minAmount) || 0,
        maxAmount: Number(form.maxAmount) || 0,
        minTermMonths: Number(form.minTermMonths) || 0,
        maxTermMonths: Number(form.maxTermMonths) || 0,
        interestRateModel: form.interestRateModel,
        interestRateMin: Number(form.interestRateMin) || 0,
        interestRateMax: Number(form.interestRateMax) || 0,
      },
      credit: {
        minCreditScore: Number(form.minCreditScore) || 0,
        dtiMaxRatio: 0.4,
        bureauProvider: form.bureauProvider,
        scorecardId: "",
        decisionEngineVersion: "DSS_V2",
        bureauConsentWording: null,
      },
      fcc: {
        amlRiskScoreThreshold: Number(form.amlRiskScoreThreshold) || 0,
        fraudScoreThreshold: Number(form.fraudScoreThreshold) || 0,
        manualReviewThreshold: 50,
        sanctionsListIds: ["EU_CONSOLIDATED"],
        amlProvider: "SYMPHONY_AI",
        fraudProvider: "THREATMETRIX",
        pepDatabaseVersion: null,
      },
    };

    try {
      if (formMode === "create") {
        await dispatch(createConfigThunk(configPayload)).unwrap();
        toast.success(`Config created for ${form.marketCode} – ${form.productName}`);
      } else if (formMode === "edit" && editId) {
        await dispatch(updateConfigThunk({ id: editId, data: configPayload })).unwrap();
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

  const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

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
                    <td className="px-6 py-3">{c.productName}</td>
                    <td className="px-6 py-3 font-mono">v{c.version}</td>
                    <td className="px-6 py-3">{c.credit?.bureauProvider ?? "—"}</td>
                    <td className="px-6 py-3 font-mono">{c.fcc?.amlRiskScoreThreshold ?? "—"}</td>
                    <td className="px-6 py-3 font-mono">{c.credit?.minCreditScore ?? "—"}</td>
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
        <div className="bg-card rounded-lg border border-border">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-base font-semibold text-foreground">
              {formMode === "create" ? "New Configuration" : "Edit Configuration"}
            </h3>
          </div>
          <form onSubmit={handleSubmitForm} className="p-6 space-y-5">
            {/* Identity */}
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Identity</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label>Market</Label>
                  <Select value={form.marketCode} onValueChange={(v) => set("marketCode", v)}>
                    <SelectTrigger><SelectValue placeholder="Select market" /></SelectTrigger>
                    <SelectContent>
                      {markets.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Product ID</Label>
                  <Input value={form.productId} onChange={(e) => set("productId", e.target.value)} placeholder="e.g. PERSONAL_LOAN_V1" />
                </div>
                <div className="space-y-1.5">
                  <Label>Product Name</Label>
                  <Input value={form.productName} onChange={(e) => set("productName", e.target.value)} placeholder="e.g. Privatkredit" />
                </div>
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Product</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <Label>Min Amount</Label>
                  <Input type="number" value={form.minAmount} onChange={(e) => set("minAmount", e.target.value)} placeholder="1000" />
                </div>
                <div className="space-y-1.5">
                  <Label>Max Amount</Label>
                  <Input type="number" value={form.maxAmount} onChange={(e) => set("maxAmount", e.target.value)} placeholder="50000" />
                </div>
                <div className="space-y-1.5">
                  <Label>Min Term (months)</Label>
                  <Input type="number" value={form.minTermMonths} onChange={(e) => set("minTermMonths", e.target.value)} placeholder="12" />
                </div>
                <div className="space-y-1.5">
                  <Label>Max Term (months)</Label>
                  <Input type="number" value={form.maxTermMonths} onChange={(e) => set("maxTermMonths", e.target.value)} placeholder="84" />
                </div>
                <div className="space-y-1.5">
                  <Label>Rate Min (%)</Label>
                  <Input type="number" step="0.1" value={form.interestRateMin} onChange={(e) => set("interestRateMin", e.target.value)} placeholder="3.9" />
                </div>
                <div className="space-y-1.5">
                  <Label>Rate Max (%)</Label>
                  <Input type="number" step="0.1" value={form.interestRateMax} onChange={(e) => set("interestRateMax", e.target.value)} placeholder="14.9" />
                </div>
              </div>
            </div>

            {/* Credit & FCC */}
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Credit & Compliance</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <Label>Bureau Provider</Label>
                  <Input value={form.bureauProvider} onChange={(e) => set("bureauProvider", e.target.value)} placeholder="e.g. SCHUFA" />
                </div>
                <div className="space-y-1.5">
                  <Label>Min Credit Score</Label>
                  <Input type="number" value={form.minCreditScore} onChange={(e) => set("minCreditScore", e.target.value)} placeholder="580" />
                </div>
                <div className="space-y-1.5">
                  <Label>AML Risk Threshold</Label>
                  <Input type="number" value={form.amlRiskScoreThreshold} onChange={(e) => set("amlRiskScoreThreshold", e.target.value)} placeholder="65" />
                </div>
                <div className="space-y-1.5">
                  <Label>Fraud Score Threshold</Label>
                  <Input type="number" value={form.fraudScoreThreshold} onChange={(e) => set("fraudScoreThreshold", e.target.value)} placeholder="70" />
                </div>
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
