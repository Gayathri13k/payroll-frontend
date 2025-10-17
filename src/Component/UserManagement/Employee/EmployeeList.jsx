import React, { useEffect, useRef, useState } from "react";
import { Table, Popconfirm, message, ConfigProvider, Tooltip } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineEdit, AiOutlineDelete } from "react-icons/ai";
import UserProfile from "../../../assets/userProfile.jpg";
import { AddEmployee } from "./AddEmployee"; // Modal for edit/add
import axios from "axios";
import { fetchEmployee } from "../../../Redux/Slice/UserManagement/EmployeeThunk";
import { VscEdit } from "react-icons/vsc";
import { useUserContext } from "../../../Context/UserContext";
import DeleteModal from "../../Common/Modal/Delete/DeleteModal";
import DeleteList from "../../Common/Delete/DeleteComponent";
import { AddLeave } from "../../Attendance/Leave/AddLeave";
import { AddWorkFromHomeList } from "../../Attendance/WorkFromHome/AddWorkFromHomeList";
import { AddOverTimeList } from "../../Attendance/OverTime/AddOverTimeList";
import { AddOnDuty } from "../../Attendance/Onduty/AddOnDuty";
import { AddDoubleChargeList } from "../../Attendance/DoubleCharge/AddDoubleChargeList";
import dayjs from "dayjs";

export const EmployeeList = ({ currentItems }) => {
  const dispatch = useDispatch();
  const { data: employeeData, loading } = useSelector(
    (state) => state.employee
  );
  const [openPopoverId, setOpenPopoverId] = useState(null);
  const [openReqPopoverId, setOpenReqPopoverId] = useState(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  // State
  const [deleteModalIsOpen, setDeleteModalIsOpen] = useState(false);
  const [empName, setEmpName] = useState("");
  const [empId, setEmpId] = useState(null);
  const [openReqModal, setOpenReqModal] = useState(false);
  const [reqTabName, setReqTabName] = useState();

  const dropdownRef = useRef(null);
  const reqDropdownRef = useRef(null);

  // Close delete modal
  const closeDeleteModal = () => {
    setDeleteModalIsOpen(false);
    setEmpId(null);
    setEmpName("");
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenPopoverId(null); // close dropdown
      }
      if (
        reqDropdownRef.current &&
        !reqDropdownRef.current.contains(event.target)
      ) {
        setOpenReqPopoverId(null); // close request dropdown
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleRequestForm = async (rowId, items) => {
    setOpenReqModal(true);
    setEmpId(rowId);
    setOpenReqPopoverId(null);
    setReqTabName(items);
  };
  const handleStatusSelect = async (empId, status) => {
    try {
      const statusMap = {
        Active: 1,
        InActive: 2,
        Hold: 3,
      };

      const payload = {
        emp_status: status,
        emp_status_id: statusMap[status],
      };

      await axios.put(
        `${import.meta.env.VITE_API_URL}/employee/put_employee/${empId}`,
        payload
      );

      message.success(`Status updated to ${status}`);
      dispatch(fetchEmployee()); // refresh employee list after update
    } catch (error) {
      console.error("Error updating status:", error);
      message.error("Failed to update status");
    }
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "Hold":
        return "bg-[#FFEAA5] text-[#FF9D00] border-[#FF9D00]";
      case "Active":
        return "bg-[#ECFDF3] text-[#34AE2A] border-[#34AE2A]]";
      case "InActive":
        return "bg-[#FDECEC] text-[#E52A2A] border-[#E52A2A]";
      case "Inactive":
        return "bg-[#FDECEC] text-[#E52A2A] border-[#E52A2A]";
      default:
        return "bg-[#dedfe3] text-[#3e4243] border-[#3e4243]";
    }
  };
  const apiImgUrl = import.meta.env.VITE_API_IMAGE_URL;

  // Fetch employee data on mount
  useEffect(() => {
    dispatch(fetchEmployee());
  }, [dispatch]);

  const columns = [
    {
      title: <span className="text-[1vw] px-[1vw] font-semibold">Profile</span>,
      align: "center",
      width: "4vw",
      render: (row) => {
        const image = `${apiImgUrl}${row?.emp_profile_img}`;
        return (
          <div className="flex justify-center items-center w-full">
            <img
              src={row?.emp_profile_img ? image : UserProfile}
              alt="Profile"
              onError={(e) => {
                e.currentTarget.onerror = null; // prevent infinite loop
                e.currentTarget.src = UserProfile; // fallback
              }}
              className="w-[1.7vw] h-[1.7vw] object-cover rounded-[0.2vw]"
            />
          </div>
        );
      },
    },
    {
      title: <span className="text-[1vw] px-[1vw] font-semibold">Emp ID</span>,
      dataIndex: "emp_id",
      key: "emp_id",
      width: "7vw",
      render: (text) => <span className="text-[0.85vw] ">{text}</span>,
    },

    {
      title: (
        <span className="text-[1vw] px-[1vw] font-semibold">Emp Name</span>
      ),
      key: "name",
      width: "8vw",
       align: "center",
      render: (_, record) => {
        const fullName = `${record.first_name} ${record.last_name}`;
        const displayName =
          fullName.length > 11 ? fullName.slice(0, 11) + "..." : fullName;

        return (
          <Tooltip title={fullName}>
            <span className="text-[0.85vw] px-[1vw]">{displayName}</span>
          </Tooltip>
        );
      },
    },
    {
      title: (
        <span className="text-[1vw] px-[1vw] font-semibold">Designation</span>
      ),
      dataIndex: "designation",
      width: "8vw",
      key: "designation",
       align: "center",
      render: (text) => <span className="text-[0.85vw] ">{text}</span>,
    },
    {
      title: <span className="text-[1vw]  font-semibold">Role Type</span>,
      dataIndex: "role_type",
      key: "role_type",
      width: "6vw",
       align: "center",
      render: (text) => <span className="text-[0.85vw] px-[1vw]">{text}</span>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Department</span>,
      dataIndex: "department",
      key: "department",
       align: "center",
      render: (text) => <span className="text-[0.85vw] px-[1vw]">{text}</span>,
    },
{
  title: <span className="text-[1vw] font-semibold">Reporting MR</span>,
  dataIndex: "reporting_manager",
  key: "reporting_manager",
  align: "center",
   width: "7vw",
  render: (text) => {
    const fullName = text || "";
    const displayName =
      fullName.length > 9 ? fullName.slice(0, 9) + "..." : fullName;

    return (
      <Tooltip title={fullName}>
        <div className="text-[0.85vw] px-[1vw] text-center">{displayName}</div>
      </Tooltip>
    );
  },
}
,

    {
      title: <span className="text-[1vw] px-[1vw] font-semibold">Mobile</span>,
      dataIndex: "phone_number",
      key: "phone_number",
      align: "center",
      render: (text) => <span className="text-[0.85vw] px-[1vw]">{text}</span>,
    },
    {
      title: <span className="text-[1vw] px-[1vw] font-semibold">Email</span>,
      dataIndex: "email",
      key: "email",
      align: "center",  
      render: (text) => {
        const displayText = text.length > 15 ? text.slice(0, 15) + "..." : text; // truncate if longer than 15 chars
        return (
          <Tooltip title={text}>
            <span className="text-[0.85vw] ">{displayText}</span>
          </Tooltip>
        );
      },
    },
    {
      title: <span className="text-[1vw] font-semibold">Created</span>,
      align: "center",
      width: "6vw",
      render: (row) => {
        return (
          <div className="flex items-center justify-center">
            <p className="text-[0.85vw]">
              {dayjs(row.created_date).format("DD MMM, YY")}
            </p>
          </div>
        );
      },
    },
    {
      title: <span className="text-[1vw] font-semibold">Status</span>,
      align: "center",
      width: "6vw",
      render: (row) => {
        const isCurrentPopoverOpen = openPopoverId === row.emp_id;
        return (
          <div className="flex justify-center items-center text-[0.85vw]">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenPopoverId(isCurrentPopoverOpen ? null : row.emp_id);
                setEmpId(row?.emp_id);
              }}
              className={`status-button cursor-pointer flex items-center justify-center text-[0.85vw] font-medium border-[0.1vw] rounded-full w-[5vw] gap-x-[0.7vw] py-[0.1vw] ${getStatusClasses(
                row?.emp_status
              )}`}
            >
              <span>{row?.emp_status}</span>
            </button>
            {isCurrentPopoverOpen && (
              <div
                ref={dropdownRef}
                className="status-dropdown-content absolute z-10 mt-[10.5vw] w-[7vw] bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
              >
                <div className="py-1">
                  {["Active", "InActive", "Hold"].map((status) => (
                    <button
                      key={status}
                      className="block w-full text-left px-4 py-2 text-[0.85vw] text-gray-700 hover:bg-gray-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusSelect(row.emp_id, status);
                        setOpenPopoverId(null);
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
      title: <span className="text-[1vw] font-semibold">Action</span>,
      align: "center",
      width: "5vw",
      render: (row) => {
        return (
          <div className="px-[1vw] flex gap-[1.1vw]">
            <div className="flex items-center gap-[0.8vw]">
              <VscEdit
                className="cursor-pointer"
                size={"1.2vw"}
                onClick={() => {
                  setCurrentRecord(row);
                  setEditModalVisible(true);
                }}
              />
              <AiOutlineDelete
                onClick={() => {
                  setEmpId(row?.emp_id);
                  setEmpName(`${row?.first_name} ${row?.last_name}`);
                  setDeleteModalIsOpen(true);
                }}
                className="cursor-pointer"
                size={"1.2vw"}
              />
            </div>
          </div>
        );
      },
    },
    {
      title: <span className="text-[1vw] font-semibold">Request</span>,
      align: "center",
      width: "6vw",
      render: (row) => {
        const isCurrentPopoverOpen = openReqPopoverId === row.emp_id;
        return (
          <div className="px-[1vw]">
            <div
              className="flex items-center justify-center gap-[0.5vw] text-[0.85vw] border-[0.1vw] border-black rounded-full px-[0.5vw] cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setOpenReqPopoverId(isCurrentPopoverOpen ? null : row.emp_id);
                setEmpId(row?.emp_id);
              }}
            >
              <span>Request</span>
              <span>+</span>
            </div>

            {isCurrentPopoverOpen && (
              <div
                ref={reqDropdownRef}
                className="status-dropdown-content absolute left-[-1.5vw] z-10 mt-[0.5vw] bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none overflow-y-scroll h-[3vw] scrollbar-hide"
              >
                <div className="py-1 ">
                  {[
                    "Leave Request",
                    // "Over Time",
                    // "WFH",
                    // "On Duty",
                    // "Double Charge",
                  ].map((items) => (
                    <button
                      key={items}
                      className="block w-full text-left px-4 py-2 text-[0.85vw] text-gray-700 hover:bg-gray-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRequestForm(row.emp_id, items);
                      }}
                    >
                      {items}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      },
    },
  ];

//   const columns = [
//   {
//     title: <span className="text-[1vw] font-semibold">Profile</span>,
//     align: "center",
//     width: "4vw",
//     render: (row) => {
//       const image = `${apiImgUrl}${row?.emp_profile_img}`;
//       return (
//         <div className="flex justify-center items-center w-full">
//           <img
//             src={row?.emp_profile_img ? image : UserProfile}
//             alt="Profile"
//             onError={(e) => {
//               e.currentTarget.onerror = null;
//               e.currentTarget.src = UserProfile;
//             }}
//             className="w-[1.7vw] h-[1.7vw] object-cover rounded-[0.2vw]"
//           />
//         </div>
//       );
//     },
//   },
//   {
//     title: <span className="text-[1vw] font-semibold">Emp ID</span>,
//     dataIndex: "emp_id",
//     key: "emp_id",
//     align: "center",
//     width: "10vw",
//     render: (text) => (
//       <div className="text-[0.85vw]  text-center">{text}</div>
//     ),
//   },
//   {
//     title: <span className="text-[1vw] font-semibold">Emp Name</span>,
//     key: "name",
//     align: "center",
//     width: "6vw",
//     render: (_, record) => {
//       const fullName = `${record.first_name} ${record.last_name}`;
//       const displayName =
//         fullName.length > 11 ? fullName.slice(0, 11) + "..." : fullName;

//       return (
//         <Tooltip title={fullName}>
//           <div className="text-[0.85vw]  text-center">
//             {displayName}
//           </div>
//         </Tooltip>
//       );
//     },
//   },
// {
//   title: <span className="text-[1vw] font-semibold">Designation</span>,
//   dataIndex: "designation",
//   key: "designation",
//   align: "center",
//   width: "6vw",
//   render: (text) => {
//     const fullText = text || "";
//     const displayText =
//       fullText.length > 9 ? fullText.slice(0, 9) + "..." : fullText;

//     return (
//       <Tooltip title={fullText}>
//         <div className="text-[0.85vw] px-[1vw] text-center">{displayText}</div>
//       </Tooltip>
//     );
//   },
// },
//   {
//     title: <span className="text-[1vw] font-semibold">Role Type</span>,
//     dataIndex: "role_type",
//     key: "role_type",
//     align: "center",
//     width: "6vw",
//     render: (text) => (
//       <div className="text-[0.85vw] px-[1vw] text-center">{text}</div>
//     ),
//   },
//   {
//     title: <span className="text-[1vw] font-semibold">Department</span>,
//     dataIndex: "department",
//     key: "department",
//     align: "center",
//     render: (text) => (
//       <div className="text-[0.85vw] px-[1vw] text-center">{text}</div>
//     ),
//   },
// {
//   title: <span className="text-[1vw] font-semibold">ReportingMR</span>,
//   dataIndex: "reporting_manager",
//   key: "reporting_manager",
//   align: "center",
//    width: "7vw",
//   render: (text) => {
//     const fullName = text || "";
//     const displayName =
//       fullName.length > 9 ? fullName.slice(0, 9) + "..." : fullName;

//     return (
//       <Tooltip title={fullName}>
//         <div className="text-[0.85vw] px-[1vw] text-center">{displayName}</div>
//       </Tooltip>
//     );
//   },
// }
// ,
//   {
//     title: <span className="text-[1vw] font-semibold">Mobile</span>,
//     dataIndex: "phone_number",
//     key: "phone_number",
//     align: "center",
//     render: (text) => (
//       <div className="text-[0.85vw] px-[1vw] text-center">{text}</div>
//     ),
//   },
//   {
//     title: <span className="text-[1vw] font-semibold">Email</span>,
//     dataIndex: "email",
//     key: "email",
//     align: "center",
//      width: "6vw",
//     render: (text) => {
//       const displayText = text.length > 15 ? text.slice(0, 15) + "..." : text;
//       return (
//         <Tooltip title={text}>
//           <div className="text-[0.85vw] px-[1vw] text-center">
//             {displayText}
//           </div>
//         </Tooltip>
//       );
//     },
//   },
//   {
//     title: <span className="text-[1vw] font-semibold">Created</span>,
//     align: "center",
//     width: "6vw",
//     render: (row) => (
//       <div className="text-[0.85vw] px-[1vw] text-center">
//         {dayjs(row.created_date).format("DD MMM, YY")}
//       </div>
//     ),
//   },
//   {
//     title: <span className="text-[1vw] font-semibold">Status</span>,
//     align: "center",
//     width: "6vw",
//     render: (row) => {
//       const isCurrentPopoverOpen = openPopoverId === row.emp_id;
//       return (
//         <div className="flex justify-center items-center text-[0.85vw] px-[1vw]">
//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               setOpenPopoverId(isCurrentPopoverOpen ? null : row.emp_id);
//               setEmpId(row?.emp_id);
//             }}
//             className={`status-button cursor-pointer flex items-center justify-center text-[0.85vw] font-medium border-[0.1vw] rounded-full w-[5vw] gap-x-[0.7vw] py-[0.1vw] ${getStatusClasses(
//               row?.emp_status
//             )}`}
//           >
//             <span>{row?.emp_status}</span>
//           </button>
//           {isCurrentPopoverOpen && (
//             <div
//               ref={dropdownRef}
//               className="status-dropdown-content absolute z-10 mt-[10.5vw] w-[7vw] bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
//             >
//               <div className="py-1">
//                 {["Active", "InActive", "Hold"].map((status) => (
//                   <button
//                     key={status}
//                     className="block w-full text-left px-4 py-2 text-[0.85vw] text-gray-700 hover:bg-gray-100"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleStatusSelect(row.emp_id, status);
//                       setOpenPopoverId(null);
//                     }}
//                   >
//                     {status}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       );
//     },
//   },
//   {
//     title: <span className="text-[1vw] font-semibold">Action</span>,
//     align: "center",
//     width: "5vw",
//     render: (row) => {
//       return (
//         <div className="flex justify-center items-center gap-[1.1vw] px-[1vw]">
//           <VscEdit
//             className="cursor-pointer"
//             size={"1.2vw"}
//             onClick={() => {
//               setCurrentRecord(row);
//               setEditModalVisible(true);
//             }}
//           />
//           <AiOutlineDelete
//             onClick={() => {
//               setEmpId(row?.emp_id);
//               setEmpName(`${row?.first_name} ${row?.last_name}`);
//               setDeleteModalIsOpen(true);
//             }}
//             className="cursor-pointer"
//             size={"1.2vw"}
//           />
//         </div>
//       );
//     },
//   },
//   {
//     title: <span className="text-[1vw] font-semibold">Request</span>,
//     align: "center",
//     width: "6vw",
//     render: (row) => {
//       const isCurrentPopoverOpen = openReqPopoverId === row.emp_id;
//       return (
//         <div className="flex justify-center items-center px-[1vw]">
//           <div
//             className="flex items-center justify-center gap-[0.5vw] text-[0.85vw] border-[0.1vw] border-black rounded-full px-[0.5vw] cursor-pointer"
//             onClick={(e) => {
//               e.stopPropagation();
//               setOpenReqPopoverId(isCurrentPopoverOpen ? null : row.emp_id);
//               setEmpId(row?.emp_id);
//             }}
//           >
//             <span>Request</span>
//             <span>+</span>
//           </div>

//           {isCurrentPopoverOpen && (
//             <div
//               ref={reqDropdownRef}
//               className="status-dropdown-content absolute left-[-1.5vw] z-10 mt-[0.5vw] bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none overflow-y-scroll h-[11vw] scrollbar-hide"
//             >
//               <div className="py-1">
//                 {[
//                   "Leave Request",
//                   "Over Time",
//                   "WFH",
//                   "On Duty",
//                   "Double Charge",
//                 ].map((items) => (
//                   <button
//                     key={items}
//                     className="block w-full text-left px-4 py-2 text-[0.85vw] text-gray-700 hover:bg-gray-100"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleRequestForm(row.emp_id, items);
//                     }}
//                   >
//                     {items}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       );
//     },
//   },
// ];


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
          rowKey="emp_id"
          loading={loading}
          style={{ height: "68vh", width: "100%" }}
          columns={columns}
          pagination={false}
          dataSource={Array.isArray(currentItems) ? currentItems : employeeData}
        />
      </ConfigProvider>

      <AddEmployee
        openEmpModal={editModalVisible}
        setOpenEmpModal={setEditModalVisible}
        editRecord={currentRecord}
      />

      {reqTabName === "Leave Request" ? (
        <AddLeave
          openReqModal={openReqModal}
          setOpenReqModal={setOpenReqModal}
        />
      ) : reqTabName === "Over Time" ? (
        <AddOverTimeList
          openReqModal={openReqModal}
          setOpenReqModal={setOpenReqModal}
        />
      ) : reqTabName === "WFH" ? (
        <AddWorkFromHomeList
          openReqModal={openReqModal}
          setOpenReqModal={setOpenReqModal}
        />
      ) : reqTabName === "On Duty" ? (
        <AddOnDuty
          openReqModal={openReqModal}
          setOpenReqModal={setOpenReqModal}
        />
      ) : (
        <AddDoubleChargeList
          openReqModal={openReqModal}
          setOpenReqModal={setOpenReqModal}
        />
      )}
      {deleteModalIsOpen && (
        <DeleteModal
          show={deleteModalIsOpen}
          onClose={closeDeleteModal}
          height="20vw"
          width="30vw"
          closeicon={false}
        >
          <DeleteList
            setDeleteModalIsOpen={setDeleteModalIsOpen}
            title={`Want to delete ${empName} 's Details ?`}
            api={`${
              import.meta.env.VITE_API_URL
            }/employee/delete_employee/${empId}`}
            onSuccess={() => {
              dispatch(fetchEmployee()); // refresh list
            }}
          />
        </DeleteModal>
      )}
    </div>
  );
};
