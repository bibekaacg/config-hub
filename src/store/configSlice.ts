import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Config, ConfigStatus } from "@/lib/types";
import {
  fetchAllConfigs,
  createConfigApi,
  updateConfigApi,
  approveConfigApi,
  rejectConfigApi,
  submitForApprovalApi,
} from "@/api/configApi";

// ── Async Thunks ──

export const loadConfigs = createAsyncThunk("config/loadConfigs", async () => {
  return await fetchAllConfigs();
});

export const createConfigThunk = createAsyncThunk(
  "config/createConfig",
  async (payload: Omit<Config, "id" | "status" | "createdAt" | "updatedAt">) => {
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
  async (id: string) => {
    return await approveConfigApi(id);
  }
);

export const rejectConfigThunk = createAsyncThunk(
  "config/rejectConfig",
  async (id: string) => {
    return await rejectConfigApi(id);
  }
);

export const submitForApprovalThunk = createAsyncThunk(
  "config/submitForApproval",
  async (id: string) => {
    return await submitForApprovalApi(id);
  }
);

// ── Slice ──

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

const configSlice = createSlice({
  name: "config",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Load all
    builder.addCase(loadConfigs.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loadConfigs.fulfilled, (state, action) => {
      state.configs = action.payload;
      state.loading = false;
    });
    builder.addCase(loadConfigs.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to load configs";
    });

    // Create
    builder.addCase(createConfigThunk.fulfilled, (state, action) => {
      state.configs.push(action.payload);
    });

    // Update
    builder.addCase(updateConfigThunk.fulfilled, (state, action) => {
      const idx = state.configs.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) state.configs[idx] = action.payload;
    });

    // Approve
    builder.addCase(approveConfigThunk.fulfilled, (state, action) => {
      const idx = state.configs.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) state.configs[idx] = action.payload;
    });

    // Reject
    builder.addCase(rejectConfigThunk.fulfilled, (state, action) => {
      const idx = state.configs.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) state.configs[idx] = action.payload;
    });

    // Submit for approval
    builder.addCase(submitForApprovalThunk.fulfilled, (state, action) => {
      const idx = state.configs.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) state.configs[idx] = action.payload;
    });
  },
});

export default configSlice.reducer;
