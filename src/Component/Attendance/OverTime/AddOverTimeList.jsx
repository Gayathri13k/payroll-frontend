import React from "react";
import { Modal, DatePicker } from "antd";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import dayjs from "dayjs";
import axios from "axios";
import { useDispatch } from "react-redux";
import { fetchOverTime } from "../../../Redux/Slice/Attendance/ThunkAttendance/AttendanceThunk";


export const AddOverTimeList = ({ openReqModal, setOpenReqModal, editRecord}) => {
  const isEdit = !!editRecord;
  const dispatch = useDispatch();
  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none transition-all duration-300 text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 text-[1vw]";
  const errorClasses = "absolute bottom-[-1.2vw] text-red-500 text-[0.7vw]";

  // Validation schema
  const OvertimeFormSchema = Yup.object().shape({
    emp_id: Yup.string().required("Employee ID is required"),
    ot_date: Yup.date()
      .required("OT Date is required")
      .typeError("Invalid date"),
    ot_hours: Yup.number()
      .required("OT Hours is required")
      .min(0, "OT hours cannot be negative"),
    approved_by: Yup.string().required("Approved By is required"),
    remarks: Yup.string(),
    status: Yup.string().required("Status is required"),
  });

  return (
    <Modal
      title="Overtime Form"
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
            emp_id: editRecord?.emp_id || "",
            ot_date: editRecord?.ot_date || "",
            ot_hours: editRecord?.ot_hours || "",
            approved_by: editRecord?.approved_by || "",
            remarks: editRecord?.remarks || "",
            status: editRecord?.status || "",
          }}
        validationSchema={OvertimeFormSchema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          try {
            const submitValues = {
              ...values,
              ot_date: values.ot_date ? dayjs(values.ot_date).format("YYYY-MM-DD") : "",
            };
            delete submitValues.date_range;

            let response;
            if (isEdit) {
              response = await axios.put(
                `${import.meta.env.VITE_API_URL}/employee/update_ot_emp/${editRecord.ot_id}`,
                submitValues
              );
              alert("OverTime updated successfully!");
            } else {
              response = await axios.post(
                `${import.meta.env.VITE_API_URL}/employee/add_ot_emp`,
                submitValues
              );
              alert("OverTime added successfully!");
            }

            // refresh table
            dispatch(fetchOverTime());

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
        {({ isSubmitting, setFieldValue, values, errors, touched, resetForm }) => (
          <Form className="px-[2vw]">
            <div className="flex flex-wrap -mx-3">
              {/* Employee ID */}
              <div className="w-1/2 px-3 relative mb-6">
                <label className={labelClasses}>Employee ID:</label>
                <Field type="text" name="emp_id" className={inputClasses} />
                <ErrorMessage name="emp_id" component="div" className={errorClasses} />
              </div>

              {/* OT Hours */}
              <div className="w-1/2 px-3 relative mb-6">
                <label className={labelClasses}>OT Hours:</label>
                <Field type="number" name="ot_hours" className={inputClasses} />
                <ErrorMessage name="ot_hours" component="div" className={errorClasses} />
              </div>

              {/* OT Date */}
              <div className="w-1/2 px-3 relative mb-6">
                <label className={labelClasses}>OT Date:</label>
                <DatePicker
                  value={values.ot_date ? dayjs(values.ot_date) : null}
                  onChange={(date) => setFieldValue("ot_date", date)}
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
                {errors.ot_date && touched.ot_date && (
                  <div className={errorClasses}>{errors.ot_date}</div>
                )}
              </div>

              {/* Approved By */}
              <div className="w-1/2 px-3 relative mb-6">
                <label className={labelClasses}>Approved By:</label>
                <Field type="text" name="approved_by" className={inputClasses} />
                <ErrorMessage name="approved_by" component="div" className={errorClasses} />
              </div>

              {/* Status */}
              <div className="w-1/2 px-3 relative mb-6">
                <label className={labelClasses}>Status:</label>
                <Field as="select" name="status" className={inputClasses}>
                  <option value="">Select status</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </Field>
                <ErrorMessage name="status" component="div" className={errorClasses} />
              </div>

              {/* Remarks */}
              <div className="w-full px-3 relative mb-6">
                <label className={labelClasses}>Remarks:</label>
                <Field as="textarea" name="remarks" className={inputClasses} />
                <ErrorMessage name="remarks" component="div" className={errorClasses} />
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
  {isSubmitting ? (isEdit ? "Updating..." : "Submitting...") : (isEdit ? "Update" : "Submit")}
</button>

            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};
