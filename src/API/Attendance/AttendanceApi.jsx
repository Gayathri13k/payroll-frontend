import axios from "axios";

const BASE_EMP_URL = import.meta.env.VITE_API_URL + "/employee";
const BASE_URL = import.meta.env.VITE_API_URL ;

export const AttendanceApi = {
  // Leave
  getLeaves: () => axios.get(`${BASE_EMP_URL}/get_emp_leave/`),
  searchLeaves: (term) => axios.get(`${BASE_EMP_URL}/search_emp_leave?searchTerm=${term}`),
  filterLeaves: (fromDate, toDate) =>
    axios.post(`${BASE_EMP_URL}/filter_date_emp_leave`, { from_date:fromDate, to_date:toDate }),

  // Overtime
  getOvertime: () => axios.get(`${BASE_EMP_URL}/get_ot_emp`),
  searchOvertime: (term) => axios.get(`${BASE_EMP_URL}/search_ot_emp?searchTerm=${term}`),
  filterOvertime: (fromDate, toDate) =>
    axios.post(`${BASE_EMP_URL}/filter_ot_emp`, { from_date:fromDate, to_date:toDate }),

  // WFH
  getWFH: () => axios.get(`${BASE_EMP_URL}/get_emp_wfh/`),
  searchWFH: (term) => axios.get(`${BASE_EMP_URL}/search_emp_wfh?searchTerm=${term}`),
  filterWFH: (fromDate, toDate) =>
    axios.post(`${BASE_EMP_URL}/filter_emp_wfh`, { from_date:fromDate, to_date:toDate }),

  // OnDuty
  getOnDuty: () => axios.get(`${BASE_EMP_URL}/get_emp_onDuty/`),
  searchOnDuty: (term) => axios.get(`${BASE_EMP_URL}/search_emp_onDuty?searchTerm=${term}`),
  filterOnDuty: (fromDate, toDate) =>
    axios.post(`${BASE_EMP_URL}/filter_emp_onDuty`, { from_date:fromDate, to_date:toDate }),

  // Double Charge
  getDoubleCharge: () => axios.get(`${BASE_EMP_URL}/get_dbl_charge`),
  searchDoubleCharge: (term) => axios.get(`${BASE_EMP_URL}/search_dbl_charge?searchTerm=${term}`),
  filterDoubleCharge: (fromDate, toDate) =>
    axios.post(`${BASE_EMP_URL}/filter_dbl_charge`, { from_date:fromDate, to_date:toDate }),


  //AttendanceApi
  getAttendance: (date) => axios.get(`${BASE_URL}/attendance/attendance/${date}`),

};



export const uploadAttendance = async (file) => {
  const formData = new FormData();
  formData.append("attendace_file", file);

  try {
    const res = await axios.post(
      `${BASE_URL}/attendance/excel_attendance`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log("Upload success:", res.data);
  } catch (err) {
    console.error("Upload failed:", err.response?.data || err.message);
  }
};