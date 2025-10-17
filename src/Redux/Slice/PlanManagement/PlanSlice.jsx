import { createSlice } from "@reduxjs/toolkit";
import { fetchFilterPlan, fetchPlan, fetchSearchPlan } from "./PlanThunk";

const PlanSlice = createSlice({
  name: "plans",
  initialState: {
    plan: [],
    plan_loading: false,
    plan_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlan.pending, (state) => {
        state.plan_loading = true;
        state.plan_error = null;
      })
      .addCase(fetchPlan.fulfilled, (state, action) => {
        state.plan_loading = false;
        state.plan = action.payload || [];
      })
      .addCase(fetchPlan.rejected, (state, action) => {
        state.plan_loading = false;
        state.plan_error = action.payload || "Failed to fetch employee data";
      })
      .addCase(fetchSearchPlan.fulfilled, (state, action) => {
        state.plan = action.payload;
        state.plan_error = action.payload;
      })
      .addCase(fetchFilterPlan.fulfilled, (state, action) => {
        state.plan = action.payload;
        state.plan_error = action.payload;
      });
  },
});

export default PlanSlice.reducer;
