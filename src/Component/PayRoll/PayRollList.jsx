import React, { useState, useEffect } from "react";
import { ConfigProvider, Table, Tag } from "antd";
import dayjs from "dayjs";
import { VscEdit, VscEye } from "react-icons/vsc";
import { AiOutlineDelete } from "react-icons/ai";
import Modal from "../Common/Modal/Modal";
import PaySlip from "./PaySlip";
import { TbFileDownload } from "react-icons/tb";
import { downloadPayslip } from "../../API/PayRoll/PayrollApi";
// import DeleteModal from "../../Common/Modal/Delete/DeleteModal";
// import DeleteList from "../../Common/Delete/DeleteComponent";

// Example props:
// currentItems = array of payroll data
// setOpenModal, setPayrollId, payrollId, setAction for edit/view/delete

const apiUrl = import.meta.env.VITE_API_URL;

export default function PayrollList({
  currentItems,
  setOpenModal,
  setPayrollId,
  payrollId,
  action,
  setAction,
}) {
  const [payrollData, setPayrollData] = useState();
  const [deletemodalIsOpen, setDeleteModalIsOpen] = useState(false);
  const [openPopoverId, setOpenPopoverId] = useState(null);
  const [showPayslip, setShowPayslip] = useState(false);
  const [viewedSlip, setViewedSlip] = useState()

  // Close popover if clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (openPopoverId !== null) {
        const clickedElement = event.target;
        const isStatusButton = clickedElement.closest(".status-button");
        const isDropdownContent = clickedElement.closest(
          ".status-dropdown-content"
        );
        if (!isStatusButton && !isDropdownContent) {
          setOpenPopoverId(null);
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openPopoverId]);

  const getStatusClasses = (status) => {
    switch (status) {
      case "Completed":
        return "bg-[#ECFDF3] text-[#34AE2A] border-[#34AE2A]";
      case "Pending":
        return "bg-[#FFEAA5] text-[#FF9D00] border-[#FF9D00]";
      case "Failed":
        return "bg-[#FDECEC] text-[#E52A2A] border-[#E52A2A]";
      default:
        return "bg-[#dedfe3] text-[#3e4243] border-[#3e4243]";
    }
  };

  const handleStatusSelect = async (rowId, newStatus) => {
    // here you can call your API to update payroll status
    console.log("Status updated for", rowId, "->", newStatus);
    setOpenPopoverId(null);
  };

  const closePayslip = () => {
    setShowPayslip(false);
  };

  const closeDeleteModal = () => {
    setDeleteModalIsOpen(false);
    setPayrollId();
  };

  const handleDownload = (empId,month,year) => {
    downloadPayslip(empId,month,year)
  }

  const columns = [
    {
      title: <span className="text-[1vw] font-semibold">Payroll Run ID</span>,
      align: "center",
      width: "12vw",
      render: (row) => (
        <div className="text-[0.85vw]">{row?.payroll_run_id}</div>
      ),
    },
    {
      title: <span className="text-[1vw] font-semibold">Employee ID</span>,
      align: "center",
      width: "10vw",
      render: (row) => <div className="text-[0.85vw]">{row?.employeeId}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Pay Period</span>,
      align: "center",
      width: "15vw",
      render: (row) => (
        <div className="text-[0.85vw]">
          {dayjs(row?.pay_period_start_date).format("DD-MM-YYYY")} -{" "}
          {dayjs(row?.pay_period_end_date).format("DD-MM-YYYY")}
        </div>
      ),
    },
    {
      title: <span className="text-[1vw] font-semibold">Gross Salary</span>,
      align: "center",
      width: "8vw",
      render: (row) => <div className="text-[0.85vw]">{row?.gross_salary}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Deductions</span>,
      align: "center",
      width: "8vw",
      render: (row) => <div className="text-[0.85vw]">{row?.total_deds}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Net Pay</span>,
      align: "center",
      width: "8vw",
      render: (row) => <div className="text-[0.85vw]">{row?.net_pay}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Status</span>,
      align: "center",
      width: "10vw",
      render: (row) => {
        const isCurrentPopoverOpen = openPopoverId === row.payroll_run_id;
        return (
          <div className="flex justify-center items-center text-[0.85vw] relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenPopoverId(
                  isCurrentPopoverOpen ? null : row.payroll_run_id
                );
                setPayrollId(row?.payroll_run_id);
              }}
              className={`status-button flex items-center justify-center text-[0.85vw] font-medium border-[0.1vw] rounded-full w-[6.6vw] py-[0.1vw] ${getStatusClasses(
                row?.paymt_status
              )}`}
            >
              <span>{row.paymt_status}</span>
            </button>
            {isCurrentPopoverOpen && (
              <div className="status-dropdown-content absolute z-10 mt-[6vw] w-[7vw] bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div className="py-1">
                  {["Completed", "Pending", "Failed"].map((status) => (
                    <button
                      key={status}
                      className="block w-full text-left px-4 py-2 text-[0.85vw] text-gray-700 hover:bg-gray-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusSelect(row.payroll_run_id, status);
                      }}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      },
    },
    {
      title: <span className="text-[1vw] font-semibold">Payment Date</span>,
      align: "center",
      width: "10vw",
      render: (row) => (
        <div className="text-[0.85vw]">
          {dayjs(row?.paymt_date).format("DD-MM-YYYY")}
        </div>
      ),
    },
    {
      title: <span className="text-[1vw] font-semibold">Payslip</span>,
      align: "center",
      width: "8vw",
      render: (row) => (
        // <a
        //   href={row?.payslip_url}
        //   target="_blank"
        //   rel="noopener noreferrer"
        //   className="text-blue-500 underline text-[0.85vw]"
        // >
        //   View
        // </a>
        <button
          className="text-[0.85vw] w-[5vw] bg-white rounded-full shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none cursor-pointer"
          onClick={() => {
            setShowPayslip(true);
            setViewedSlip(row)
            console.log(viewedSlip,"viviviv 0");
            
          }}
        >
          View
        </button>
      ),
    },
    {
      title: <span className="text-[1vw] font-semibold">Action</span>,
      align: "center",
      width: "6vw",
      render: (row) => (
        <div className="flex gap-[0.8vw] justify-center">
          {/* <VscEye
            onClick={() => {
              setPayrollId(row?.payroll_run_id);
              setAction("view");
              setOpenModal(true);
            }}
            className="cursor-pointer"
            size={"1.2vw"}
          />
          <VscEdit
            onClick={() => {
              setPayrollId(row?.payroll_run_id);
              setAction("edit");
              setOpenModal(true);
            }}
            className="cursor-pointer"
            size={"1.2vw"}
          />
          <AiOutlineDelete
            onClick={() => {
              setPayrollId(row?.payroll_run_id);
              setDeleteModalIsOpen(true);
              setAction("delete");
            }}
            className="cursor-pointer"
            size={"1.2vw"}
          /> */}
          <TbFileDownload
          onClick={()=>handleDownload(row?.employeeId,row?.month,row?.year)}
          className="cursor-pointer"
            size={"1.2vw"}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <ConfigProvider
        theme={{
          components: {
            Table: {
              rowHoverBg: "rgb(255, 255, 255, 0)",
              rowSelectedBg: "rgb(255, 255, 255, 0)",
              rowSelectedHoverBg: "rgb(255, 255, 255, 0)",
              borderRadius: "2vw",
              shadowHover: "0 0.5vw 1vw rgba(0, 0, 0, 0.15)",
            },
          },
        }}
      >
        <Table
          rowKey="payroll_run_id"
          style={{ height: "68vh", width: "100%" }}
          columns={columns}
          pagination={false}
          dataSource={currentItems}
          // loading={!currentItems || currentItems.length === 0} // 👈 Add this
          rowClassName={(record, index) => `custom-row-${index}`}
        />
      </ConfigProvider>

      {showPayslip && (
        <Modal
          isOpen={showPayslip}
          onClose={closePayslip}
          width="60vw"
          height="45vw"
        >
          <PaySlip viewedSlip={viewedSlip}/>
        </Modal>
      )}
    </>
  );
}
