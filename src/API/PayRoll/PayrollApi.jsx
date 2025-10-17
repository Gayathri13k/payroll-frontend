import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

// Leave
export const getPayRollRun = async (setPayrollData) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/payRoll_Runs/get_Payroll`
    );
    setPayrollData(response.data);

    return response.data;
  } catch (error) {
    console.error("Error fetching leaves:", error);
    throw error;
  }
};

export const calcSalary = async (fromDate, toDate) => {
  const payload = {
    from_date: fromDate,
    to_date: toDate,
  };
  try {
    const response = await axios.post(`${BASE_URL}/salry/salary_calc`, payload);
    return response;
  } catch (error) {
    console.error("Error in Calculation :", error);
  }
};

export const getEmployeeData = async (month,year,setMonthlyPayrollData) => {
  const payload = {
    month: month,
    year: year,
  }
  try {
    const response = await axios.post(`${BASE_URL}/payRoll_Runs/payroll_by_month`, payload)
    setMonthlyPayrollData(response?.data)
    return response?.data
  } catch (error) {
    console.error("Error fetching employee data :", error);
  }
}

export const downloadPayslip = async (empId, month, year) => {
  try {
    const response = await axios.get(`${BASE_URL}/payRoll_Runs/generate_payslip/${empId}/${month}/${year}`,{responseType: 'blob'})
    const url = window.URL.createObjectURL(new Blob([response?.data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `Payslip-${month}-${year}.pdf`)
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.URL.revokeObjectURL(url)
    return response
  } catch (error) {
    console.error("Error downloading payslip :", error);
  }
}