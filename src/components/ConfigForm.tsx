import { useState, useEffect } from "react";
import { Config } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, X } from "lucide-react";

const markets = ["DE", "SE", "UK", "US", "FR", "FI", "IT"];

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

interface ConfigFormProps {
  mode: "create" | "edit";
  config?: Config;
  onSubmit: (payload: Partial<Config>) => void;
  onCancel: () => void;
}

export default function ConfigForm({ mode, config, onSubmit, onCancel }: ConfigFormProps) {
  const [form, setForm] = useState(emptyForm);
  const [workflowSteps, setWorkflowSteps] = useState<string[]>([]);

  useEffect(() => {
    if (mode === "edit" && config) {
      setForm({
        marketCode: config.marketCode,
        productId: config.productId,
        productName: config.productName,
        minAmount: String(config.product?.minAmount ?? ""),
        maxAmount: String(config.product?.maxAmount ?? ""),
        minTermMonths: String(config.product?.minTermMonths ?? ""),
        maxTermMonths: String(config.product?.maxTermMonths ?? ""),
        interestRateModel: config.product?.interestRateModel ?? "FIXED",
        interestRateMin: String(config.product?.interestRateMin ?? ""),
        interestRateMax: String(config.product?.interestRateMax ?? ""),
        bureauProvider: config.credit?.bureauProvider ?? "",
        minCreditScore: String(config.credit?.minCreditScore ?? ""),
        amlRiskScoreThreshold: String(config.fcc?.amlRiskScoreThreshold ?? ""),
        fraudScoreThreshold: String(config.fcc?.fraudScoreThreshold ?? ""),
      });
      setWorkflowSteps(config.workflow?.workflowSteps ?? []);
    } else {
      setForm(emptyForm);
      setWorkflowSteps([]);
    }
  }, [mode, config]);

  const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const addWorkflowStep = () => setWorkflowSteps((s) => [...s, ""]);
  const removeWorkflowStep = (index: number) => setWorkflowSteps((s) => s.filter((_, i) => i !== index));
  const updateWorkflowStep = (index: number, value: string) =>
    setWorkflowSteps((s) => s.map((step, i) => (i === index ? value : step)));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("ConfigForm handleSubmit triggered", { mode, marketCode: form.marketCode, productId: form.productId, productName: form.productName });
    if (!form.marketCode || !form.productId || !form.productName) {
      toast.error("Please fill required fields (Market, Product ID, Product Name)");
      return;
    }

    const filteredSteps = workflowSteps.filter((s) => s.trim() !== "");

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
      workflow: {
        idvEnabled: config?.workflow?.idvEnabled ?? true,
        idvProvider: config?.workflow?.idvProvider ?? "SIGNICAT_EID",
        signicatProfile: config?.workflow?.signicatProfile ?? "",
        amlEnabled: config?.workflow?.amlEnabled ?? true,
        fraudCheckEnabled: config?.workflow?.fraudCheckEnabled ?? true,
        pepScreeningEnabled: config?.workflow?.pepScreeningEnabled ?? true,
        eSigningEnabled: config?.workflow?.eSigningEnabled ?? true,
        signingProvider: config?.workflow?.signingProvider ?? "SIGNICAT_SIGN",
        documentSet: config?.workflow?.documentSet ?? "",
        brokerCallbackEnabled: config?.workflow?.brokerCallbackEnabled ?? false,
        outboundSalesEnabled: config?.workflow?.outboundSalesEnabled ?? false,
        referralPortalEnabled: config?.workflow?.referralPortalEnabled ?? false,
        workflowSteps: filteredSteps.length > 0 ? filteredSteps : null,
      },
      credit: {
        minCreditScore: Number(form.minCreditScore) || 0,
        dtiMaxRatio: config?.credit?.dtiMaxRatio ?? 0.4,
        bureauProvider: form.bureauProvider,
        scorecardId: config?.credit?.scorecardId ?? "",
        decisionEngineVersion: config?.credit?.decisionEngineVersion ?? "DSS_V2",
        bureauConsentWording: config?.credit?.bureauConsentWording ?? null,
      },
      fcc: {
        amlRiskScoreThreshold: Number(form.amlRiskScoreThreshold) || 0,
        fraudScoreThreshold: Number(form.fraudScoreThreshold) || 0,
        manualReviewThreshold: config?.fcc?.manualReviewThreshold ?? 50,
        sanctionsListIds: config?.fcc?.sanctionsListIds ?? ["EU_CONSOLIDATED"],
        amlProvider: config?.fcc?.amlProvider ?? "SYMPHONY_AI",
        fraudProvider: config?.fcc?.fraudProvider ?? "THREATMETRIX",
        pepDatabaseVersion: config?.fcc?.pepDatabaseVersion ?? null,
      },
    };

    onSubmit(configPayload);
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-base font-semibold text-foreground">
          {mode === "create" ? "New Configuration" : "Edit Configuration"}
        </h3>
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-5">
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

        {/* Workflow Steps */}
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Workflow Steps</h4>
          <div className="space-y-2">
            {workflowSteps.map((step, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  value={step}
                  onChange={(e) => updateWorkflowStep(index, e.target.value)}
                  placeholder={`Step ${index + 1} (e.g. AML, FRAUD, CREDIT)`}
                  className="flex-1"
                />
                <Button type="button" size="icon" variant="ghost" onClick={() => removeWorkflowStep(index)} className="shrink-0 text-destructive hover:text-destructive">
                  <X size={16} />
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={addWorkflowStep}>
              <Plus size={14} className="mr-1" /> Add Step
            </Button>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="submit">{mode === "create" ? "Create Config" : "Save Changes"}</Button>
        </div>
      </form>
    </div>
  );
}
