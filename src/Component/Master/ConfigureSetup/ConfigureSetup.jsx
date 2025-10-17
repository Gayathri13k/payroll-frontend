import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
import { Spin } from "antd";
import { TimePicker } from "antd";
import dayjs from "dayjs";

const BASE_URL = import.meta.env.VITE_API_URL;

// Validation schema
const validationSchema = Yup.object().shape({
  effective_from: Yup.date().required("Effective From date is required"),

  casual_leave_pm: Yup.number()
    .typeError("Must be a number")
    .required("Required"),
  sick_leave_pm: Yup.number()
    .typeError("Must be a number")
    .required("Required"),
  late_minutes_pm: Yup.number()
    .typeError("Must be a number")
    .required("Required"),
  half_day_leave_pm: Yup.number()
    .typeError("Must be a number")
    .required("Required"),
  paid_permissions_pm: Yup.number()
    .typeError("Must be a number")
    .required("Required"),

  overtime_percent_per_hour: Yup.number()
    .typeError("Must be a number")
    .max(999.99, "Max 5 digits total, 2 decimals")
    .test(
      "decimals",
      "Max 2 decimals allowed",
      (val) => val === undefined || /^\d{1,3}(\.\d{1,2})?$/.test(val)
    )
    .required("Required"),

  double_charge_percent_per_hour: Yup.number()
    .typeError("Must be a number")
    .max(999.99, "Max 5 digits total, 2 decimals")
    .test(
      "decimals",
      "Max 2 decimals allowed",
      (val) => val === undefined || /^\d{1,3}(\.\d{1,2})?$/.test(val)
    )
    .required("Required"),

  hra_percent: Yup.number()
    .typeError("Must be a number")
    .max(999.99, "Max 5 digits total, 2 decimals")
    .test(
      "decimals",
      "Max 2 decimals allowed",
      (val) => val === undefined || /^\d{1,3}(\.\d{1,2})?$/.test(val)
    )
    .required("Required"),

  basic_pay_percent: Yup.number()
    .typeError("Must be a number")
    .max(999.99, "Max 5 digits total, 2 decimals")
    .test(
      "decimals",
      "Max 2 decimals allowed",
      (val) => val === undefined || /^\d{1,3}(\.\d{1,2})?$/.test(val)
    )
    .required("Required"),

  da_percent: Yup.number()
    .typeError("Must be a number")
    .max(999.99, "Max 5 digits total, 2 decimals")
    .test(
      "decimals",
      "Max 2 decimals allowed",
      (val) => val === undefined || /^\d{1,3}(\.\d{1,2})?$/.test(val)
    )
    .required("Required"),

  other_allowances_percent: Yup.number()
    .typeError("Must be a number")
    .max(999.99, "Max 5 digits total, 2 decimals")
    .test(
      "decimals",
      "Max 2 decimals allowed",
      (val) => val === undefined || /^\d{1,3}(\.\d{1,2})?$/.test(val)
    )
    .required("Required"),
  working_hour_perday: Yup.number()
    .typeError("Must be a number")
    .max(999.99, "Max 5 digits total, 2 decimals")
    .test(
      "decimals",
      "Max 2 decimals allowed",
      (val) => val === undefined || /^\d{1,3}(\.\d{1,2})?$/.test(val)
    )
    .required("Required"),
  salary_calc_start_date: Yup.number()
    .typeError("Must be a number")
    .required("Required"),
  salary_calc_end_date: Yup.number()
    .typeError("Must be a number")
    .required("Required"),
});

export default function ConfigureSetup() {
  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none transition-all duration-300 text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 mt-3 text-[1vw]";
  const errorClasses = "absolute bottom-[-1.2vw] text-red-500 text-[0.7vw]";

  const [initialData, setInitialData] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(true);

  //  Fetch data (GET API)
  const fetchSalaryPolicy = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/compen-policy/get_policies`);
      if (res.data && res.data.length > 0) {
        const data = res.data[0];
        data.effective_from = data.effective_from
          ? data.effective_from.split("T")[0]
          : "";
        setInitialData(data);
      } else {
        setInitialData({
          effective_from: new Date().toISOString().split("T")[0],
          casual_leave_pm: 0,
          sick_leave_pm: 0,
          late_minutes_pm: 0,
          half_day_leave_pm: 0,
          paid_permissions_pm: 0,
          overtime_percent_per_hour: 0,
          double_charge_percent_per_hour: 0,
          hra_percent: 0,
          basic_pay_percent: 0,
          da_percent: 0,
          other_allowances_percent: 0,
          working_hour_perday: 0,
          salary_calc_start_date: 0,
          salary_calc_end_date: 0,
          emp_checkin_time: 0,
          emp_checkout_time: 0,
        });

        setIsEditMode(true); // New entry mode
      }
    } catch (err) {
      console.error("Error fetching salary policy:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalaryPolicy();
  }, []);

  //  Submit handler for POST or PUT
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      if (!initialData?.id) {
        // POST
        await axios.post(`${BASE_URL}/compen-policy/add_policy`, values);
        toast.success("Salary policy created successfully!");
      } else {
        // PUT
        await axios.put(
          `${BASE_URL}/compen-policy/update_policy/${initialData.id}`,
          values
        );
        toast.success("Salary policy updated successfully!");
      }
      setIsEditMode(false);
      fetchSalaryPolicy();
    } catch (err) {
      console.error("Error saving salary policy:", err);
    } finally {
      setSubmitting(false);
    }
  };

  // if (loading) return <Spin tip="Loading Salary Policy..." />;
  if (loading)
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Spin tip="Loading Salary Policy..." />
      </div>
    );

  return (
    <div className="w-full p-2 ">
      {/* <h2 className="text-2xl font-semibold mb-6 text-gray-700">
        Salary Policy Configuration
      </h2> */}

      <Formik
        enableReinitialize
        initialValues={initialData}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="bg-white shadow-md rounded-[0.6vw] border border-gray-200 p-[1.5vw] w-full">
            <div className="flex justify-end mb-[1vw]">
              {/* Enable / Disable Edit */}
              <button
                type="button"
                onClick={() => setIsEditMode(!isEditMode)}
                className={`text-[0.9vw]  rounded-[0.4vw] mr-[1vw] w-[8vw] h-[2.5vw] font-medium transition-all duration-300
                  ${
                    isEditMode
                      ? "bg-blue-500 text-white hover:bg-blue-400 cursor-pointer"
                      : "bg-blue-500 text-white hover:bg-blue-400 cursor-pointer"
                  }`}
              >
                {isEditMode ? "Disable Edit" : "Enable Edit"}
              </button>

              {/* Update Button */}
              <button
                type="submit"
                disabled={!isEditMode}
                className={`text-[0.9vw] w-[5vw] h-[2.5vw]   rounded-[0.4vw] font-medium transition-all duration-300 
                  ${
                    !isEditMode
                      ? "bg-gray-200 text-gray-500 border border-gray-300 cursor-not-allowed"
                      : "bg-blue-500 text-white hover:bg-blue-400"
                  }`}
              >
                {initialData?.id ? "Update" : "Save"}
              </button>
            </div>

            <div className="grid grid-cols-5 gap-x-[2vw] mb-5 gap-y-[1.2vw]">
              {/* Effective From */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>Effective From</label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="date"
                  name="effective_from"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all 
                    ${
                      isEditMode
                        ? "bg-white border-gray-400"
                        : "bg-gray-100 border-gray-300 cursor-not-allowed"
                    }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="effective_from"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Casual Leave (PM) */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>
                    Casual Leave (per month)
                  </label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  name="casual_leave_pm"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all 
                    ${
                      isEditMode
                        ? "bg-white border-gray-400"
                        : "bg-gray-100 border-gray-300 cursor-not-allowed"
                    }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="casual_leave_pm"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Sick Leave (PM) */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>Sick Leave (per month)</label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  name="sick_leave_pm"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="sick_leave_pm"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Late Minutes (PM) */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>
                    Late Minutes (per month)
                  </label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  name="late_minutes_pm"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="late_minutes_pm"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Half Day Leave (PM) */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>
                    Half Day Leave (per month)
                  </label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  name="half_day_leave_pm"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="half_day_leave_pm"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Paid Permissions (PM) */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>
                    Paid Permissions (per month)
                  </label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  name="paid_permissions_pm"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="paid_permissions_pm"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Overtime % / Hour */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>Overtime % (per hour)</label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  step="0.01"
                  name="overtime_percent_per_hour"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="overtime_percent_per_hour"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Double Charge % / Hour */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>
                    Double Charge % (per hour)
                  </label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  step="0.01"
                  name="double_charge_percent_per_hour"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="double_charge_percent_per_hour"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* HRA % */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>HRA %</label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  step="0.01"
                  name="hra_percent"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="hra_percent"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Basic Pay % */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>Basic Pay %</label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  step="0.01"
                  name="basic_pay_percent"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="basic_pay_percent"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* DA % */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>DA %</label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  step="0.01"
                  name="da_percent"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="da_percent"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* Other Allowances % */}
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>Other Allowances %</label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  step="0.01"
                  name="other_allowances_percent"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="other_allowances_percent"
                  component="div"
                  className={errorClasses}
                />
              </div>
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>
                    Working hours (per day)
                  </label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  type="number"
                  step="0.01"
                  name="working_hour_perday"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="working_hour_perday"
                  component="div"
                  className={errorClasses}
                />
              </div>
              {/* <div className="relative">
               <div className="flex items-baseline">
                <label className={labelClasses}>
                   Working days (per month)
                </label>
                   <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">*</span>
                </div>
             
                <Field
                  type="number"
                  step="0.01"
                  name="other_allowances_percent"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="other_allowances_percent"
                  component="div"
                  className={errorClasses}
                />
              </div>
              <div className="relative">
               <div className="flex items-baseline">
                <label className={labelClasses}>
                  Incentive %
                </label>
                <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">*</span>
                </div>
                
                <Field
                  type="number"
                  step="0.01"
                  name="other_allowances_percent"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                />
                <ErrorMessage
                  name="other_allowances_percent"
                  component="div"
                  className={errorClasses}
                />
              </div> */}

              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>
                    Salary Calculation Start date
                  </label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  as="select"
                  name="salary_calc_start_date"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                >
                  <option value="">Select Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </Field>

                <ErrorMessage
                  name="salary_calc_start_date"
                  component="div"
                  className={errorClasses}
                />
              </div>

              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>
                    Salary Calculation End date
                  </label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>
                <Field
                  as="select"
                  name="salary_calc_end_date"
                  className={`w-full h-[2.4vw] px-[0.8vw] border rounded-[0.4vw] text-[0.85vw] focus:outline-none focus:border-[#4C67ED] transition-all ${
                    isEditMode
                      ? "bg-white border-gray-400"
                      : "bg-gray-100 border-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isEditMode}
                >
                  <option value="">Select Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </Field>

                <ErrorMessage
                  name="salary_calc_end_date"
                  component="div"
                  className={errorClasses}
                />
              </div>
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>Employee Check-in Time</label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>

                <Field name="emp_checkin_time">
                  {({ field, form }) => {
                    const value =
                      field.value !== undefined && field.value !== null
                        ? dayjs().hour(Number(field.value)).minute(0)
                        : null;

                    const handleChange = (time) => {
                      if (!time) {
                        form.setFieldValue(field.name, "");
                        return;
                      }
                      const hour24 = time.hour(); // 0–23
                      form.setFieldValue(field.name, hour24);
                    };

                    return (
                      <TimePicker
                        use12Hours
                        format="h A"
                        value={value}
                        onChange={handleChange}
                        minuteStep={60}
                        disabledMinutes={() => []}
                        disabled={!isEditMode}
                        className={`w-full h-[2.4vw] text-[0.85vw] ${
                          isEditMode
                            ? "bg-white border-gray-400"
                            : "bg-gray-100 border-gray-300 cursor-not-allowed"
                        }`}
                        popupClassName="text-[0.9vw]"
                      />
                    );
                  }}
                </Field>

                <ErrorMessage
                  name="emp_checkin_time"
                  component="div"
                  className={errorClasses}
                />
              </div>
              <div className="relative">
                <div className="flex items-baseline">
                  <label className={labelClasses}>Employee Check-out Time</label>
                  <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">
                    *
                  </span>
                </div>

                <Field name="emp_checkout_time">
                  {({ field, form }) => {
                    const value =
                      field.value !== undefined && field.value !== null
                        ? dayjs().hour(Number(field.value)).minute(0)
                        : null;

                    const handleChange = (time) => {
                      if (!time) {
                        form.setFieldValue(field.name, "");
                        return;
                      }
                      const hour24 = time.hour(); // 0–23
                      form.setFieldValue(field.name, hour24);
                    };

                    return (
                      <TimePicker
                        use12Hours
                        format="h A"
                        value={value}
                        onChange={handleChange}
                        minuteStep={60}
                        disabledMinutes={() => []}
                        disabled={!isEditMode}
                        className={`w-full h-[2.4vw] text-[0.85vw] ${
                          isEditMode
                            ? "bg-white border-gray-400"
                            : "bg-gray-100 border-gray-300 cursor-not-allowed"
                        }`}
                        popupClassName="text-[0.9vw]"
                      />
                    );
                  }}
                </Field>

                <ErrorMessage
                  name="emp_checkout_time"
                  component="div"
                  className={errorClasses}
                />
              </div>
            </div>

            {/* Buttons */}
            {/* <div className="flex justify-end mt-[2vw]">
              {!isEditMode ? (
                <Button
                  type="primary"
                  className="text-[0.9vw] px-[2vw] py-[0.4vw] rounded-[0.4vw]"
                  onClick={() => setIsEditMode(true)}
                >
                  Edit
                </Button>
              ) : (
                <Button
                  type="primary"
                  htmlType="submit"
                  className="text-[0.9vw] px-[2vw] py-[0.4vw] rounded-[0.4vw]"
                  loading={isSubmitting}
                >
                  {initialData?.id ? "Update" : "Save"}
                </Button>
              )}
            </div> */}
          </Form>
        )}
      </Formik>
    </div>
  );
}
