// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Slice/Login/LoginSlice";
import employee from "../Slice/UserManagement/EmployeeSlice";
import PlansReducer from "../Slice/PlanManagement/PlanSlice";

import leaveReducer from "../Slice/Attendance/leaveSlice";
import overtimeReducer from "../Slice/Attendance/overtimeSlice";
import wfhReducer from "../Slice/Attendance/wfhSlice";
import ondutyReducer from "../Slice/Attendance/ondutySlice";
import doubleChargeReducer from "../Slice/Attendance/doubleChargeSlice";
import attendanceReducer from "../Slice/Attendance/AttendanceSlice"; 

import clientReducer from "../Slice/ClientDetails/clientSlice";

export const store = configureStore({
  reducer: {
    employee: employee,
    auth: authReducer,
    plans: PlansReducer,
    // Attendance
    attendance: attendanceReducer,
    leave: leaveReducer,
    overtime: overtimeReducer,
    workFromHome: wfhReducer,
    onDuty: ondutyReducer,
    doubleCharge: doubleChargeReducer,

    //Client details
    client: clientReducer,
  },
});
