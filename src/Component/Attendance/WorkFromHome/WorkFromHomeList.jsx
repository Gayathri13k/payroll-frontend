import React, { useEffect, useRef, useState } from "react";
import { Table, Button, Popconfirm, message, Modal, ConfigProvider } from "antd";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";
import { fetchWorkFromHome } from "../../../Redux/Slice/Attendance/ThunkAttendance/AttendanceThunk";
import { AddWorkFromHomeList } from "./AddWorkFromHomeList";


// Validation Schema
const WFHFormSchema = Yup.object().shape({
  wfh_hours: Yup.string().required("Hours are required"),
  remarks: Yup.string(),
  status: Yup.string().required("Status is required"),
});

// Status Dropdown Component
const StatusDropdown = ({ currentStatus, wfhId, onChange }) => {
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
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-10 mt-[0.5vw] w-[7vw] bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
          <div className="py-1">
            {["approved", "request", "Rejected"].map((opt) => (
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

export const WorkFromHomeList = ({ currentItems }) => {
  const dispatch = useDispatch();

  const { data: wfhData, loading } = useSelector((state) => state.workFromHome);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  useEffect(() => {
    dispatch(fetchWorkFromHome());
  }, [dispatch]);

  // Delete WFH
  const handleDelete = async (wfh_id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/employee/delete_emp_wfh/${wfh_id}`
      );
      message.success("WFH deleted successfully");
      dispatch(fetchWorkFromHome());
    } catch (err) {
      console.error("Error deleting WFH:", err);
      message.error("Failed to delete WFH");
    }
  };

  // Edit Modal
  const handleEdit = (record) => {
    setCurrentRecord(record);
    setEditModalVisible(true);
  };

  // Update WFH
  const handleUpdate = async (values) => {
    try {
      const payload = { ...currentRecord, ...values };
      await axios.put(
        `${import.meta.env.VITE_API_URL}/employee/update_emp_wfh/${currentRecord.wfh_id}`,
        payload
      );
      message.success("WFH updated successfully");
      setEditModalVisible(false);
      dispatch(fetchWorkFromHome());
    } catch (err) {
      console.error("Error updating WFH:", err);
      message.error("Failed to update WFH");
    }
  };

  // Status Update
  const handleStatusSelect = async (wfhId, newStatus) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/employee/update_emp_wfh/${wfhId}`,
        { status: newStatus }
      );
      message.success(`Status updated to ${newStatus}`);
      dispatch(fetchWorkFromHome());
    } catch (err) {
      console.error("Error updating status:", err);
      message.error("Failed to update status");
    }
  };

  // Table Columns
const columns = [
  {
    title: <span className="text-[1vw] ml-5 inline-block">WFH ID</span>,
    dataIndex: "wfh_id",
    key: "wfh_id",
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
    title: <span className="text-[1vw]">WFH Date</span>,
    dataIndex: "wfh_date",
    key: "wfh_date",
    render: (date) => (
      <span className="text-[0.85vw]">{new Date(date).toLocaleDateString()}</span>
    ),
  },
  {
    title: <span className="text-[1vw]">WFH Hours</span>,
    dataIndex: "wfh_hours",
    key: "wfh_hours",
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
        wfhId={row.wfh_id}
        onChange={(newStatus) => handleStatusSelect(row.wfh_id, newStatus)}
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
          title="Are you sure to delete this WFH?"
          onConfirm={() => handleDelete(record.wfh_id)}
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
    <div>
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
          rowKey="wfh_id"
          loading={loading}
          style={{ height: "68vh", width: "100%" }}
          columns={columns}
          pagination={false}
          dataSource={Array.isArray(currentItems) ? currentItems : []}
          rowClassName={(record, index) => `custom-row-${index}`}
        />
      </ConfigProvider>

{/* Edit with prefilled values pass through AddWorkFromHomeList */}
      <AddWorkFromHomeList
        openReqModal={editModalVisible}
        setOpenReqModal={setEditModalVisible}
        editRecord={currentRecord}
      />
    </div>
  );
};
