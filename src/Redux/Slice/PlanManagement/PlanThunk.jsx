import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  filterPlan,
  getPlanSubscription,
  searchPlans,
} from "../../../API/PlanManagement/PlanManagement";

export const fetchPlan = createAsyncThunk(
  "plan/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getPlanSubscription();
      return response;
    } catch (error) {
      return rejectWithValue(error.message || "Error fetching Plans list");
    }
  }
);

export const fetchSearchPlan = createAsyncThunk("plan/search", async (term) => {
  return await searchPlans(term);
});

export const fetchFilterPlan = createAsyncThunk("plan/filter", async (term) => {
  console.log(term, "redux_terms");

  return await filterPlan(term);
});
