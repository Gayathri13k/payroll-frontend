import React from "react";
import { Formik, Form, Field } from "formik";

export default function AddAddress({ cDetails }) {
  if (!cDetails || Object.keys(cDetails).length === 0) {
    return (
      <div className="text-gray-600 text-sm p-4">
        Loading address details...
      </div>
    );
  }

  const labelClasses = "block text-gray-700 font-medium mb-1 text-[1vw]";
  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md  text-[0.9vw] focus:outline-none cursor-not-allowed";
  const containerClasses = "w-full h-full p-[1vw] bg-white";

  return (
    <div className={containerClasses}>
      <Formik
        initialValues={{
          address: cDetails.address || "",
          region: cDetails.region || "",
          zip_code: cDetails.zip_code || "",
          country: cDetails.country || "",
          state: cDetails.state || "",
          city: cDetails.city || "",
        }}
        onSubmit={() => {}}
        enableReinitialize
      >
        {() => (
          <Form className="grid grid-cols-2 gap-x-[5vw] gap-y-[2vw]">
            {/* Left Column */}
            <div className="flex flex-col space-y-[2vw]">
              {/* Address */}
              <div className="relative">
                <label htmlFor="address" className={labelClasses}>
                  Address
                </label>
                <Field
                  type="text"
                  name="address"
                  id="address"
                  className={inputClasses}
                  disabled
                />
              </div>

              {/* Region */}
              <div className="relative">
                <label htmlFor="region" className={labelClasses}>
                  Region
                </label>
                <Field
                  type="text"
                  name="region"
                  id="region"
                  className={inputClasses}
                  disabled
                />
              </div>

              {/* Postal Code */}
              <div className="relative">
                <label htmlFor="zip_code" className={labelClasses}>
                  Postal Code
                </label>
                <Field
                  type="text"
                  name="zip_code"
                  id="zip_code"
                  className={inputClasses}
                  disabled
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col space-y-[2vw]">
              {/* Country */}
              <div className="relative">
                <label htmlFor="country" className={labelClasses}>
                  Country
                </label>
                <Field
                  type="text"
                  name="country"
                  id="country"
                  className={inputClasses}
                  disabled
                />
              </div>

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

              {/* City */}
              <div className="relative">
                <label htmlFor="city" className={labelClasses}>
                  City
                </label>
                <Field
                  type="text"
                  name="city"
                  id="city"
                  className={inputClasses}
                  disabled
                />
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
