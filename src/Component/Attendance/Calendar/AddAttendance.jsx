import React from "react";
import { DatePicker } from "antd";
import { Modal } from "antd";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { fetchAttendanceByDate } from "../../../Redux/Slice/Attendance/ThunkAttendance/AttendanceThunk";
// import Modal from "../../Common/Modal/Modal";
// import "../../Common/Modal/Modal.css";
const BASE_URL = import.meta.env.VITE_API_URL;

const attendanceSchema = Yup.object().shape({
  employeeId: Yup.string().required("Employee is required"),
  attendance_date: Yup.date().required("Attendance date is required"),
  // attendance_status: Yup.string().required("Status is required"),
  check_in_time: Yup.string().required("Check-in time is required"),
  check_out_time: Yup.string().required("Check-out time is required"),
  // work_hours: Yup.number().min(0, "Cannot be negative"),
  remarks: Yup.string(),
  shift_type: Yup.string().required("Shift type is required"),
  // late_minutes: Yup.number().min(0, "Cannot be negative"),
  // unpaid_minutes: Yup.number().min(0, "Cannot be negative"),
  // shift_timing: Yup.string().required("Shift timing is required"),
});

export const AddAttendanceForm = ({
  openAddAttendanceModal,
  setOpenAddAttendanceModal,
  empDataById,
}) => {
  const inputClasses = "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 text-[0.9vw]";
  const errorClasses = "text-red-500 text-[0.7vw] mt-1";
  const dispatch = useDispatch();

  const handleSubmit = async (values, resetForm) => {
    let payload = {
      employeeId: values.employeeId,
      attn_date: values.attendance_date,
      attn_status: values.attendance_status || "Present",
      check_in_time: values.check_in_time,
      check_out_time: values.check_out_time,
      work_hours: 9,
      remarks: values.remarks,
      shift_type: values.shift_type,
      
      late_minuites: 0,
      unpaid_minutes: 0,
      Shift_timing: 9,

      approved_by: values.approved_by,
      workmode_status: values.workmode_status,
      // workmode_status_id: values.workmode_status_id,
    };

    // Conditionally add work_mode fields
    if (values.attendance_status === "Onduty") {
      payload = {
        ...payload,
        work_mode: "onduty",
        work_mode_id: 3,
        onduty_location: values.onduty_location,
      };
    } else if (values.attendance_status === "Overtime") {
      payload = {
        ...payload,
        work_mode: "overtime",
        work_mode_id: 4,
        overtime_hours: values.overtime_hours,
      };
    } else if (values.attendance_status === "Double Charge") {
      payload = {
        ...payload,
        work_mode: "doublecharge",
        work_mode_id: 5,
        double_charge_hours: values.double_charge_hours,
      };
    } else if (values.attendance_status === "Work From Home") {
      payload = {
        ...payload,
        work_mode: "wfh",
        work_mode_id: 2,
        wfh_hours: values.wfh_hours,
         attendance_type_id:1,
        attendance_type:"Present",
      };
    } else {
      // Default case — Present
      payload = {
        ...payload,
        work_mode: "present",
        work_mode_id: 6,
        attendance_type_id:1,
        attendance_type:"Present",
      };
    }

    try {
      await axios.post(`${BASE_URL}/attendance/add-attendance`, payload);

      toast.success("Attendance inserted successfully");

      // ✅ Reset form & close modal
      resetForm();
      setOpenAddAttendanceModal(false);

      // ✅ Dispatch Redux thunk to refresh today's attendance
      const today = dayjs().format("YYYY-MM-DD");
      dispatch(fetchAttendanceByDate(today)); // <-- THIS LINE ensures Redux updates attendanceList
    } catch (error) {
      console.error(error);
      toast.error("Failed to insert attendance");
    }
  };

  return (
    <Modal
      title="Add Attendance"
      open={openAddAttendanceModal}
      onCancel={() => setOpenAddAttendanceModal(false)}
      footer={null}
      width={900}
      styles={{
        body: {
          maxHeight: "70vh",
          overflowY: "auto",
          paddingRight: "1rem",
        },
      }}
      centered
      destroyOnHidden

      // using common modal
      // isOpen={openAddAttendanceModal}
      // onClose={() => {
      //   setOpenAddAttendanceModal(false);
      // }}
      // width="60vw"
      // height="46vw"
      // style={{ overflowY: "auto", overflowX: "hidden" }}
    >
      <Formik
        initialValues={{
          employeeId: empDataById?.emp_id || "",
          attendance_date: "",
          attendance_status: "",
          check_in_time: "",
          check_out_time: "",
          work_hours: "",
          remarks: "",
          shift_type: "",
          late_minutes: "",
          unpaid_minutes: "",
          shift_timing: "",
          onduty_location: "",
          overtime_hours: "",
          double_charge_hours: "",
          approved_by: "",
          workmode_status: "",
          // workmode_status_id: "",
        }}
        validationSchema={attendanceSchema}
        onSubmit={(values, { resetForm }) => handleSubmit(values, resetForm)}
      >
        {({ values, setFieldValue, isSubmitting }) => (
          <Form className="flex flex-wrap -mx-3 ">
            {/* Column 1 */}
            <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Employee:</label>
              <Field name="employeeId" className={inputClasses} />
              <ErrorMessage
                name="employeeId"
                component="div"
                className={errorClasses}
              />
            </div>

            <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Attendance Date:</label>
              <Field
                name="attendance_date"
                type="date"
                className={inputClasses}
              />
              <ErrorMessage
                name="attendance_date"
                component="div"
                className={errorClasses}
              />
            </div>

            <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Check-in:</label>
              <DatePicker
                showTime
                format="YYYY-MM-DD hh:mm A"
                value={
                  values.check_in_time ? dayjs(values.check_in_time) : null
                }
                onChange={(date, dateString) =>
                  setFieldValue("check_in_time", dateString)
                }
                className={inputClasses}
              />
              <ErrorMessage
                name="check_in_time"
                component="div"
                className={errorClasses}
              />
            </div>

            <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Check-out:</label>
              <DatePicker
                showTime
                format="YYYY-MM-DD hh:mm A"
                value={
                  values.check_out_time ? dayjs(values.check_out_time) : null
                }
                onChange={(date, dateString) =>
                  setFieldValue("check_out_time", dateString)
                }
                className={inputClasses}
              />
              <ErrorMessage
                name="check_out_time"
                component="div"
                className={errorClasses}
              />
            </div>

            {/* <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Work Hours:</label>
              <Field name="work_hours" type="number" className={inputClasses} />
              <ErrorMessage
                name="work_hours"
                component="div"
                className={errorClasses}
              />
            </div> */}

            <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Remarks:</label>
              <Field name="remarks" type="text" className={inputClasses} />
              <ErrorMessage
                name="remarks"
                component="div"
                className={errorClasses}
              />
            </div>

            <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Shift Type:</label>
              <Field name="shift_type" type="text" className={inputClasses} />
              <ErrorMessage
                name="shift_type"
                component="div"
                className={errorClasses}
              />
            </div>

            {/* <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Late Minutes:</label>
              <Field
                name="late_minutes"
                type="number"
                className={inputClasses}
              />
              <ErrorMessage
                name="late_minutes"
                component="div"
                className={errorClasses}
              />
            </div> */}

            {/* <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Unpaid Minutes:</label>
              <Field
                name="unpaid_minutes"
                type="number"
                className={inputClasses}
              />
              <ErrorMessage
                name="unpaid_minutes"
                component="div"
                className={errorClasses}
              />
            </div> */}

            {/* <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Shift Timing:</label>
              <Field name="shift_timing" type="text" className={inputClasses} />
              <ErrorMessage
                name="shift_timing"
                component="div"
                className={errorClasses}
              />
            </div> */}

            <div className="w-1/2 px-3 mb-6">
              <label className={labelClasses}>Status:</label>
              <Field
                as="select"
                name="attendance_status"
                className={inputClasses}
              >
                <option value="">-- Select --</option>

                <option>Onduty</option>
                <option>Overtime</option>
                <option>Double Charge</option>
                <option>Work From Home</option>
              </Field>
              <ErrorMessage
                name="attendance_status"
                component="div"
                className={errorClasses}
              />
            </div>

            {/* Conditional fields for Onduty, Overtime, Double Charge */}
            {["Onduty", "Overtime", "Double Charge", "Work From Home"].includes(
              values.attendance_status
            ) && (
              <>
                {/* Approved By */}
                <div className="w-1/2 px-3 mb-6">
                  <label className={labelClasses}>Approved by</label>
                  <Field
                    name="approved_by"
                    type="text"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="approved_by"
                    component="div"
                    className={errorClasses}
                  />
                </div>

                {/* Workmode Status */}
                <div className="w-1/2 px-3 mb-6">
                  <label className={labelClasses}>Workmode Status:</label>
                  <Field
                    as="select"
                    name="workmode_status"
                    className={inputClasses}
                  >
                    <option value="">-- Select --</option>
                    <option>Approved</option>
                    <option>Pending</option>
                  </Field>
                  <ErrorMessage
                    name="workmode_status"
                    component="div"
                    className={errorClasses}
                  />
                </div>

                {/* Onduty / Overtime / Double Charge specific input */}
                {values.attendance_status === "Onduty" && (
                  <div className="w-1/2 px-3 mb-6">
                    <label className={labelClasses}>Onduty Location:</label>
                    <Field
                      name="onduty_location"
                      type="number"
                      className={inputClasses}
                      placeholder="Enter location ID"
                    />
                    <ErrorMessage
                      name="onduty_location"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                )}

                {values.attendance_status === "Overtime" && (
                  <div className="w-1/2 px-3 mb-6">
                    <label className={labelClasses}>Overtime Hours:</label>
                    <Field
                      name="overtime_hours"
                      type="number"
                      className={inputClasses}
                      placeholder="Enter hours"
                    />
                    <ErrorMessage
                      name="overtime_hours"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                )}

                {values.attendance_status === "Double Charge" && (
                  <div className="w-1/2 px-3 mb-6">
                    <label className={labelClasses}>Double Charge Hours:</label>
                    <Field
                      name="double_charge_hours"
                      type="number"
                      className={inputClasses}
                      placeholder="Enter hours"
                    />
                    <ErrorMessage
                      name="double_charge_hours"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                )}
                {values.attendance_status === "Work From Home" && (
                  <div className="w-1/2 px-3 mb-6">
                    <label className={labelClasses}>WFH Hours:</label>
                    <Field
                      name="wfh_hours"
                      type="number"
                      className={inputClasses}
                      placeholder="Enter hours"
                    />
                    <ErrorMessage
                      name="wfh_hours"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                )}
              </>
            )}

            {/* Submit */}
            <div className="flex justify-end mt-6 w-full px-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 rounded bg-[#4C67ED] text-white font-semibold hover:bg-[#2f4096]"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};
