import React, { useState } from "react";
import { HiOutlinePlusSm } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import ReactPaginate from "react-paginate";
import { RxDoubleArrowLeft, RxDoubleArrowRight } from "react-icons/rx";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { SlArrowLeft, SlArrowRight } from "react-icons/sl";


import { EarningsDeductionsList } from "./EarningsDeductionsList"; // ✅ New component import

export default function Indexsalary() {
  const [tabName, setTabName] = useState("Earnings");
  const [openEmpModal, setOpenEmpModal] = useState(false);
  const [itemOffset, setItemOffset] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const itemsPerPage = 5;

  const dispatch = useDispatch();
  const earningsData = useSelector((state) => state.salary?.earnings || []);
  const deductionsData = useSelector((state) => state.salary?.deductions || []);

  const activeData = tabName === "Earnings" ? earningsData : deductionsData;

  // Pagination
  const indexOfLastItem = pageNumber * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = activeData.slice(indexOfFirstItem, indexOfLastItem);
  const pageCount = Math.ceil(activeData.length / itemsPerPage);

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

  const toggleTab = (key) => {
    setTabName(key);
    goToFirstPage();
  };

  const closeModal = () => setOpenEmpModal(false);

  return (
    <>
      {/* Header with Tabs and Button */}
      <div className="flex justify-between">
        <div className="flex flex-col">
          <div className="flex gap-x-[2vw] ml-[-1vw] border-b border-gray-200 dark:border-gray-700 pb-[0.5vw]">
            {["Earnings", "Deductions"].map((tab) => (
              <h1
                key={tab}
                className={`cursor-pointer text-[1.1vw] ${
                  tabName === tab
                    ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                    : "text-gray-600 dark:text-gray-300"
                } ml-[1vw]`}
                onClick={() => toggleTab(tab)}
              >
                {tab}
              </h1>
            ))}
          </div>
        </div>

        <button
          onClick={() => setOpenEmpModal(true)}
          type="button"
          className="bg-[#4C67ED] dark:bg-[#49d6d6] dark:hover:bg-[#00FFFF] hover:bg-[#3b50c2] cursor-pointer border dark:border-[#49d6d6] border-[#4C67ED] shadow-md shadow-[#c4c0c0] dark:shadow-none flex px-[0.2vw] h-[2.25vw] w-[10vw] justify-center gap-[0.5vw] items-center rounded-[0.7vw] transition-colors duration-200 text-white dark:text-[#4d4d4d]"
        >
          <HiOutlinePlusSm size={"1.3vw"} />
          <span className="font-bold text-[0.9vw]">
            {tabName === "Earnings" ? "Add Earnings" : "Add Deductions"}
          </span>
        </button>
      </div>

      {/* List Section */}
      <div className="mt-[1.5vw] relative h-[68vh] overflow-auto">
        <EarningsDeductionsList
          tabName={tabName}
          data={currentItems}
          setOpenModal={setOpenEmpModal}
        />
      </div>

      {/* Pagination Section */}
      <div className="fixed bottom-[5vh] w-screen flex justify-between items-center">
        <div className="flex text-gray-600 dark:text-gray-100">
          <p className="text-[0.8vw]">
            Showing {itemOffset + 1} -{" "}
            {Math.min(itemOffset + itemsPerPage, activeData.length)} of{" "}
            {activeData.length} items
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
              breakLabel="......"
              onPageChange={handlePageClick}
              pageRangeDisplayed={3}
              itemsCountPerPage={itemsPerPage}
              pageCount={pageCount}
              renderOnZeroPageCount={null}
              activeClassName="font-bold bg-[#4d4d4d] px-[0.3vw] text-white text-center rounded-[1vw]"
              pageClassName="text-[0.8vw] cursor-pointer hover:underline px-[0.3vw] py-[0.1vw] rounded-[1vw]"
              previousClassName="text-[0.8vw] cursor-pointer hover:underline"
              nextClassName="text-[0.8vw] cursor-pointer hover:underline"
              previousLabel={
                <SlArrowLeft
                  className="mt-[0.4vw]"
                  size="0.65vw"
                  color="#4d4d4d"
                />
              }
              nextLabel={
                <SlArrowRight
                  className="mt-[0.4vw]"
                  size="0.65vw"
                  color="#4d4d4d"
                />
              }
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

        {/* Go to Page */}
        <div className="mr-[10vw] flex flex-row gap-[0.5vw] items-center pr-[0.5vw] bg-transparent">
          <span className="text-[0.8vw]">Go to page</span>
          <div className="relative flex items-center">
            <input
              type="number"
              min={1}
              max={pageCount}
              value={pageNumber}
              onChange={(e) => {
                const value = Number(e.target.value);
                setPageNumber(value);
                if (value > 0 && value <= pageCount) {
                  const newOffset = (value - 1) * itemsPerPage;
                  setItemOffset(newOffset);
                }
              }}
              className="bg-[#F9F9F9] rounded-[1vw] px-[0.4vw] h-[1.5vw] text-[0.8vw] w-[3vw] text-center pr-[2vw]"
            />
            <div className="absolute right-[0.2vw] top-[0.8vw] transform -translate-y-1/2 flex flex-col">
              <button
                onClick={() =>
                  setPageNumber((prev) => Math.min(prev + 1, pageCount))
                }
                className="mb-[-0.3vw]"
              >
                <MdKeyboardArrowUp color="#4d4d4d" size={"1vw"} />
              </button>
              <button
                onClick={() => setPageNumber((prev) => Math.max(prev - 1, 1))}
                className="p-[-0.5vw]"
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
