import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Config } from "@/lib/types";
import {
  fetchAllConfigs,
  fetchPendingConfigs,
  fetchAuditHistoryConfigs,
  createConfigApi,
  updateConfigApi,
  approveConfigApi,
  rejectConfigApi,
  submitForApprovalApi,
} from "@/api/configApi";

export const loadPendingConfigs = createAsyncThunk("config/loadPendingConfigs", async () => {
  return await fetchPendingConfigs();
});

export const loadConfigs = createAsyncThunk("config/loadConfigs", async () => {
  return await fetchAllConfigs();
});

export const loadAuditHistory = createAsyncThunk("config/loadAuditHistory", async () => {
  return await fetchAuditHistoryConfigs();
});

export const createConfigThunk = createAsyncThunk(
  "config/createConfig",
  async (payload: Partial<Config>) => {
    return await createConfigApi(payload);
  }
);

export const updateConfigThunk = createAsyncThunk(
  "config/updateConfig",
  async ({ id, data }: { id: string; data: Partial<Config> }) => {
    return await updateConfigApi(id, data);
  }
);

export const approveConfigThunk = createAsyncThunk(
  "config/approveConfig",
  async (id: string) => await approveConfigApi(id)
);

export const rejectConfigThunk = createAsyncThunk(
  "config/rejectConfig",
  async (id: string) => await rejectConfigApi(id)
);

export const submitForApprovalThunk = createAsyncThunk(
  "config/submitForApproval",
  async (id: string) => await submitForApprovalApi(id)
);

interface ConfigState {
  configs: Config[];
  loading: boolean;
  error: string | null;
}

const initialState: ConfigState = {
  configs: [],
  loading: false,
  error: null,
};

const updateById = (configs: Config[], payload: Config) => {
  const idx = configs.findIndex((c) => c.id === payload.id);
  if (idx !== -1) configs[idx] = payload;
};

const configSlice = createSlice({
  name: "config",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadConfigs.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(loadConfigs.fulfilled, (state, action) => { state.configs = action.payload; state.loading = false; });
    builder.addCase(loadConfigs.rejected, (state, action) => { state.loading = false; state.error = action.error.message || "Failed to load configs"; });
    builder.addCase(loadPendingConfigs.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(loadPendingConfigs.fulfilled, (state, action) => { state.configs = action.payload; state.loading = false; });
    builder.addCase(loadPendingConfigs.rejected, (state, action) => { state.loading = false; state.error = action.error.message || "Failed to load pending configs"; });
    builder.addCase(loadAuditHistory.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(loadAuditHistory.fulfilled, (state, action) => { state.configs = action.payload; state.loading = false; });
    builder.addCase(loadAuditHistory.rejected, (state, action) => { state.loading = false; state.error = action.error.message || "Failed to load audit history"; });
    builder.addCase(createConfigThunk.fulfilled, (state, action) => { state.configs.push(action.payload); });
    builder.addCase(updateConfigThunk.fulfilled, (state, action) => { updateById(state.configs, action.payload); });
    builder.addCase(approveConfigThunk.fulfilled, (state, action) => { updateById(state.configs, action.payload); });
    builder.addCase(rejectConfigThunk.fulfilled, (state, action) => { updateById(state.configs, action.payload); });
    builder.addCase(submitForApprovalThunk.fulfilled, (state, action) => { updateById(state.configs, action.payload); });
  },
});

export default configSlice.reducer;
