import { createSlice } from "@reduxjs/toolkit";
import { fetchOverTime, filterOverTime, searchOverTime } from "./ThunkAttendance/AttendanceThunk";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const overtimeSlice = createSlice({
  name: "overtime",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOverTime.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOverTime.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchOverTime.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Search overtime 
      .addCase(searchOverTime.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchOverTime.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(searchOverTime.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Filter leave by date
      .addCase(filterOverTime.pending, (state) => {
        state.loading = true;
      })
      .addCase(filterOverTime.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(filterOverTime.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default overtimeSlice.reducer;
