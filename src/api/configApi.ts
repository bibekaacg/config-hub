import axios from "axios";
import { Config, ConfigStatus } from "@/lib/types";

// ── Stub base URL – replace with your actual API endpoint ──
const API_BASE = "/api/configs";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

// ── Stub data (mirrors Redux dummy data) ──
let stubConfigs: Config[] = [
  {
    id: "cfg-001",
    market: "DE",
    product: "Personal Loan",
    version: "1.0",
    bureau: "Schufa",
    amlThreshold: 75,
    minCreditScore: 650,
    status: "approved",
    createdBy: "editor@bank.com",
    createdAt: "2025-12-01T10:00:00Z",
    updatedAt: "2025-12-02T14:00:00Z",
  },
  {
    id: "cfg-002",
    market: "SE",
    product: "Mortgage",
    version: "2.1",
    bureau: "UC",
    amlThreshold: 80,
    minCreditScore: 700,
    status: "approved",
    createdBy: "editor@bank.com",
    createdAt: "2025-11-15T09:00:00Z",
    updatedAt: "2025-11-20T11:00:00Z",
  },
  {
    id: "cfg-003",
    market: "UK",
    product: "Credit Card",
    version: "1.2",
    bureau: "Experian",
    amlThreshold: 60,
    minCreditScore: 580,
    status: "pending",
    createdBy: "editor@bank.com",
    createdAt: "2026-01-10T08:00:00Z",
    updatedAt: "2026-01-10T08:00:00Z",
  },
  {
    id: "cfg-004",
    market: "US",
    product: "Auto Loan",
    version: "3.0",
    bureau: "TransUnion",
    amlThreshold: 70,
    minCreditScore: 620,
    status: "draft",
    createdBy: "editor@bank.com",
    createdAt: "2026-02-05T12:00:00Z",
    updatedAt: "2026-02-05T12:00:00Z",
  },
  {
    id: "cfg-005",
    market: "FR",
    product: "Personal Loan",
    version: "1.0",
    bureau: "Equifax",
    amlThreshold: 65,
    minCreditScore: 600,
    status: "rejected",
    createdBy: "editor@bank.com",
    createdAt: "2026-03-01T07:00:00Z",
    updatedAt: "2026-03-02T09:00:00Z",
  },
  {
    id: "cfg-006",
    market: "DE",
    product: "Business Loan",
    version: "1.1",
    bureau: "Schufa",
    amlThreshold: 85,
    minCreditScore: 720,
    status: "pending",
    createdBy: "editor@bank.com",
    createdAt: "2026-03-20T10:00:00Z",
    updatedAt: "2026-03-20T10:00:00Z",
  },
];

// ── Toggle: set to true when real API is available ──
const USE_REAL_API = false;

// ── GET all configs ──
export async function fetchAllConfigs(): Promise<Config[]> {
  if (!USE_REAL_API) {
    return Promise.resolve([...stubConfigs]);
  }
  //TODO : Biswas add real API call here
  const { data } = await api.get<Config[]>("/");
  return data;
}

// ── POST create config ──
export async function createConfigApi(
  payload: Omit<Config, "id" | "status" | "createdAt" | "updatedAt">
): Promise<Config> {
  if (!USE_REAL_API) {
    const newConfig: Config = {
      ...payload,
      id: crypto.randomUUID(),
      status: "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    stubConfigs.push(newConfig);
    return Promise.resolve(newConfig);
  }
  //TODO : Biswas add real API call here
  const { data } = await api.post<Config>("/", payload);
  return data;
}

// ── PUT update config ──
export async function updateConfigApi(
  id: string,
  payload: Partial<Config>
): Promise<Config> {
  if (!USE_REAL_API) {
    const idx = stubConfigs.findIndex((c) => c.id === id);
    if (idx === -1) throw new Error("Config not found");
    stubConfigs[idx] = { ...stubConfigs[idx], ...payload, updatedAt: new Date().toISOString() };
    return Promise.resolve({ ...stubConfigs[idx] });
  }
  const { data } = await api.put<Config>(`/${id}`, payload);
  return data;
}

// ── PATCH approve config ──
export async function approveConfigApi(id: string): Promise<Config> {
  if (!USE_REAL_API) {
    return updateConfigApi(id, { status: "approved" });
  }
  const { data } = await api.patch<Config>(`/${id}/approve`);
  return data;
}

// ── PATCH reject config ──
export async function rejectConfigApi(id: string): Promise<Config> {
  if (!USE_REAL_API) {
    return updateConfigApi(id, { status: "rejected" });
  }
  const { data } = await api.patch<Config>(`/${id}/reject`);
  return data;
}

// ── PATCH submit for approval ──
export async function submitForApprovalApi(id: string): Promise<Config> {
  if (!USE_REAL_API) {
    return updateConfigApi(id, { status: "pending" });
  }
  const { data } = await api.patch<Config>(`/${id}/submit`);
  return data;
}
