import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Config, ConfigStatus } from "@/lib/types";

const dummyConfigs: Config[] = [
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

interface ConfigState {
  configs: Config[];
}

const initialState: ConfigState = {
  configs: dummyConfigs,
};

const configSlice = createSlice({
  name: "config",
  initialState,
  reducers: {
    addConfig(state, action: PayloadAction<Omit<Config, "id" | "status" | "createdAt" | "updatedAt">>) {
      state.configs.push({
        ...action.payload,
        id: crypto.randomUUID(),
        status: "draft",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    },
    updateConfig(state, action: PayloadAction<{ id: string; data: Partial<Config> }>) {
      const idx = state.configs.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) {
        state.configs[idx] = { ...state.configs[idx], ...action.payload.data, updatedAt: new Date().toISOString() };
      }
    },
    setStatus(state, action: PayloadAction<{ id: string; status: ConfigStatus }>) {
      const idx = state.configs.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) {
        state.configs[idx].status = action.payload.status;
        state.configs[idx].updatedAt = new Date().toISOString();
      }
    },
  },
});

export const { addConfig, updateConfig, setStatus } = configSlice.actions;
export default configSlice.reducer;
