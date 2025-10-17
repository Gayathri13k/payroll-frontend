import { createAsyncThunk } from "@reduxjs/toolkit";
import { AttendanceApi } from "../../../../API/Attendance/AttendanceApi";
import axios from "axios";


// Fetch Leave Requests
export const fetchLeaveRequest = createAsyncThunk(
  "payroll/fetchLeave",
  async () => {
    const response = await AttendanceApi.getLeaves();
    return response.data;
  }
);

// Fetch OverTime
export const fetchOverTime = createAsyncThunk(
  "payroll/fetchOverTime",
  async () => {
    const response = await AttendanceApi.getOvertime();
    return response.data;
  }
);

// Fetch WFH
export const fetchWorkFromHome = createAsyncThunk(
  "payroll/fetchWFH",
  async () => {
    const response = await AttendanceApi.getWFH();
    return response.data;
  }
);

// Fetch OnDuty
export const fetchOnDuty = createAsyncThunk(
  "payroll/fetchOnDuty",
  async () => {
    const response = await AttendanceApi.getOnDuty();
    return response.data;
  }
);

// Fetch Double Charge
export const fetchDoubleCharge = createAsyncThunk(
  "payroll/fetchDoubleCharge",
  async () => {
    const response = await AttendanceApi.getDoubleCharge();
    return response.data;
  }
);




// Thunk example for Leave.................................
export const searchLeaveRequest = createAsyncThunk(
  "payroll/searchLeave",
  async (searchTerm) => {
    const response = await AttendanceApi.searchLeaves(searchTerm);
    return response.data;
  }
);

// Overtime
export const searchOverTime = createAsyncThunk(
  "payroll/searchOverTime",
  async (searchTerm) => {
    const response = await AttendanceApi.searchOvertime(searchTerm);
    return response.data;
  }
);

// WFH
export const searchWorkFromHome = createAsyncThunk(
  "payroll/searchWFH",
  async (searchTerm) => {
    const response = await AttendanceApi.searchWFH(searchTerm);
    return response.data;
  }
);

// OnDuty
export const searchOnDuty = createAsyncThunk(
  "payroll/searchOnDuty",
  async (searchTerm) => {
    const response = await AttendanceApi.searchOnDuty(searchTerm);
    return response.data;
  }
);

// Double Charge
export const searchDoubleCharge = createAsyncThunk(
  "payroll/searchDoubleCharge",
  async (searchTerm) => {
    const response = await AttendanceApi.searchDoubleCharge(searchTerm);
    return response.data;
  }
);
// Leave
export const filterLeaveRequest = createAsyncThunk(
  "payroll/filterLeave",
  async ({ fromDate, toDate }) => {
    const response = await AttendanceApi.filterLeaves(fromDate, toDate);
    return Array.isArray(response.data) ? response.data : response.data.data;
  }
);

// Overtime
export const filterOverTime = createAsyncThunk(
  "payroll/filterOverTime",
  async ({ fromDate, toDate }) => {
    const response = await AttendanceApi.filterOvertime(fromDate, toDate);
    return Array.isArray(response.data) ? response.data : response.data.data;
  }
);

// WFH
export const filterWorkFromHome = createAsyncThunk(
  "payroll/filterWFH",
  async ({ fromDate, toDate }) => {
    const response = await AttendanceApi.filterWFH(fromDate, toDate);
    return Array.isArray(response.data) ? response.data : response.data.data;
  }
);

// OnDuty
export const filterOnDuty = createAsyncThunk(
  "payroll/filterOnDuty",
  async ({ fromDate, toDate }) => {
    const response = await AttendanceApi.filterOnDuty(fromDate, toDate);
    return Array.isArray(response.data) ? response.data : response.data.data;
  }
);

// Double Charge
export const filterDoubleCharge = createAsyncThunk(
  "payroll/filterDoubleCharge",
  async ({ fromDate, toDate }) => {
    const response = await AttendanceApi.filterDoubleCharge(fromDate, toDate);
    return Array.isArray(response.data) ? response.data : response.data.data;
  }
);

// ✅ Async thunk to fetch attendance by date
const BASE_URL = import.meta.env.VITE_API_URL;

export const fetchAttendanceByDate = createAsyncThunk(
  "attendance/fetchByDate",
  async (date, { rejectWithValue }) => {
    try {
      const res = await AttendanceApi.getAttendance(date);

      return res.data || [];
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
