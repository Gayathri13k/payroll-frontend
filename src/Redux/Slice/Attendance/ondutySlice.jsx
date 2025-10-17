import { createSlice } from "@reduxjs/toolkit";
import { fetchOnDuty, filterOnDuty, searchOnDuty } from "./ThunkAttendance/AttendanceThunk";



const initialState = {
  data: [],
  loading: false,
  error: null,
};

const ondutySlice = createSlice({
  name: "onDuty",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOnDuty.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOnDuty.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchOnDuty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Search onDuty 
      .addCase(searchOnDuty.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchOnDuty.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(searchOnDuty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Filter leave by date
      .addCase(filterOnDuty.pending, (state) => {
        state.loading = true;
      })
      .addCase(filterOnDuty.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(filterOnDuty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default ondutySlice.reducer;
