import { Modal } from "antd";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { DatePicker } from "antd";
import axios from "axios";

import { useDispatch } from "react-redux";
import { fetchLeaveRequest } from "../../../Redux/Slice/Attendance/ThunkAttendance/AttendanceThunk";
import dayjs from "dayjs";
const { RangePicker } = DatePicker;

// Yup validation schema
const LeaveFormSchema = Yup.object().shape({
  employeeId: Yup.string().required("Employee ID is required"),
  date_range: Yup.array()
    .nullable()
    .required("Date range is required")
    .test("checkLength", "Both start and end dates are required", (value) => {
      return value && value.length === 2;
    })
    .test("endDate", "End date cannot be before start date", (value) => {
      if (!value || value.length !== 2) return true;
      return value[1].isAfter(value[0]) || value[1].isSame(value[0], "day");
    }),
  leave_type: Yup.string().required("Leave type is required"),
  approved_by: Yup.string().required("Approved by is required"),
  remarks: Yup.string(),
  workmode_status: Yup.string().required("Status is required"),
});

export const AddLeave = ({ openReqModal, setOpenReqModal, editRecord }) => {
  const isEdit = !!editRecord;
  const dispatch = useDispatch();
  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none transition-all duration-300 text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 text-[1vw]";
  const errorClasses = "absolute bottom-[-1.2vw] text-red-500 text-[0.7vw]";

  return (
    <>
      <Modal
        title="Leave Form"
        open={openReqModal}
        onCancel={() => setOpenReqModal(false)}
        footer={null}
        centered
        width={700}
        destroyOnHidden
      >
        <Formik
          enableReinitialize
          initialValues={{
            employeeId: editRecord?.employeeId || "",
            date_range: editRecord
              ? [
                  dayjs(editRecord.leave_start_date),
                  dayjs(editRecord.leave_end_date),
                ]
              : null,

            leave_type: editRecord?.leave_type || "",
            approved_by: editRecord?.approved_by || "",
            remarks: editRecord?.remarks || "",
            workmode_status: editRecord?.workmode_status || "",
          }}
          validationSchema={LeaveFormSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              //           const submitValues = {
              //             ...values,
              //             leave_start_date: values.date_range
              //               ? values.date_range[0].format("YYYY-MM-DD")
              //               : "",
              //             leave_end_date: values.date_range
              //               ? values.date_range[1].format("YYYY-MM-DD")
              //               : "",
              //               work_mode:"leave",
              //               work_mode_id: 1,
              //                attendance_type: "leave",
              // attendance_type_id: 2,
              // unpaid_minutes: 0,
              // late_minuites: 0,
              // attn_date: "2026-10-01",
              // attn_status: "leave",
              // check_in_time: "2026-10-01T09:12:36.000Z",
              // check_out_time: "2026-10-01T06:12:36.000Z",
              // work_hours: 8.5,

              // shift_type: "DAY",
              //           };
              const startDate = values.date_range
                ? values.date_range[0].format("YYYY-MM-DD")
                : "";
              const submitValues = {
                ...values,
                leave_start_date: startDate,
                leave_end_date: values.date_range
                  ? values.date_range[1].format("YYYY-MM-DD")
                  : "",
                work_mode: "leave",
                work_mode_id: 1,
                attendance_type: "leave",
                attendance_type_id: 2,
                unpaid_minutes: 0,
                late_minuites: 0,
                attn_date: startDate,
                attn_status: "leave",
                check_in_time: `${startDate}T09:00:00.000Z`,
                check_out_time: `${startDate}T18:00:00.000Z`,
                work_hours: 8.5,
                shift_type: "DAY",
              };
              delete submitValues.date_range;

              let response;
              if (isEdit) {
                response = await axios.put(
                  `${import.meta.env.VITE_API_URL}/employee/update_emp_leave/${
                    editRecord.leave_id
                  }`,
                  submitValues
                );
                alert("Leave updated successfully!");
              } else {
                response = await axios.post(
                  `${import.meta.env.VITE_API_URL}/attendance/add-attendance`,
                  submitValues
                );
                alert("Leave added successfully!");
              }

              // refresh table
              dispatch(fetchLeaveRequest());

              resetForm();
              setOpenReqModal(false);
            } catch (error) {
              console.error("Error:", error);
              alert("Something went wrong. Please try again.");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({
            isSubmitting,
            setFieldValue,
            values,
            errors,
            touched,
            resetForm,
          }) => (
            <Form className="px-[2vw]">
              {/* Date Range */}
              <div className="relative mb-6">
                <label className={labelClasses}>Leave Dates:</label>
                <RangePicker
                  value={values.date_range}
                  onChange={(dates) => setFieldValue("date_range", dates)}
                  format="YYYY-MM-DD"
                  style={{
                    width: "100%",
                    height: "2.25vw",
                    padding: "0 1vw",
                    fontSize: "0.8vw",
                    borderRadius: "0.375rem",
                    border: "1px solid #d1d5db",
                  }}
                />
                {errors.date_range && touched.date_range && (
                  <div className={errorClasses}>{errors.date_range}</div>
                )}
              </div>

              {/* Two-column fields */}
              <div className="flex flex-wrap -mx-3">
                <div className="w-1/2 px-3 relative mb-6">
                  <label className={labelClasses}>Employee ID:</label>
                  <Field
                    type="text"
                    name="employeeId"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="employeeId"
                    component="div"
                    className={errorClasses}
                  />
                </div>

                <div className="w-1/2 px-3 relative mb-6">
                  <label className={labelClasses}>Leave Type:</label>
                  <Field as="select" name="leave_type" className={inputClasses}>
                    <option value="">Select leave type</option>
                    <option value="Sick">Sick</option>
                    <option value="Casual">Casual</option>
                    <option value="Annual">Annual</option>
                  </Field>
                  <ErrorMessage
                    name="leave_type"
                    component="div"
                    className={errorClasses}
                  />
                </div>

                <div className="w-1/2 px-3 relative mb-6">
                  <label className={labelClasses}>Approved By:</label>
                  <Field
                    type="text"
                    name="approved_by"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="approved_by"
                    component="div"
                    className={errorClasses}
                  />
                </div>

                <div className="w-1/2 px-3 relative mb-6">
                  <label className={labelClasses}>Status:</label>
                  <Field
                    as="select"
                    name="workmode_status"
                    className={inputClasses}
                  >
                    <option value="">Select workmode_status</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </Field>
                  <ErrorMessage
                    name="workmode_status"
                    component="div"
                    className={errorClasses}
                  />
                </div>

                {/* Remarks */}
                <div className="w-full px-3 relative mb-6">
                  <label className={labelClasses}>Remarks:</label>
                  <Field
                    as="textarea"
                    name="remarks"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="remarks"
                    component="div"
                    className={errorClasses}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => resetForm()}
                  className="px-6 py-3 rounded-[0.5vw] bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-colors"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-6 py-3 rounded-[0.5vw] text-white font-semibold transition-colors duration-200 ${
                    isSubmitting
                      ? "bg-indigo-400 cursor-not-allowed"
                      : "bg-[#4C67ED] hover:bg-[#2f4096]"
                  }`}
                >
                  {isSubmitting
                    ? isEdit
                      ? "Updating..."
                      : "Submitting..."
                    : isEdit
                    ? "Update"
                    : "Submit"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};
