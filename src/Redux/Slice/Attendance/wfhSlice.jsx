import { createSlice } from "@reduxjs/toolkit";
import { fetchWorkFromHome, filterWorkFromHome, searchWorkFromHome } from "./ThunkAttendance/AttendanceThunk";


const initialState = {
  data: [],
  loading: false,
  error: null,
};

const wfhSlice = createSlice({
  name: "workFromHome",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkFromHome.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWorkFromHome.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchWorkFromHome.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Search WFH 
      .addCase(searchWorkFromHome.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchWorkFromHome.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(searchWorkFromHome.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Filter leave by date
      .addCase(filterWorkFromHome.pending, (state) => {
        state.loading = true;
      })
      .addCase(filterWorkFromHome.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(filterWorkFromHome.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default wfhSlice.reducer;
