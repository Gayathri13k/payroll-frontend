import { useEffect, useRef, useState } from "react";
import { Table, Button, Popconfirm, message, Modal, ConfigProvider } from "antd";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";
import { fetchDoubleCharge } from "../../../Redux/Slice/Attendance/ThunkAttendance/AttendanceThunk";
import { AddDoubleChargeList } from "./AddDoubleChargeList";


// Validation Schema
const DCFormSchema = Yup.object().shape({
  dp_hours: Yup.number().required("Double charge hours are required").min(1, "Minimum 1 hour"),
  remarks: Yup.string(),
  status: Yup.string().required("Status is required"),
});

// Status Dropdown

const StatusDropdown = ({ currentStatus, dpId, onChange }) => {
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
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <div className="absolute z-10 mt-[0.5vw] w-[7vw] bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
          <div className="py-1">
            {["approved", "pending", "Rejected", "Request"].map((opt) => (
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


export const DoubleChargeList = ({ currentItems }) => {
  const dispatch = useDispatch();
  const { data: DCData, loading } = useSelector((state) => state.doubleCharge);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  useEffect(() => {
    dispatch(fetchDoubleCharge());
  }, [dispatch]);

  // Delete Double Charge
  const handleDelete = async (dp_id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/employee/delete_dbl_charge/${dp_id}`);
      message.success("Double charge deleted successfully");
      dispatch(fetchDoubleCharge());
    } catch (err) {
      console.error("Error deleting double charge:", err);
      message.error("Failed to delete double charge");
    }
  };

  // Edit
  const handleEdit = (record) => {
    setCurrentRecord(record);
    setEditModalVisible(true);
  };

  // Update Double Charge
  const handleUpdate = async (values) => {
    try {
      const payload = { ...currentRecord, ...values };
      await axios.put(
        `${import.meta.env.VITE_API_URL}/employee/update_dbl_charge/${currentRecord.dp_id}`,
        payload
      );
      message.success("Double charge updated successfully");
      setEditModalVisible(false);
      dispatch(fetchDoubleCharge());
    } catch (err) {
      console.error("Error updating double charge:", err);
      message.error("Failed to update double charge");
    }
  };

  // Status update
  const handleStatusSelect = async (dpId, newStatus) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/employee/update_dbl_charge/${dpId}`,
        { status: newStatus }
      );
      message.success(`Status updated to ${newStatus}`);
      dispatch(fetchDoubleCharge());
    } catch (err) {
      console.error("Error updating status:", err);
      message.error("Failed to update status");
    }
  };

 const columns = [
  {
    title: <span className="text-[1vw] ml-5 inline-block">DC ID</span>,
    dataIndex: "dp_id",
    key: "dp_id",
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
    title: <span className="text-[1vw]">DC Date</span>,
    dataIndex: "dp_date",
    key: "dp_date",
    render: (date) => (
      <span className="text-[0.85vw]">{new Date(date).toLocaleDateString()}</span>
    ),
  },
  {
    title: <span className="text-[1vw]">DC Hours</span>,
    dataIndex: "dp_hours",
    key: "dp_hours",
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
        dpId={row.dp_id}
        onChange={(newStatus) => handleStatusSelect(row.dp_id, newStatus)}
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
          title="Are you sure to delete this double charge?"
          onConfirm={() => handleDelete(record.dp_id)}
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
          rowKey="dp_id"
          loading={loading}
          style={{ height: "68vh", width: "100%" }}
          columns={columns}
          pagination={false}
          dataSource={Array.isArray(currentItems) ? currentItems : []}
        />
      </ConfigProvider>

{/* Edit with prefilled values pass through AddDoubleChargeList */}
      <AddDoubleChargeList
        openReqModal={editModalVisible}
        setOpenReqModal={setEditModalVisible}
        editRecord={currentRecord}
      />
    </div>
  );
};
