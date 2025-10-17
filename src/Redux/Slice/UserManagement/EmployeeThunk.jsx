import { createAsyncThunk } from "@reduxjs/toolkit";
import { employeeApi } from "../../../API/UserManagement/Employee/EmployeeApi";

// Fetch all employees
export const fetchEmployee = createAsyncThunk(
  "employee/fetch",
  async () => {
    const response = await employeeApi.getEmployee();
    return response.data;
  }
);

// Search employees by term
export const fetchEmployeeSearch = createAsyncThunk(
  "employee/search",
  async (searchTerm) => {
    const response = await employeeApi.searchEmployee(searchTerm);
    return response.data;
  }
);

// Filter employees by date or other criteria
export const fetchEmployeeSearchByDate = createAsyncThunk(
  "employee/filter",
  async (filterParams) => {
    const response = await employeeApi.filterEmployee(filterParams);
    return Array.isArray(response.data) ? response.data : response.data.data;
  }
);

// Filter employees by Status
export const fetchEmployeeByStatus = createAsyncThunk(
  "employee/filterByStatus",
  async (statusId) => {
    const response = await employeeApi.filterByStatus(statusId);
    // API might return { data: [] } or [] directly
    return Array.isArray(response.data) ? response.data : response.data.data;
  }
);

