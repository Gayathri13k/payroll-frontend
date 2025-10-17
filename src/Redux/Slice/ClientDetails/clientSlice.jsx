// src/Redux/Slice/Client/clientSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchClientById = createAsyncThunk(
  "client/fetchClientById",
  async (clientId) => {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/client/get_client_by_id/${clientId}`
    );   
    return response.data;
  }
);


const clientSlice = createSlice({
  name: "client",
  initialState: {
    clientData: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClientById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchClientById.fulfilled, (state, action) => {
        state.loading = false;
        state.clientData = action.payload;
      })
      .addCase(fetchClientById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default clientSlice.reducer;
