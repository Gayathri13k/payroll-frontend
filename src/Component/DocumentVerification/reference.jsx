import React, { useState, useEffect } from "react";
import { Modal, Steps, Button, Upload, message, } from "antd";
import ImgCrop from "antd-img-crop";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";

const { Step } = Steps;

const BASE_URL = import.meta.env.VITE_API_URL;
const IMAGE_URL = import.meta.env.VITE_API_IMAGE_URL;  
const validationSchemas = [
  // Step 0: Company Details
  Yup.object({
    company_name: Yup.string().required("Company name is required"),
    owner_name: Yup.string().required("Owner name is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone is required"),
    client_emailid: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    type_of_constitution: Yup.string().required(
      "Type of constitution is required"
    ),
  }),

  // Step 1: Address Details
  Yup.object({
    address: Yup.string().required("Address is required"),
    region: Yup.string().required("Region is required"),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    country: Yup.string().required("Country is required"),
    zip_code: Yup.string()
      .matches(/^[0-9]{5,6}$/, "Enter valid Zip/Postal code")
      .required("Zip Code is required"),
  }),

  // Step 2: Personal Document Details
  Yup.object({
    persnl_doc_type: Yup.string().required("Document type is required"),
    persnl_doc_no: Yup.string().required("Document number is required"),
    persnl_name: Yup.string().required("Full name is required"),
    persnl_email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),
    persnl_phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone is required"),
    persnl_address: Yup.string().required("Address is required"),
    persnl_city: Yup.string().required("City is required"),
    persnl_state: Yup.string().required("State is required"),
    persnl_postalcode: Yup.string()
      .matches(/^[0-9]{5,6}$/, "Enter valid Postal code")
      .required("Postal Code is required"),
    persnl_country: Yup.string().required("Country is required"),
    persnl_dob: Yup.date()
      .max(new Date(), "DOB cannot be in the future")
      .required("Date of birth is required"),
    persnl_gender: Yup.string().required("Gender is required"),
    persnl_nationality: Yup.string().required("Nationality is required"),
  }),

  // Step 3: GST Details
  Yup.object({
    gstin: Yup.string()
      .matches(/^[0-9A-Z]{15}$/, "GSTIN must be 15 characters")
      .required("GSTIN is required"),
    has_gstin: Yup.string().required("Please specify Has GST"),
    aggregate_turnover_exceeded: Yup.string().required(
      "Please specify Aggregate Turnover"
    ),
  }),
];


export default function ClientVerification({ open, onClose, clientId }) {
  const [step, setStep] = useState(0);
  const [clientData, setClientData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState([]);

 const inputClasses = "ant-input w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none transition-all duration-300 text-[0.8vw]";
  // Fetch prefilled data
  // useEffect(() => {
  //   if (open) {
  //     axios
  //       .get(`${BASE_URL}/client/get_client_by_id/${clientId}`)
  //       .then((res) => setClientData(res.data))
        
  //       .catch(() => message.error("Failed to load client data"));
  //   }
  // }, [open]);
  useEffect(() => {
  if (open) {
    axios
      .get(`${BASE_URL}/client/get_client_by_id/${clientId}`)
      .then((res) => {
        setClientData(res.data);

        // Populate fileList with current logo
if (res.data.company_logo) {
  setFileList([
    {
      uid: "-1",
      name: "logo.png",
      status: "done",
      url: IMAGE_URL + res.data.company_logo, // prepend IMAGE_URL
    },
  ]);
} else {
  setFileList([]);
}

      })
      .catch(() => message.error("Failed to load client data"));
  }
}, [open]);


  const next = () => setStep(step + 1);
  const prev = () => setStep(step - 1);

  // API Submit per section

  const handleSubmit = async (values, section) => {
  try {
    setLoading(true);

    // Determine API URL based on step
    let url = "";
    if (section === 0) url = `${BASE_URL}/client/update_client/${clientId}`;
    if (section === 1) url = `${BASE_URL}/client/update_client_address/${clientId}`;
    if (section === 2) url = `${BASE_URL}/client/update_client_doc/${clientId}`;
    if (section === 3) url = `${BASE_URL}/client/update_client_gst/${clientId}`;


let dataToSend = values; // default JSON
let headers = { "Content-Type": "application/json" };

if (section === 0) {
  // Only Step 0 uses FormData for company logo
  const formData = new FormData();
  Object.keys(values).forEach((key) => {
    formData.append(key, values[key]);
  });
  if (fileList[0]?.originFileObj) {
    formData.append("company_logo", fileList[0].originFileObj);
  }
  dataToSend = formData;
  headers = { "Content-Type": "multipart/form-data" };
}

await axios.put(url, dataToSend, { headers });

    message.success("Section saved successfully");

    // Move to next step or close modal
    if (section < 3) {
      next();
    } else {
      message.success("Client update completed!");
      onClose();
      setStep(0);          // optional: reset step
      setFileList([]);     // optional: reset logo upload
    }
  } catch (err) {
    console.error(err);
    message.error("Update failed");
  } finally {
    setLoading(false);
  }
};


  if (!clientData) return null;

  return (


<Modal
  title="Update Client"
  open={open}
  onCancel={onClose}
  footer={null}
  width={"60vw"}
  styles={{
    body: { padding: 0 },
  }}
>
  {!clientData ? (
    <div className="text-center p-8">Loading client data...</div>
  ) : (
    <Formik
      enableReinitialize
       validationSchema={validationSchemas[step]} 
      initialValues={{
        // Step 1
       company_logo: clientData?.company_logo ? IMAGE_URL + clientData.company_logo : "",
        company_name: clientData.company_name || "",
        owner_name: clientData.owner_name || "",
        phone: clientData.phone || "",
        client_emailid: clientData.client_emailid || "",
        type_of_constitution: clientData.type_of_constitution || "",
        // Step 2
        address: clientData.address || "",
        city: clientData.city || "",
        state: clientData.state || "",
        country: clientData.country || "",
        zip_code: clientData.zip_code || "",
        region: clientData.region || "",
         // Step 3 (Personal Doc Details)
  persnl_doc_type: clientData.persnl_doc_type || "",
  persnl_doc_image: clientData.persnl_doc_image || null,
  persnl_doc_no: clientData.persnl_doc_no || "",
  persnl_address: clientData.persnl_address || "",
  persnl_city: clientData.persnl_city || "",
  persnl_state: clientData.persnl_state || "",
  persnl_postalcode: clientData.persnl_postalcode || "",
  persnl_country: clientData.persnl_country || "",
  persnl_phone: clientData.persnl_phone || "",
  persnl_email: clientData.persnl_email || "",
  persnl_name: clientData.persnl_name || "",
   persnl_dob: clientData?.persnl_dob
    ? clientData.persnl_dob.split("T")[0]
    : "",
  persnl_gender: clientData.persnl_gender || "",
  persnl_nationality: clientData.persnl_nationality || "",
        // Step 4
        gstin: clientData.gstin || "",
        has_gstin: clientData.has_gstin || "",
        aggregate_turnover_exceeded: clientData.aggregate_turnover_exceeded || "",
      }}
      onSubmit={(values) => handleSubmit(values, step)}
    >
      {({ handleSubmit }) => (
        <Form className="flex flex-col h-[69vh]">
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label className="block mb-1">Company Name</label>
                <Field name="company_name" className={inputClasses} />
                <ErrorMessage name="company_name" component="div" className="text-red-500 text-xs" />
              </div>
              <div>
                <label className="block mb-1">Owner Name</label>
                <Field name="owner_name" className={inputClasses} />
                <ErrorMessage name="owner_name" component="div" className="text-red-500 text-xs" />
              </div>
              <div>
                <label className="block mb-1">Phone</label>
                <Field name="phone" className={inputClasses} />
                <ErrorMessage name="phone" component="div" className="text-red-500 text-xs" />
              </div>
              <div>
                <label className="block mb-1">Email</label>
                <Field name="client_emailid" className={inputClasses} />
                <ErrorMessage name="client_emailid" component="div" className="text-red-500 text-xs" />
              </div>
              <div>
                <label className="block mb-1">Type of Constitution</label>
                <Field name="type_of_constitution" className={inputClasses} />
                <ErrorMessage name="type_of_constitution" component="div" className="text-red-500 text-xs" />
              </div>
              <div>
<ImgCrop rotate showGrid>
  <Upload
    name="company_logo"
    listType="picture-card"
    fileList={fileList}
    onChange={({ fileList: newFileList }) => setFileList(newFileList)}
    onPreview={async (file) => {
      let src = file.url || file.preview;
      if (!src) {
        src = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.readAsDataURL(file.originFileObj);
          reader.onload = () => resolve(reader.result);
        });
      }
      const image = new Image();
      image.src = src;
      const w = window.open(src);
      w.document.write(image.outerHTML);
    }}
   beforeUpload={() => false}
  >
    {fileList.length < 1 && "+ Upload"}
  </Upload>
</ImgCrop>

              </div>
              {/* <Upload beforeUpload={() => false}>
                <Button>Upload Company Logo</Button>
              </Upload> */}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block mb-1">Address</label>
                  <Field name="address" className={inputClasses} />
                  <ErrorMessage name="address" component="div" className="text-red-500 text-xs" />
                </div>
                <div className="flex-1">
                  <label className="block mb-1">Region</label>
                  <Field name="region" className={inputClasses} />
                  <ErrorMessage name="region" component="div" className="text-red-500 text-xs" />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block mb-1">City</label>
                  <Field name="city" className={inputClasses} />
                  <ErrorMessage name="city" component="div" className="text-red-500 text-xs" />
                </div>
                <div className="flex-1">
                  <label className="block mb-1">State</label>
                  <Field name="state" className={inputClasses} />
                  <ErrorMessage name="state" component="div" className="text-red-500 text-xs" />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block mb-1">Country</label>
                  <Field name="country" className={inputClasses} />
                  <ErrorMessage name="country" component="div" className="text-red-500 text-xs" />
                </div>
                <div className="flex-1">
                  <label className="block mb-1">Zip Code</label>
                  <Field name="zip_code" className={inputClasses} />
                  <ErrorMessage name="zip_code" component="div" className="text-red-500 text-xs" />
                </div>
              </div>
            </div>
          )}

{step === 2 && (
  <div className="space-y-4">
    <div>
      <label className="block mb-1">Document Type</label>
      <Field name="persnl_doc_type" className={inputClasses} />
      <ErrorMessage name="persnl_doc_type" component="div" className="text-red-500 text-xs" />
    </div>
    <div>
      <label className="block mb-1">Document No</label>
      <Field name="persnl_doc_no" className={inputClasses} />
      <ErrorMessage name="persnl_doc_no" component="div" className="text-red-500 text-xs" />
    </div>
    <div>
      <label className="block mb-1">Full Name</label>
      <Field name="persnl_name" className={inputClasses} />
      <ErrorMessage name="persnl_name" component="div" className="text-red-500 text-xs" />
    </div>
    <div>
      <label className="block mb-1">Email</label>
      <Field name="persnl_email" className={inputClasses} />
      <ErrorMessage name="persnl_email" component="div" className="text-red-500 text-xs" />
    </div>
    <div>
      <label className="block mb-1">Phone</label>
      <Field name="persnl_phone" className={inputClasses} />
      <ErrorMessage name="persnl_phone" component="div" className="text-red-500 text-xs" />
    </div>
    <div>
      <label className="block mb-1">Address</label>
      <Field name="persnl_address" className={inputClasses} />
      <ErrorMessage name="persnl_address" component="div" className="text-red-500 text-xs" />
    </div>
    <div className="flex gap-4">
      <div className="flex-1">
        <label className="block mb-1">City</label>
        <Field name="persnl_city" className={inputClasses} />
        <ErrorMessage name="persnl_city" component="div" className="text-red-500 text-xs" />
      </div>
      <div className="flex-1">
        <label className="block mb-1">State</label>
        <Field name="persnl_state" className={inputClasses} />
        <ErrorMessage name="persnl_state" component="div" className="text-red-500 text-xs" />
      </div>
    </div>
    <div className="flex gap-4">
      <div className="flex-1">
        <label className="block mb-1">Postal Code</label>
        <Field name="persnl_postalcode" className={inputClasses} />
        <ErrorMessage name="persnl_postalcode" component="div" className="text-red-500 text-xs" />
      </div>
      <div className="flex-1">
        <label className="block mb-1">Country</label>
        <Field name="persnl_country" className={inputClasses} />
        <ErrorMessage name="persnl_country" component="div" className="text-red-500 text-xs" />
      </div>
    </div>
    <div className="flex gap-4">
      <div className="flex-1">
        <label className="block mb-1">Date of Birth</label>
        <Field name="persnl_dob" type="date" className={inputClasses} />
        <ErrorMessage name="persnl_dob" component="div" className="text-red-500 text-xs" />
      </div>
      <div className="flex-1">
        <label className="block mb-1">Gender</label>
        <Field as="select" name="persnl_gender" className={inputClasses}>
          <option value="">Select</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </Field>
        <ErrorMessage name="persnl_gender" component="div" className="text-red-500 text-xs" />
      </div>
    </div>
    <div>
      <label className="block mb-1">Nationality</label>
      <Field name="persnl_nationality" className={inputClasses} />
      <ErrorMessage name="persnl_nationality" component="div" className="text-red-500 text-xs" />
    </div>

    <Upload beforeUpload={() => false}>
      <Button>Upload Document</Button>
    </Upload>
  </div>
)}


          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block mb-1">GSTIN</label>
                <Field name="gstin" className={inputClasses} />
                <ErrorMessage name="gstin" component="div" className="text-red-500 text-xs" />
              </div>
              <div>
                <label className="block mb-1">Has GST</label>
                <Field name="has_gstin" className={inputClasses} />
                <ErrorMessage name="has_gstin" component="div" className="text-red-500 text-xs" />
              </div>
              <div>
                <label className="block mb-1">Aggregate Turnover Exceeded</label>
                <Field
                  name="aggregate_turnover_exceeded"
                  className={inputClasses}
                />
                <ErrorMessage name="aggregate_turnover_exceeded" component="div" className="text-red-500 text-xs" />
              </div>
              <Upload beforeUpload={() => false}>
                <Button>Upload GST Document</Button>
              </Upload>
            </div>
          )}

          <div className="flex justify-between mt-6">
            {step > 0 && (
              <Button onClick={prev} disabled={loading}>
                Back
              </Button>
            )}
            <Button
              type="primary"
              loading={loading}
              onClick={() => handleSubmit()}
            >
              {step === 3 ? "Submit" : "Next"}
            </Button>
          </div>
          </div>
        </Form>
      )}
    </Formik>
  )}
</Modal>

  );
}
