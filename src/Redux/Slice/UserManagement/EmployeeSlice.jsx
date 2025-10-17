import { createSlice } from "@reduxjs/toolkit";
import { fetchEmployee, fetchEmployeeByStatus, fetchEmployeeSearch, fetchEmployeeSearchByDate,  } from "./EmployeeThunk";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const employeeSlice = createSlice({
  name: "employee",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch employee
      .addCase(fetchEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployee.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload || [];
      })
      .addCase(fetchEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch employee data";
      })
      
      // Search employee
      .addCase(fetchEmployeeSearch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployeeSearch.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchEmployeeSearch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Filter byDate employee
      .addCase(fetchEmployeeSearchByDate.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployeeSearchByDate.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchEmployeeSearchByDate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      //  Filter by Status employee
      .addCase(fetchEmployeeByStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployeeByStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchEmployeeByStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default employeeSlice.reducer;
