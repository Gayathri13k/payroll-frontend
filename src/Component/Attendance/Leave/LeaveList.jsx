import React, { useEffect, useRef, useState } from "react";
import { Table, Button, Popconfirm, message, Modal, ConfigProvider } from "antd";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { fetchLeaveRequest } from "../../../Redux/Slice/Attendance/ThunkAttendance/AttendanceThunk";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";
import { AddLeave } from "./AddLeave";

// Validation Schema
const LeaveFormSchema = Yup.object().shape({
  leave_type: Yup.string().required("Leave type is required"),
  remarks: Yup.string(),
  status: Yup.string().required("Status is required"),
});

//  Status Dropdown Component
const StatusDropdown = ({ currentStatus, leaveId, onChange }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
  function handleClickOutside(e) {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setOpen(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      {/* Status Button */}
      <button
              className={`px-[1vw] py-[0.25vw] rounded-full text-white text-[0.85vw] mt-1 mb-1
          w-[7vw] flex justify-between items-center ${
            currentStatus === "Approved"
              ? "bg-[#34AE2A]"
              : currentStatus === "Rejected"
              ? "bg-[#E52A2A]"
              : "bg-[#FF9D00]"
          }`}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
      >
        {currentStatus}
        <svg
          className="w-3 h-3 ml-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown */}
{open && (
  <div className="absolute z-10 mt-[0.5vw] w-[7vw] bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
    <div className="py-1">
      {["approved", "pending", "Rejected"].map((opt) => (
        <button
          key={opt}
          className="block w-full text-left px-4 py-2 text-[0.85vw] text-gray-700 hover:bg-gray-100"
          onClick={(e) => {
            e.stopPropagation();
            onChange(opt);   
            setOpen(false);
          }}
        >
          {opt.charAt(0).toUpperCase() + opt.slice(1)} 
        </button>
      ))}
    </div>
  </div>
)}

    </div>
  );
};

export const LeaveList = ({ currentItems }) => {
  const dispatch = useDispatch();
  
  const { data: LeaveData, loading } = useSelector((state) => state.leave);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  // Fetch leave data on mount
  useEffect(() => {
    dispatch(fetchLeaveRequest());
  }, [dispatch]);

  // Delete leave
  const handleDelete = async (leave_id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/employee/delete_emp_leave/${leave_id}`);
      message.success("Leave deleted successfully");
      dispatch(fetchLeaveRequest());
    } catch (err) {
      console.error("Error deleting leave:", err);
      message.error("Failed to delete leave");
    }
  };

  // Edit modal
  const handleEdit = (record) => {
    setCurrentRecord(record);
    setEditModalVisible(true);
  };

  // Update leave
  const handleUpdate = async (values) => {
    try {
      const payload = { ...currentRecord, ...values };
      await axios.put(
        `${import.meta.env.VITE_API_URL}/employee/update_emp_leave/${currentRecord.leave_id}`,
        payload
      );
      message.success("Leave updated successfully");
      setEditModalVisible(false);
      dispatch(fetchLeaveRequest());
    } catch (err) {
      console.error("Error updating leave:", err);
      message.error("Failed to update leave");
    }
  };

 
// Status Update Handler
const handleStatusSelect = async (leaveId, newStatus) => {
  try {
    await axios.put(
      `${import.meta.env.VITE_API_URL}/employee/update_emp_leave/${leaveId}`,
      { status: newStatus }
    );
    message.success(`Status updated to ${newStatus}`);
    dispatch(fetchLeaveRequest()); // refresh data
  } catch (err) {
    console.error("Error updating status:", err);
    message.error("Failed to update status");
  }
};


 const columns = [
  {
    title: <span className="text-[1vw] ml-5 inline-block">Leave ID</span>,
    dataIndex: "leave_id",
    key: "leave_id",
    render: (text) => (
      <span className="text-[0.85vw] ml-5 inline-block">{text}</span>
    ),
  },
  {
    title: <span className="text-[1vw]">Employee ID</span>,
    dataIndex: "emp_id",
    key: "emp_id",
    render: (text) => <span className="text-[0.85vw]">{text}</span>,
  },
  {
    title: <span className="text-[1vw]">Start Date</span>,
    dataIndex: "start_date",
    key: "start_date",
    render: (date) => (
      <span className="text-[0.85vw]">{new Date(date).toLocaleDateString()}</span>
    ),
  },
  {
    title: <span className="text-[1vw]">End Date</span>,
    dataIndex: "end_date",
    key: "end_date",
    render: (date) => (
      <span className="text-[0.85vw]">{new Date(date).toLocaleDateString()}</span>
    ),
  },
  {
    title: <span className="text-[1vw]">Leave Type</span>,
    dataIndex: "leave_type",
    key: "leave_type",
    render: (text) => <span className="text-[0.85vw]">{text}</span>,
  },
  {
    title: <span className="text-[1vw]">Approved By</span>,
    dataIndex: "approved_by",
    key: "approved_by",
    render: (text) => <span className="text-[0.85vw]">{text}</span>,
  },
  {
    title: <span className="text-[1vw]">Remarks</span>,
    dataIndex: "remarks",
    key: "remarks",
    render: (text) => <span className="text-[0.85vw]">{text}</span>,
  },
  {
    title: <span className="text-[1vw]">Status</span>,
    dataIndex: "status",
    key: "status",
    render: (status, row) => (
      <StatusDropdown
        currentStatus={status}
        leaveId={row.leave_id}
        onChange={(newStatus) => handleStatusSelect(row.leave_id, newStatus)}
      />
    ),
  },
  {
    title: <span className="text-[1vw]">Actions</span>,
    key: "actions",
    render: (_, record) => (
      <div className="flex gap-2 text-[0.85vw]">
        <AiOutlineEdit
          className="cursor-pointer"
          size={"1.2vw"}
          onClick={() => handleEdit(record)}
        />
        <Popconfirm
          title="Are you sure to delete this leave?"
          onConfirm={() => handleDelete(record.leave_id)}
          okText="Yes"
          cancelText="No"
        >
          <AiOutlineDelete className="cursor-pointer" size={"1.2vw"} />
        </Popconfirm>
      </div>
    ),
  },
];


  return (
    <div className="">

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
          rowKey="leave_id"
          loading={loading}
          style={{height: "68vh", width: "100%" }}
          columns={columns}
          pagination={false}
          dataSource={Array.isArray(currentItems) ? currentItems : []}
          rowClassName={(record, index) => `custom-row-${index}`}
        />
      </ConfigProvider>

      {/* Edit with prefilled values pass through AddLeave */}
      <AddLeave
        openReqModal={editModalVisible}
        setOpenReqModal={setEditModalVisible}
        editRecord={currentRecord}
      />

    </div>
  );
};
