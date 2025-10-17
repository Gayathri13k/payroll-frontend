import React, { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useUserContext } from "../../../Context/UserContext";
import { Modal } from "antd";

const PfEsiForm = ({openModal,setOpenModal}) => {
  const initialValues = {
    pf_salary_lmt: "",
    pf_percentage: "",
    esi_salary_lmt: "",
    esi_percentage_employee: "",
    esi_percentage_employer: "",
    effective_date: "",
  };
  const { action } = useUserContext();

  const validationSchema = Yup.object().shape({
    pf_salary_lmt: Yup.number()
      .required("PF Salary Limit is required")
      .min(0, "Must be greater than or equal to 0"),
    pf_percentage: Yup.number()
      .required("PF Percentage is required")
      .min(0)
      .max(100, "Cannot exceed 100%"),
    esi_salary_lmt: Yup.number()
      .required("ESI Salary Limit is required")
      .min(0, "Must be greater than or equal to 0"),
    esi_percentage_employee: Yup.number()
      .required("Employee ESI % is required")
      .min(0)
      .max(100, "Cannot exceed 100%"),
    esi_percentage_employer: Yup.number()
      .required("Employer ESI % is required")
      .min(0)
      .max(100, "Cannot exceed 100%"),
    effective_date: Yup.date().required("Effective Date is required"),
  });

  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none transition-all duration-300 text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 text-[1vw]";
  const errorClasses = "absolute bottom-[-1.2vw] text-red-500 text-[0.7vw]";

  const FormField = ({ label, name, type = "text" }) => (
    <div className="flex flex-col">
      <label htmlFor={name} className={labelClasses}>
        {label}
      </label>
      <Field
        type={type}
        name={name}
        id={name}
        disabled={action === "view"}
        className={inputClasses}
      />
      <ErrorMessage name={name} component="div" className={errorClasses} />
    </div>
  );

  const handleSubmit = () => {
    try {
      console.log("Add ESI & PF");
    } catch (error) {
      console.error(error);
    }
  };
  return (
          <Modal
        title="PF / ESI Settings"
        open={openModal}
        onCancel={() => setOpenModal(false)}
        footer={null}
        centered
        width={"60vw"}
        destroyOnHidden
      >
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ isSubmitting, handleSubmit }) => (
        <Form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-6 rounded-md shadow-md"
        >
          {/* <h2 className="text-lg font-semibold text-gray-700 border-b pb-2">
            PF / ESI Settings
          </h2> */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="PF Salary Limit"
              name="pf_salary_lmt"
              type="number"
            />
            <FormField
              label="PF Percentage (%)"
              name="pf_percentage"
              type="number"
            />
            <FormField
              label="ESI Salary Limit"
              name="esi_salary_lmt"
              type="number"
            />
            <FormField
              label="ESI Percentage (Employee)"
              name="esi_percentage_employee"
              type="number"
            />
            <FormField
              label="ESI Percentage (Employer)"
              name="esi_percentage_employer"
              type="number"
            />
            <FormField
              label="Effective Date"
              name="effective_date"
              type="date"
            />
          </div>

          <div className="flex justify-end gap-4 mt-6">
            {action !== "view" && (
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-2 rounded-md font-semibold text-white transition-all ${
                  isSubmitting
                    ? "bg-indigo-400 cursor-not-allowed"
                    : "bg-[#4C67ED] hover:bg-[#2f4096]"
                }`}
              >
                {action === "edit" ? "Update" : "Submit"}
              </button>
            )}
          </div>
        </Form>
      )}
    </Formik>
    </Modal>
  );
};

export default PfEsiForm;
