import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const CurrencySetupSchema = Yup.object().shape({
  currencyCode: Yup.string()
    .length(3, "Must be 3 characters")
    .required("Currency code is required"),
  currencyName: Yup.string().required("Currency name is required"),
  symbol: Yup.string().required("Currency symbol is required"),
  exchangeRate: Yup.number().positive().required("Exchange rate is required"),
  isBaseCurrency: Yup.boolean().required(),
  country: Yup.string().nullable(),
  effectiveFrom: Yup.date().required("Effective from is required"),
  effectiveTo: Yup.date().nullable(),
  isActive: Yup.boolean().required(),
});

export const CurrencySetup = () => {
  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none transition-all duration-300 text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 text-[1vw]";
  const errorClasses = "absolute bottom-[-1.2vw] text-red-500 text-[0.7vw]"; // Reverting to a more fixed positioning
  return (
    <Formik
      initialValues={{
        currencyCode: "",
        currencyName: "",
        symbol: "",
        exchangeRate: "",
        isBaseCurrency: false,
        country: "",
        effectiveFrom: "",
        effectiveTo: "",
        isActive: false,
      }}
      validationSchema={CurrencySetupSchema}
      onSubmit={(values, { setSubmitting }) => {
        console.log("Currency Setup Submitted:", values);
        setSubmitting(false);
      }}
    >
      {({ isSubmitting }) => (
        <Form className="grid grid-cols-2 gap-[2vw] mb-[3vw] p-[1vw] bg-white rounded-[1vw]">
          {/* Currency Code Field */}
          <div>
            <div className="flex items-baseline">
              <label
                htmlFor="currencyCode"
                className={labelClasses}
              >
                Currency Code
              </label>
              <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">*</span>
            </div>
            <div className="relative">
              <Field
                id="currencyCode"
                type="text"
                name="currencyCode"
                placeholder="Enter Currency Code"
                className={inputClasses}
              />
              <ErrorMessage
                name="currencyCode"
                component="div"
                className={errorClasses}
              />
            </div>
          </div>

          {/* Currency Name Field */}
          <div>
            <div className="flex items-baseline">
              <label
                htmlFor="currencyName"
                className={labelClasses}
              >
                Currency Name
              </label>
              <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">*</span>
            </div>
            <div className="relative">
              <Field
                id="currencyName"
                type="text"
                name="currencyName"
                placeholder="Enter Currency Name"
                className={inputClasses}
              />
              <ErrorMessage
                name="currencyName"
                component="div"
                className={errorClasses}
              />
            </div>
          </div>

          {/* Symbol Field */}
          <div>
            <div className="flex items-baseline">
              <label
                htmlFor="symbol"
                className={labelClasses}
              >
                Symbol
              </label>
              <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">*</span>
            </div>
            <div className="relative">
              <Field
                id="symbol"
                type="text"
                name="symbol"
                placeholder="Enter Symbol"
                className={inputClasses}
              />
              <ErrorMessage
                name="symbol"
                component="div"
                className={errorClasses}
              />
            </div>
          </div>

          {/* Exchange Rate Field */}
          <div>
            <div className="flex items-baseline">
              <label
                htmlFor="exchangeRate"
                className={labelClasses}
              >
                Exchange Rate
              </label>
              <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">*</span>
            </div>
            <div className="relative">
              <Field
                id="exchangeRate"
                type="number"
                name="exchangeRate"
                placeholder="Enter Exchange Rate"
                className={inputClasses}
              />
              <ErrorMessage
                name="exchangeRate"
                component="div"
                className={errorClasses}
              />
            </div>
          </div>

          {/* Country Field */}
          <div>
            <div className="flex items-baseline">
              <label
                htmlFor="country"
                className={labelClasses}
              >
                Country
              </label>
              <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">*</span>
            </div>
            <div className="relative">
              <Field
                id="country"
                type="text"
                name="country"
                placeholder="Enter Country"
                className={inputClasses}
              />
              <ErrorMessage
                name="country"
                component="div"
                className={errorClasses}
              />
            </div>
          </div>

          {/* Effective From Date */}
          <div>
            <div className="flex items-baseline">
              <label
                htmlFor="effectiveFromCurrency"
                className={labelClasses}
              >
                Effective From
              </label>
              <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">*</span>
            </div>
            <div className="relative">
              <Field
                id="effectiveFromCurrency"
                type="date"
                name="effectiveFrom"
                className={inputClasses}
              />
              <ErrorMessage
                name="effectiveFrom"
                component="div"
                className={errorClasses}
              />
            </div>
          </div>

          {/* Effective To Date */}
          <div>
            <div className="flex items-baseline">
              <label
                htmlFor="effectiveToCurrency"
                className={labelClasses}
              >
                Effective To
              </label>
              <span className="text-[0.9vw] text-red-600 ml-[0.3vw]">*</span>
            </div>
            <div className="relative">
              <Field
                id="effectiveToCurrency"
                type="date"
                name="effectiveTo"
                className={inputClasses}
              />
              <ErrorMessage
                name="effectiveTo"
                component="div"
                className={errorClasses}
              />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col md:flex-row md:items-center gap-[1.5vw] md:col-span-2">
            {/* Is Base Currency Checkbox */}
            <div className="flex items-center">
              <Field
                id="isBaseCurrency"
                type="checkbox"
                name="isBaseCurrency"
                className="mr-[0.5vw] text-blue-600 form-checkbox h-[1vw] w-[1vw]"
              />
              <label
                htmlFor="isBaseCurrency"
                className="text-[0.9vw] font-semibold text-gray-700"
              >
                Base Currency
              </label>
            </div>

            {/* Active Checkbox */}
            <div className="flex items-center">
              <Field
                id="isActiveCurrency"
                type="checkbox"
                name="isActive"
                className="mr-[0.5vw] text-blue-600 form-checkbox h-[1vw] w-[1vw]"
              />
              <label
                htmlFor="isActiveCurrency"
                className="text-[0.9vw] font-semibold text-gray-700"
              >
                Active
              </label>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 flex justify-end mt-[1vw]">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#4C67ED] hover:bg-[#4c57ed] cursor-pointer text-white font-bold py-[0.5vw] px-[2vw] rounded-md shadow-lg transition-colors duration-300 disabled:bg-blue-400 text-[0.9vw]"
            >
              Submit
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};
