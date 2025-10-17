// import React, { useState, useEffect } from "react";
// import { ConfigProvider, Table } from "antd";
// import axios from "axios";

// const BASE_URL = import.meta.env.VITE_API_URL;

// export default function AttendanceList({ selectedDate }) {
//   const [attendanceData, setAttendanceData] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Fetch all attendance
//   const fetchAllAttendance = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get(`${BASE_URL}/attendance/attendance`);
//       setAttendanceData(res?.data || []);
//     } catch (err) {
//       console.error("Error fetching all attendance:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch attendance by date
//   const fetchAttendanceByDate = async (date) => {
//     setLoading(true);
//     try {
//       const response = await axios.get(
//         `${BASE_URL}/attendance/attendance/${date}`
//       );
//       setAttendanceData(response.data || []);
//     } catch (error) {
//       console.error("Error fetching attendance:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Whenever selectedDate changes → decide what to fetch
//   useEffect(() => {
//     if (selectedDate) {
//       fetchAttendanceByDate(selectedDate);
//     } else {
//       fetchAllAttendance();
//     }
//   }, [selectedDate]);

//   const columns = [
//     {
//       title: <span className="text-[1vw] font-semibold">Employee ID</span>,
//       dataIndex: "employeeId",
//       key: "employeeId",
//       align: "center",
//       width: "15vw",
//       render: (text) => <div className="text-[0.85vw]">{text}</div>,
//     },
//     {
//       title: <span className="text-[1vw] font-semibold">Status</span>,
//       dataIndex: "attn_status",
//       key: "attn_status",
//       align: "center",
//       width: "10vw",
//       render: (text) => <div className="text-[0.85vw]">{text}</div>,
//     },
//     {
//       title: <span className="text-[1vw] font-semibold">Check In</span>,
//       dataIndex: "check_in_time",
//       key: "check_in_time",
//       align: "center",
//       width: "12vw",
//       render: (text) => <div className="text-[0.85vw]">{text}</div>,
//     },
//     {
//       title: <span className="text-[1vw] font-semibold">Check Out</span>,
//       dataIndex: "check_out_time",
//       key: "check_out_time",
//       align: "center",
//       width: "12vw",
//       render: (text) => <div className="text-[0.85vw]">{text}</div>,
//     },
//     {
//       title: <span className="text-[1vw] font-semibold">Work Hours</span>,
//       dataIndex: "work_hours",
//       key: "work_hours",
//       align: "center",
//       width: "10vw",
//       render: (text) => <div className="text-[0.85vw]">{text}</div>,
//     },
//     {
//       title: <span className="text-[1vw] font-semibold">Remarks</span>,
//       dataIndex: "remarks",
//       key: "remarks",
//       align: "center",
//       width: "15vw",
//       render: (text) => <div className="text-[0.85vw]">{text || "-"}</div>,
//     },
//   ];

//   return (
//     <ConfigProvider
//       theme={{
//         components: {
//           Table: {
//             rowHoverBg: "rgb(255, 255, 255, 0)",
//             rowSelectedBg: "rgb(255, 255, 255, 0)",
//             rowSelectedHoverBg: "rgb(255, 255, 255, 0)",
//             borderRadius: "2vw",
//             shadowHover: "0 0.5vw 1vw rgba(0, 0, 0, 0.15)",
//           },
//         },
//       }}
//     >
//       <Table
//         loading={loading}
//         style={{ height: "68vh", width: "100%" }}
//         columns={columns}
//         pagination={false}
//         dataSource={attendanceData}
//         rowClassName={(record, index) => `custom-row-${index}`}
//       />
//     </ConfigProvider>
//   );
// }





import {useEffect } from "react";
import { ConfigProvider, Table } from "antd";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { fetchAttendanceByDate } from "../../../Redux/Slice/Attendance/ThunkAttendance/AttendanceThunk";


const BASE_URL = import.meta.env.VITE_API_URL;

export default function AttendanceList({ selectedDate }) {
  const { attendanceList} = useSelector((state) => state.attendance);
  const dispatch = useDispatch();

useEffect(() => {
  const today = dayjs().format("YYYY-MM-DD");
  dispatch(fetchAttendanceByDate(today));
}, [dispatch]);

useEffect(() => {
  if (selectedDate) {
    dispatch(fetchAttendanceByDate(selectedDate));
  }
}, [selectedDate, dispatch]);


  const columns = [
    {
      title: <span className="text-[1vw] font-semibold">Employee ID</span>,
      dataIndex: "employeeId",
      key: "employeeId",
      align: "center",
      width: "15vw",
      render: (text) => <div className="text-[0.85vw]">{text}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Status</span>,
      dataIndex: "attn_status",
      key: "attn_status",
      align: "center",
      width: "10vw",
      render: (text) => <div className="text-[0.85vw]">{text}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Check In</span>,
      dataIndex: "check_in_time",
      key: "check_in_time",
      align: "center",
      width: "12vw",
      render: (text) => <div className="text-[0.85vw]">{text}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Check Out</span>,
      dataIndex: "check_out_time",
      key: "check_out_time",
      align: "center",
      width: "12vw",
      render: (text) => <div className="text-[0.85vw]">{text}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Work Hours</span>,
      dataIndex: "work_hours",
      key: "work_hours",
      align: "center",
      width: "10vw",
      render: (text) => <div className="text-[0.85vw]">{text}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Remarks</span>,
      dataIndex: "remarks",
      key: "remarks",
      align: "center",
      width: "15vw",
      render: (text) => <div className="text-[0.85vw]">{text || "-"}</div>,
    },
  ];

  return (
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
        loading={useSelector((state) => state.attendance.loading)}

        style={{ height: "68vh", width: "100%" }}
        columns={columns}
        pagination={false}
        dataSource={attendanceList || []}

        rowClassName={(record, index) => `custom-row-${index}`}
      />
    </ConfigProvider>
  );
}
