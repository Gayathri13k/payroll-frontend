import { createSlice } from "@reduxjs/toolkit";
import { fetchLeaveRequest, filterLeaveRequest, searchLeaveRequest } from "./ThunkAttendance/AttendanceThunk";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const leaveSlice = createSlice({
  name: "leave",
  initialState,
  reducers: {}, 
  extraReducers: (builder) => {
    builder
      // Fetch leave
      .addCase(fetchLeaveRequest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeaveRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchLeaveRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Search leave
      .addCase(searchLeaveRequest.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchLeaveRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(searchLeaveRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Filter leave by date
      .addCase(filterLeaveRequest.pending, (state) => {
        state.loading = true;
      })
      .addCase(filterLeaveRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(filterLeaveRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default leaveSlice.reducer;
