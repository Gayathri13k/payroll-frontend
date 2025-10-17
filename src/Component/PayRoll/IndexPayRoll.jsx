import { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import { ConfigProvider, DatePicker, Select } from "antd";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

// Icons
import { RxDoubleArrowLeft, RxDoubleArrowRight } from "react-icons/rx";
import { SlArrowLeft, SlArrowRight } from "react-icons/sl";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { BiSearchAlt } from "react-icons/bi";
import { ImportIcon } from "lucide-react";
import { MdOutlineCancel } from "react-icons/md";

// Components
import ExportButton from "../Common/Export/ExportButton";
import PayrollList from "./PayRollList";
import {
  getPayRollRun,
  calcSalary,
  getEmployeeData,
} from "../../API/PayRoll/PayrollApi";
import dayjs from "dayjs";

export default function IndexPayRoll() {
  const { RangePicker } = DatePicker;
  const [dateRange, setDateRange] = useState([]);
  const [itemOffset, setItemOffset] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const itemsPerPage = 10;

  const [payrollData, setPayrollData] = useState();
  const [monthlyPayrollData, setMonthlyPayrollData] = useState();
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  // ✅ Fetch payroll run data
  const fetchPayRollRun = async () => {
    try {
      const response = await getPayRollRun(setPayrollData);
      return response;
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // ✅ Calculate salary and refresh data if successful
  const fetchCalcSalary = async (fromDate, toDate) => {
    try {
      const response = await calcSalary(fromDate, toDate);
      console.log("calcSalary response:", response);

      if (response?.status === 200) {
        fetchPayRollRun();
      }
    } catch (error) {
      console.error("calcSalary error:", error);
    }
  };

  useEffect(() => {
    fetchPayRollRun();
  }, []);

  useEffect(() => {
    const fromDate = dayjs().startOf("month").format("YYYY-MM-DD");
    const toDate = dayjs().format("YYYY-MM-DD");
    setDateRange([fromDate, toDate]);

    // Call API once with default range
    fetchCalcSalary(fromDate, toDate);
  }, []);

  const indexOfLastItem = pageNumber * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  // const currentItems = selectedMonth
  //   ? monthlyPayrollData?.slice(indexOfFirstItem, indexOfLastItem)
  //   : payrollData?.slice(indexOfFirstItem, indexOfLastItem);
  const currentItems = selectedMonth
  ? Array.isArray(monthlyPayrollData)
    ? monthlyPayrollData.slice(indexOfFirstItem, indexOfLastItem)
    : []
  : Array.isArray(payrollData)
    ? payrollData.slice(indexOfFirstItem, indexOfLastItem)
    : [];

  console.log(selectedMonth, "mmmmmmmmm");
  const pageCount = Math.ceil(payrollData?.length / itemsPerPage);

  const goToFirstPage = () => {
    setItemOffset(0);
    setPageNumber(1);
  };

  const goToLastPage = () => {
    setItemOffset((pageCount - 1) * itemsPerPage);
    setPageNumber(pageCount);
  };

  const handlePageClick = ({ selected }) => {
    const newOffset = selected * itemsPerPage;
    setItemOffset(newOffset);
    setPageNumber(selected + 1);
  };

  const handleGoToPage = () => {
    if (pageNumber > 0 && pageNumber <= pageCount) {
      const newOffset = (pageNumber - 1) * itemsPerPage;
      setItemOffset(newOffset);
    }
  };

  // ✅ Modified handleDateChange
  const handleDateChange = (dates) => {
    if (!dates || dates.length === 0) {
      setDateRange([null, null]);
      return;
    }
    const fromDate = dates[0]?.format("YYYY-MM-DD");
    const toDate = dates[1]?.format("YYYY-MM-DD");
    setDateRange([fromDate, toDate]);

    // if (fromDate && toDate) {
    //   fetchCalcSalary(fromDate, toDate);
    //   console.log(fromDate, toDate, "salaryCalculation");
    // }
  };
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handleMonthClick = (date) => {
    const month = date.toLocaleString("default", { month: "long" });
    const monthNo = date.getMonth() + 1;
    const year = date.getFullYear();
    setSelectedMonth(month);
    setSelectedYear(year);
    getEmployeeData(monthNo, year, setMonthlyPayrollData);
    setShowCalendar(false);
  };

  const handleClearMonth = () => {
    setSelectedMonth("")
    setSelectedYear("")
    fetchPayRollRun();
  }

  console.log(selectedMonth, "selectedm");
  return (
    <>
      {/* Search & Filters */}
      <div className="flex justify-between">
        <div className="flex flex-col my-[1vw]">
          <div className="flex mt-[1vw] gap-[1vw]">
            <div className="relative flex items-center">
              <BiSearchAlt
                className="absolute left-[0.8vw] top-[50%] transform -translate-y-1/2"
                size={"1vw"}
                color="#4d4d4d"
              />
              <input
                type="text"
                onKeyPress={(e) => {
                  const regex = /^[a-zA-Z0-9\s_-]+$/;
                  if (!regex.test(e.key)) {
                    e.preventDefault();
                  }
                }}
                className="bg-white outline-none text-[0.9vw] pl-[3vw] pr-[3vw] w-[20vw] h-[2.25vw] border-[0.1vw] border-[#dddddd] rounded-[2vw] shadow-md"
                placeholder="Search payroll..."
              />
            </div>
            {/* <div>
              <RangePicker
                className="custom-range-picker force-pointer w-[16.7vw]"
                onChange={handleDateChange}
              />
            </div> */}
          </div>
        </div>

        {/* Import / Export & Filters */}
        <div className="flex flex-col gap-y-[0.5vw] mt-[1vw] ">
          <div className="flex gap-[1.5vw] justify-end ml-auto mb-[0.5vw]">
            <button
              className="bg-[#ffffff] border border-[#ebebeb] shadow-md flex px-[0.75vw] h-[2.25vw] w-[9vw] 
                 justify-center gap-[0.5vw] items-center rounded-[0.6vw] 
                 outline-[2px] outline-transparent
                 hover:outline-[#4096ff] cursor-pointer transition-all duration-200"
            >
              <ImportIcon size={"1vw"} color="#4d4d4d" />
              <span className="font-bold text-[0.9vw] text-[#4d4d4d]">
                Import
              </span>
            </button>
            <ExportButton dataArray={currentItems || []} />
          </div>
          <div className="flex gap-[1.5vw] justify-end ml-auto relative">
            {selectedMonth && <MdOutlineCancel className="absolute left-[7vw] top-[0.5vw] cursor-pointer" onClick={()=>handleClearMonth()}/>}
            <input
              className="bg-[#ffffff] border border-[#ebebeb] shadow-md flex px-[0.75vw] h-[2.25vw] w-[9vw] 
                 justify-center gap-[0.5vw] items-center rounded-[0.6vw] 
                 outline-[2px] outline-transparent
                 hover:outline-[#4096ff] transition-all duration-200 text-[0.9vw] font-semibold"
              onClick={() => {
                setShowCalendar(!showCalendar);
              }}
              placeholder={selectedMonth ? selectedMonth : `Select Month`}
              readOnly
              value={selectedMonth}
            >
              {/* {selectedMonth ? selectedMonth : `Select Month`} */}
            </input>
            {showCalendar && (
              <Calendar
                view="year"
                onClickMonth={handleMonthClick}
                // value={selectedMonth}
                // showNavigation={false}
                className="absolute z-50 top-[-0.25vw] left-[-5vw] text-[1.25vw] scale-[0.75]"
              />
            )}

            <ConfigProvider
              theme={{
                components: {
                  Select: {
                    borderRadius: "0.7vw",
                  },
                },
              }}
            >
              <Select
                className="custom-select h-[2.2vw] relative flex justify-center items-center w-[9vw] rounded-[1vw] shadow-md font-bold"
                allowClear
                placeholder="Status"
              />
            </ConfigProvider>
          </div>
        </div>
      </div>

      {/* Payroll List */}
      <div className="relative flex-1 h-[68vh]">
        <PayrollList currentItems={currentItems} />
      </div>

      {/* Pagination */}
      <div className="fixed bottom-[5vh] w-screen flex justify-between items-center ">
        <div className="flex text-gray-600 dark:text-gray-100">
          <p className="text-[0.8vw]">
            Showing {itemOffset + 1} -{" "}
            {Math.min(
              itemOffset + itemsPerPage,
              selectedMonth ? monthlyPayrollData?.length : payrollData?.length
            )}{" "}
            of{" "}
            {selectedMonth ? monthlyPayrollData?.length : payrollData?.length}{" "}
            items
          </p>
        </div>

        <div className="flex items-center bg-transparent gap-[1vw]">
          <button
            onClick={goToFirstPage}
            disabled={itemOffset === 0}
            className={`text-[0.8vw] bg-[#f9f9f9] rounded-[1vw] h-[1.5vw] w-[2.3vw] flex justify-center items-center ${
              itemOffset === 0
                ? "text-gray-400 cursor-not-allowed"
                : "text-[#4d4d4d] cursor-pointer hover:underline"
            }`}
          >
            <RxDoubleArrowLeft size="0.9vw" />
          </button>

          {pageCount > 0 && (
            <ReactPaginate
              className="pagination flex gap-[0.4vw] bg-transparent"
              breakLabel={null}
              onPageChange={handlePageClick}
              pageRangeDisplayed={3}
              pageCount={pageCount}
              renderOnZeroPageCount={null}
              activeClassName="font-bold bg-[#4d4d4d] px-[0.3vw] text-white text-center rounded-[1vw]"
              pageClassName="text-[0.8vw] cursor-pointer hover:underline px-[0.3vw] py-[0.1vw] rounded-[1vw]"
              previousLabel={
                <SlArrowLeft
                  size="0.65vw"
                  color="#4d4d4d"
                  className="flex justify-center"
                />
              }
              nextLabel={<SlArrowRight size="0.65vw" color="#4d4d4d" />}
              forcePage={Math.max(pageNumber - 1, 0)}
              marginPagesDisplayed={0}
            />
          )}

          <button
            onClick={goToLastPage}
            disabled={itemOffset >= (pageCount - 1) * itemsPerPage}
            className={`text-[0.8vw] bg-[#F9F9F9] rounded-[1vw] h-[1.5vw] w-[2.3vw] flex justify-center items-center ${
              itemOffset >= (pageCount - 1) * itemsPerPage
                ? "text-gray-400 cursor-not-allowed"
                : "text-[#4d4d4d] cursor-pointer hover:underline"
            }`}
          >
            <RxDoubleArrowRight size="0.9vw" />
          </button>
        </div>

        <div className="mr-[10vw] flex flex-row gap-[0.5vw] items-center pr-[0.5vw] bg-transparent">
          <span className="text-[0.8vw]">Go to page</span>
          <div className="relative flex items-center">
            <input
              type="number"
              min={1}
              max={pageCount}
              value={pageNumber}
              onChange={(e) => setPageNumber(Number(e.target.value))}
              className="bg-[#F9F9F9] rounded-[1vw] px-[0.4vw] h-[1.5vw] text-[0.8vw] w-[3vw] text-center pr-[2vw]"
            />
            <div className="absolute right-[0.2vw] top-[0.8vw] transform -translate-y-1/2 flex flex-col">
              <button
                onClick={() =>
                  setPageNumber((prev) => Math.min(prev + 1, pageCount))
                }
              >
                <MdKeyboardArrowUp color="#4d4d4d" size={"1vw"} />
              </button>
              <button
                onClick={() => setPageNumber((prev) => Math.max(prev - 1, 1))}
              >
                <MdKeyboardArrowDown color="#4d4d4d" size={"1vw"} />
              </button>
            </div>
          </div>
          <button
            className="bg-[#4d4d4d] text-[0.8vw] text-white border border-[#4d4d4d] shadow-md shadow-[#d8d6d6] flex px-[0.3vw] h-[1.5vw] justify-center items-center rounded-[1vw]"
            onClick={handleGoToPage}
          >
            GO
          </button>
        </div>
      </div>
    </>
  );
}
