import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL + "/employee";

export const employeeApi = {
  // Fetch all employees
  getEmployee: () => axios.get(`${BASE_URL}/get_employee/`),

  // Search employees by term
  searchEmployee: (term) => axios.get(`${BASE_URL}/search_employee?searchTerm=${term}`),

  // Filter employees by date or other criteria
  filterEmployee: (filterParams) => axios.post(`${BASE_URL}/filter_ByDate_emp`, filterParams),

  //Filter employees by Status
  filterByStatus: (statusId) => axios.get(`${BASE_URL}/status_filter_employee?status=${statusId}`),
};
