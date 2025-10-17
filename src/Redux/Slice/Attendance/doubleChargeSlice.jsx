import { createSlice } from "@reduxjs/toolkit";
import { fetchDoubleCharge, filterDoubleCharge, searchDoubleCharge } from "./ThunkAttendance/AttendanceThunk";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const doubleChargeSlice = createSlice({
  name: "doubleCharge",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoubleCharge.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoubleCharge.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDoubleCharge.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Search doubleCharge 
      .addCase(searchDoubleCharge.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchDoubleCharge.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(searchDoubleCharge.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Filter leave by date
      .addCase(filterDoubleCharge.pending, (state) => {
        state.loading = true;
      })
      .addCase(filterDoubleCharge.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(filterDoubleCharge.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default doubleChargeSlice.reducer;
