import { Modal, DatePicker } from "antd";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import dayjs from "dayjs";
import axios from "axios";
import { useDispatch } from "react-redux";
import { fetchDoubleCharge } from "../../../Redux/Slice/Attendance/ThunkAttendance/AttendanceThunk";

export const AddDoubleChargeList = ({ openReqModal, setOpenReqModal, editRecord }) => {
  const isEdit = !!editRecord;
  const dispatch = useDispatch();
  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none transition-all duration-300 text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 text-[1vw]";
  const errorClasses = "absolute bottom-[-1.2vw] text-red-500 text-[0.7vw]";

  const DPFormSchema = Yup.object().shape({
    emp_id: Yup.string().required("Employee ID is required"),
    dp_date: Yup.date()
      .required("DP Date is required")
      .typeError("Invalid date"),
    dp_hours: Yup.number()
      .required("DP Hours is required")
      .min(0, "Hours cannot be negative"),
    approved_by: Yup.string().required("Approved By is required"),
    remarks: Yup.string(),
    status: Yup.string().required("Status is required"),
  });

  return (
    <Modal
      title="Double Charge Form"
      open={openReqModal}
      onCancel={() => setOpenReqModal(false)}
      footer={null}
      centered
      width={700}
      destroyOnHidden
    >
      <Formik
        initialValues={{
          emp_id: editRecord?.emp_id || "",
          dp_date: editRecord?.dp_date || "",
          dp_hours: editRecord?.dp_hours || "",
          approved_by: editRecord?.approved_by || "",
          remarks: editRecord?.remarks || "",
          status: editRecord?.status || "",
        }}
        validationSchema={DPFormSchema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          try {
          const submitValues = {
            ...values,
            dp_date: values.dp_date
              ? dayjs(values.dp_date).format("YYYY-MM-DD")
              : "",
          };
            delete submitValues.date_range;

            let response;
            if (isEdit) {
              response = await axios.put(
                 `${import.meta.env.VITE_API_URL}/employee/update_dbl_charge/${editRecord.dp_id}`,
                submitValues
              );
              alert("Doublecharge updated successfully!");
            } else {
              response = await axios.post(
              `${import.meta.env.VITE_API_URL}/employee/add_dbl_charge`,
              submitValues,
              );
              alert("Doublecharge added successfully!");
            }

            // refresh table
            dispatch(fetchDoubleCharge());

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
                <ErrorMessage
                  name="emp_id"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* DP Hours */}
              <div className="w-1/2 px-3 relative mb-6">
                <label className={labelClasses}>DP Hours:</label>
                <Field type="number" name="dp_hours" className={inputClasses} />
                <ErrorMessage
                  name="dp_hours"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* DP Date */}
              <div className="w-1/2 px-3 relative mb-6">
                <label className={labelClasses}>DP Date:</label>
                  <DatePicker
                    value={values.dp_date ? dayjs(values.dp_date) : null}
                    onChange={(date) => setFieldValue("dp_date", date)}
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

                {errors.dp_date && touched.dp_date && (
                  <div className={errorClasses}>{errors.dp_date}</div>
                )}
              </div>

              {/* Approved By */}
              <div className="w-1/2 px-3 relative mb-6">
                <label className={labelClasses}>Approved By:</label>
                <Field type="text" name="approved_by" className={inputClasses} />
                <ErrorMessage
                  name="approved_by"
                  component="div"
                  className={errorClasses}
                />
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
                <ErrorMessage
                  name="status"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Remarks */}
              <div className="w-full px-3 relative mb-6">
                <label className={labelClasses}>Remarks:</label>
                <Field as="textarea" name="remarks" className={inputClasses} />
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
  {isSubmitting ? (isEdit ? "Updating..." : "Submitting...") : (isEdit ? "Update" : "Submit")}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};
