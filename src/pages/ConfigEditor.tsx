import { useState } from "react";
import { getAllConfigs, createConfig, submitForApproval, getUser } from "@/lib/config-store";
import ConfigTable from "@/components/ConfigTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus } from "lucide-react";

const markets = ["DE", "SE", "UK", "US", "FR"];
const bureaus = ["Schufa", "UC", "Experian", "Equifax", "TransUnion"];

export default function ConfigEditor() {
  const [configs, setConfigs] = useState(getAllConfigs);
  const [open, setOpen] = useState(false);
  const user = getUser();

  const editorConfigs = configs.filter((c) => c.status === "draft" || c.status === "rejected");

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newConfig = createConfig({
      market: fd.get("market") as string,
      product: fd.get("product") as string,
      version: fd.get("version") as string,
      bureau: fd.get("bureau") as string,
      amlThreshold: Number(fd.get("amlThreshold")),
      minCreditScore: Number(fd.get("minCreditScore")),
      createdBy: user?.email || "unknown",
    });
    setConfigs(getAllConfigs());
    setOpen(false);
    toast.success(`Config created for ${newConfig.market} – ${newConfig.product}`);
  };

  const handleSubmit = (id: string) => {
    submitForApproval(id);
    setConfigs(getAllConfigs());
    toast.success("Submitted for approval");
  };

  return (
    <div className="space-y-6">
      <div className="bg-card rounded-lg border border-border">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">Your Configurations</h3>
          <Button size="sm" onClick={() => setOpen(true)}>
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
                      {(c.status === "draft" || c.status === "rejected") && (
                        <Button size="sm" variant="outline" onClick={() => handleSubmit(c.id)}>
                          Submit
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>New Configuration</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="market">Market</Label>
                <Select name="market" required>
                  <SelectTrigger><SelectValue placeholder="Select market" /></SelectTrigger>
                  <SelectContent>
                    {markets.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="product">Product</Label>
                <Input name="product" placeholder="e.g. Personal Loan" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="version">Version</Label>
                <Input name="version" placeholder="e.g. 1.0" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bureau">Bureau</Label>
                <Select name="bureau" required>
                  <SelectTrigger><SelectValue placeholder="Select bureau" /></SelectTrigger>
                  <SelectContent>
                    {bureaus.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="amlThreshold">AML Threshold</Label>
                <Input name="amlThreshold" type="number" placeholder="e.g. 75" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="minCreditScore">Min Credit Score</Label>
                <Input name="minCreditScore" type="number" placeholder="e.g. 600" required />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Create Config</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
