import React from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";

const initialValues = {
  effectiveDate: "",
  ptState: "",
  ptSalaryLimit: "",
  ptAmount: "",
  slabs: [{ min: "", max: "", rate: "" }],
};

const TaxSetupSchema = Yup.object().shape({
  effectiveDate: Yup.string().required("Effective Date is required"),
  ptState: Yup.string().required("PT State is required"),
  ptSalaryLimit: Yup.number()
    .typeError("Must be a number")
    .required("PT Salary Limit is required"),
  ptAmount: Yup.number()
    .typeError("Must be a number")
    .required("PT Amount is required"),
  slabs: Yup.array()
    .of(
      Yup.object().shape({
        min: Yup.number().typeError("Must be a number").required("Required"),
        max: Yup.number().typeError("Must be a number").required("Required"),
        rate: Yup.number().typeError("Must be a number").required("Required"),
      })
    )
    .min(1, "At least one slab is required"),
});

export default function TaxSetupForm() {
  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none transition-all duration-300 text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 text-[1vw]";
  const errorClasses = "absolute bottom-[-1.2vw] text-red-500 text-[0.7vw]"; // Reverting to a more fixed positioning

  return (
    <div className=" min-h-full max-h-full w-full bg-white rounded-[1vw] shadow-lg p-[2vw]">
      <Formik
        initialValues={initialValues}
        validationSchema={TaxSetupSchema}
        onSubmit={(values, { setSubmitting, resetForm }) => {
          console.log("Submitted Data:", values);
          setSubmitting(false);
          alert("Form Submitted Successfully!");
          resetForm();
        }}
      >
        {({ values, isSubmitting }) => (
          <Form className="grid grid-cols-2 gap-[2vw]">
            {/* LEFT SECTION */}
            <div className="space-y-[1.25vw]">
              {/* Effective Date */}
              <div className="relative">
                <label className={labelClasses}>
                  Effective Date
                </label>
                <Field
                  type="date"
                  name="effectiveDate"
                  className={inputClasses}
                />
                <ErrorMessage
                  name="effectiveDate"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* PT State */}
              <div className="relative">
                <label className={labelClasses}>
                  PT State
                </label>
                <Field
                  as="select"
                  name="ptState"
                  className={inputClasses}
                >
                  <option value="">Select State</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                </Field>
                <ErrorMessage
                  name="ptState"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* PT Salary Limit */}
              <div className="relative">
                <label className={labelClasses}>
                  PT Salary Limit
                </label>
                <Field
                  type="number"
                  name="ptSalaryLimit"
                  placeholder="Enter Salary Limit"
                  className={inputClasses}
                />
                <ErrorMessage
                  name="ptSalaryLimit"
                  component="div"
                  className={errorClasses}
                />
              </div>

              {/* PT Amount */}
              <div className="relative">
                <label className={labelClasses}>
                  PT Amount
                </label>
                <Field
                  type="number"
                  name="ptAmount"
                  placeholder="Enter PT Amount"
                  className={inputClasses}
                />
                <ErrorMessage
                  name="ptAmount"
                  component="div"
                  className={errorClasses}
                />
              </div>
            </div>

            {/* RIGHT SECTION */}
            <div className="relative">
              <label className="block mb-[0.5vw] text-[1.2vw] font-medium text-[#000]">
                Tax Slabs
              </label>
              <FieldArray name="slabs">
                {({ push, remove }) => (
                  <div>
                    <div className="overflow-y-scroll h-[17vw] space-y-[1vw]">
                      {values.slabs.map((_, index) => (
                        <div
                          key={index}
                          className="flex gap-[1vw] items-center bg-[#f3f4f6] p-[1vw] rounded-[0.5vw]"
                        >
                          <div className="relative">
                            <Field
                              type="number"
                              name={`slabs[${index}].min`}
                              placeholder="Min"
                              className="border border-gray-300 rounded-[0.5vw] px-[1vw] py-[0.5vw] w-[8vw] text-[1vw]"
                            />
                            <ErrorMessage
                              name={`slabs[${index}].min`}
                              component="div"
                              className={errorClasses}
                            />
                          </div>

                          <div className="relative">
                            <Field
                              type="number"
                              name={`slabs[${index}].max`}
                              placeholder="Max"
                              className="border border-gray-300 rounded-[0.5vw] px-[1vw] py-[0.5vw] w-[8vw] text-[1vw]"
                            />
                            <ErrorMessage
                              name={`slabs[${index}].max`}
                              component="div"
                              className={errorClasses}
                            />
                          </div>

                          <div className="relative">
                            <Field
                              type="number"
                              name={`slabs[${index}].rate`}
                              placeholder="Rate %"
                              className="border border-gray-300 rounded-[0.5vw] px-[1vw] py-[0.5vw] w-[8vw] text-[1vw]"
                            />
                            <ErrorMessage
                              name={`slabs[${index}].rate`}
                              component="div"
                              className={errorClasses}
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="bg-red-500 hover:bg-red-600 text-white px-[1vw] py-[0.5vw] rounded-[0.5vw] text-[0.9vw]"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Add Slab Button */}
                    <button
                      type="button"
                      onClick={() => push({ min: "", max: "", rate: "" })}
                      className="bg-[#2563eb] hover:bg-blue-700 text-white px-[1.5vw] py-[0.5vw] rounded-[0.5vw] text-[0.9vw] mt-[1vw]"
                    >
                      + Add Slab
                    </button>
                  </div>
                )}
              </FieldArray>
            </div>

            {/* Submit Button (Full Width) */}
            <div className="col-span-2 pt-[1vw]">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full text-white px-[2vw] py-[0.8vw] rounded-[0.5vw] text-[1.1vw] font-medium ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#4C67ED] hover:bg-[#3b50c2]"
                }`}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
