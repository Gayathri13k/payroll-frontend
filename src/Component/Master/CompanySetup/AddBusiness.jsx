import React from "react";
import { Formik, Form, Field } from "formik";

export default function AddBusiness({ cDetails }) {
  if (!cDetails || Object.keys(cDetails).length === 0) {
    return (
      <div className="text-gray-600 text-sm p-4">
        Loading business details...
      </div>
    );
  }

  const labelClasses = "block text-gray-700 font-medium mb-1 text-[1vw]";
  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md   text-[0.9vw] focus:outline-none cursor-not-allowed";
  const containerClasses =
    "w-full h-full p-[1vw] bg-white ";

  return (
    <div className={containerClasses}>
      <Formik
        initialValues={{
          owner_name: cDetails.owner_name || "",
          type_of_constitution: cDetails.type_of_constitution || "",
          business_background: cDetails.business_background || "",
          client_emailid: cDetails.client_emailid || "",
          phone: cDetails.phone || "",
          web_url: cDetails.web_url || "",
        }}
        onSubmit={() => {}}
        enableReinitialize
      >
        {() => (
          <Form className="grid grid-cols-2 gap-x-[5vw] gap-y-[2vw]">
            {/* Left Column */}
            <div className="flex flex-col space-y-[2vw]">
              {/* Owner Name */}
              <div className="relative">
                <label htmlFor="owner_name" className={labelClasses}>
                  Owner Name
                </label>
                <Field
                  type="text"
                  name="owner_name"
                  id="owner_name"
                  className={inputClasses}
                  disabled
                />
              </div>

              {/* Type of Constitution */}
              <div className="relative">
                <label htmlFor="type_of_constitution" className={labelClasses}>
                  Type of Constitution
                </label>
                <Field
                  type="text"
                  name="type_of_constitution"
                  id="type_of_constitution"
                  className={inputClasses}
                  disabled
                />
              </div>

              {/* Business Background */}
              <div className="relative">
                <label htmlFor="business_background" className={labelClasses}>
                  Business Background
                </label>
                <Field
                  type="text"
                  name="business_background"
                  id="business_background"
                  className={inputClasses}
                  disabled
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col space-y-[2vw]">
              {/* Email ID */}
              <div className="relative">
                <label htmlFor="client_emailid" className={labelClasses}>
                  Email ID
                </label>
                <Field
                  type="text"
                  name="client_emailid"
                  id="client_emailid"
                  className={inputClasses}
                  disabled
                />
              </div>

              {/* Phone Number */}
              <div className="relative">
                <label htmlFor="phone" className={labelClasses}>
                  Phone Number
                </label>
                <Field
                  type="text"
                  name="phone"
                  id="phone"
                  className={inputClasses}
                  disabled
                />
              </div>

              {/* Web URL */}
              <div className="relative">
                <label htmlFor="web_url" className={labelClasses}>
                  Web URL
                </label>
                <Field
                  type="text"
                  name="web_url"
                  id="web_url"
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
