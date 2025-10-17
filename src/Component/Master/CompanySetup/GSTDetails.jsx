import React from "react";
import { Formik, Form, Field } from "formik";

export default function AddGstDetails({ cDetails }) {
  if (!cDetails || Object.keys(cDetails).length === 0) {
    return (
      <div className="text-gray-600 text-sm p-4">
        Loading GST details...
      </div>
    );
  }

  const labelClasses = "block text-gray-700 font-medium mb-1 text-[1vw]";
  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md  text-[0.9vw] focus:outline-none cursor-not-allowed";
  const containerClasses = "w-full h-full p-[1vw] bg-white relative";

  return (
    <div className={containerClasses}>
      <Formik
        initialValues={{
          gstin: cDetails.gstin || "",
          state_code_num: cDetails.state_code_num || "",
          state: cDetails.state || "",
          head_office: cDetails.head_office || "",
        }}
        onSubmit={() => {}}
        enableReinitialize
      >
        {() => (
          <Form className="grid grid-cols-2 gap-x-[5vw] gap-y-[2vw]">
            {/* Left Column */}
            <div className="flex flex-col space-y-[2vw]">
              {/* GSTIN */}
              <div className="relative">
                <label htmlFor="gstin" className={labelClasses}>
                  GSTIN
                </label>
                <Field
                  type="text"
                  name="gstin"
                  id="gstin"
                  className={inputClasses}
                  disabled
                />
              </div>

              {/* State Code */}
              <div className="relative">
                <label htmlFor="state_code_num" className={labelClasses}>
                  State Code
                </label>
                <Field
                  type="text"
                  name="state_code_num"
                  id="state_code_num"
                  className={inputClasses}
                  disabled
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col space-y-[2vw]">
              {/* State */}
              <div className="relative">
                <label htmlFor="state" className={labelClasses}>
                  State
                </label>
                <Field
                  type="text"
                  name="state"
                  id="state"
                  className={inputClasses}
                  disabled
                />
              </div>

              {/* Head Office */}
              <div className="relative">
                <label htmlFor="head_office" className={labelClasses}>
                  Head Office
                </label>
                <Field
                  type="text"
                  name="head_office"
                  id="head_office"
                  className={inputClasses}
                  disabled
                />
              </div>
            </div>

            {/* Info message at bottom-left */}
            {/* <div className="absolute bottom-[1vw] left-[1vw] text-[0.9vw] text-red-500">
              * To update your information or request changes, please contact the administrator
            </div> */}
          </Form>
        )}
      </Formik>
    </div>
  );
}
