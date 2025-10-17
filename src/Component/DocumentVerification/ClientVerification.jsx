import React, { useState, useEffect } from "react";
import { Modal, Steps, Button, Upload, message, Card } from "antd";
import ImgCrop from "antd-img-crop";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import {
  EyeOutlined,
  UploadOutlined,
  FilePdfOutlined,
} from "@ant-design/icons";
import { toast } from "react-toastify";

const { Step } = Steps;

const BASE_URL = import.meta.env.VITE_API_URL;
const IMAGE_URL = import.meta.env.VITE_API_IMAGE_URL;

const supportedFormats = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "application/pdf",
];

const validationSchema = Yup.object({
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
});

export default function ClientVerification({ open, onClose, clientId }) {
  const [step, setStep] = useState(0);
  const [clientData, setClientData] = useState(null);
  const [loading, setLoading] = useState(false);

  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const [fileList, setFileList] = useState([]);

  // File type validation
  const beforeUpload = (file) => {
    if (!supportedFormats.includes(file.type)) {
      message.error("You can only upload JPG/JPEG/PNG/PDF files!");
      return Upload.LIST_IGNORE;
    }
    return false; // Prevent auto upload
  };

  // Custom preview handler
  const handlePreview = async (file) => {
    if (file.type === "application/pdf") {
      window.open(URL.createObjectURL(file.originFileObj || file), "_blank");
    } else {
      setPreviewImage(
        file.url ||
          (await new Promise((resolve) => {
            const reader = new FileReader();
            reader.readAsDataURL(file.originFileObj || file);
            reader.onload = () => resolve(reader.result);
          }))
      );
      setPreviewTitle(
        file.name || file.url.substring(file.url.lastIndexOf("/") + 1)
      );
      setPreviewVisible(true);
    }
  };

  // Modern input classes with subtle shadow, rounded, and spacing.
  const inputClasses =
    " w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 text-[0.9vw]";
  const errorClasses =
    "absolute top-[3.7vw] text-red-500 text-[0.7vw] mt-1 min-h-[1vw]";
  const totalFieldclasses = "relative";
  // Fetch prefilled data
  useEffect(() => {
    if (open) {
      axios
        .get(`${BASE_URL}/client/get_client_by_id/${clientId}`)
        .then((res) => {
          setClientData(res.data);
        })
        .catch(() => message.error("Failed to load client data"));
    }
  }, [open]);

  const next = () => setStep(step + 1);
  const prev = () => setStep(step - 1);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      const url = `${BASE_URL}/client/update_client_doc/${clientId}`;
      const formData = new FormData();
      Object.keys(values).forEach((key) => {
        formData.append(key, values[key]);
      });

      // Append uploaded document
      if (fileList.length > 0 && fileList[0].originFileObj) {
        formData.append("persnl_doc_image", fileList[0].originFileObj);
      }

      await axios.put(url, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(" Document details updated successfully");
      onClose();
      setStep(0);
    } catch (err) {
      console.error(err);
      message.error("Failed to update client document details");
    } finally {
      setLoading(false);
    }
  };

  if (!clientData) return null;

  const stepTitles = [
    "Company Details",
    "Address Details",
    "GST Details",
    "Client Document Details",
  ];

  return (
    <Modal
      title={
        <span className="text-2xl font-bold text-gray-900 tracking-tight">
          Client Verification
        </span>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      width={800}
      centered
      styles={{
        content: {
          background: "white",
          borderRadius: "0.75rem",
          border: "none",
          boxShadow: "0 4px 64px rgba(0,0,0,0.10)",
        },
        body: {
          padding: 0,
        },
      }}
      maskStyle={{
        backgroundColor: "rgba(30, 41, 59, 0.3)",
      }}
      bodyStyle={{
        background: "#fff",
        borderRadius: "1.5rem",
        padding: "0",
      }}
      closeIcon={<span style={{ fontSize: 22, color: "#334155" }}>×</span>}
    >
      <div className="pt-5 px-2">
        <Steps
          current={step}
          size="small"
          className="mb-6"
          items={stepTitles.map((title) => ({
            title: <span className="text-gray-800">{title}</span>,
          }))}
          style={{ marginBottom: 32 }}
        />
      </div>
      <Formik
        enableReinitialize
        validationSchema={validationSchema}
        initialValues={{
          persnl_doc_type: "",
          persnl_doc_no: "",
          persnl_name: "",
          persnl_email: "",
          persnl_phone: "",
          persnl_address: "",
          persnl_city: "",
          persnl_state: "",
          persnl_postalcode: "",
          persnl_country: "",
          persnl_dob: "",
          persnl_gender: "",
          persnl_nationality: "",
          persnl_doc_image: null,
        }}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({ handleSubmit }) => (
          <Form className="flex flex-col h-[55vh]">
            <div className="flex-1 overflow-y-auto px-3 py-4">
              {/* STEP 1 - Company Details */}
              {step === 0 && (
                <Card className="bg-white shadow-md rounded-xl ">
                  <div className="grid grid-cols-2 gap-2 items-center">
                    <div className="flex justify-center">
                      {clientData.company_logo && (
                        <img
                          src={IMAGE_URL + clientData.company_logo}
                          alt="Company Logo"
                          className="w-43 h-43 object-cover border border-gray-300 rounded-lg "
                        />
                      )}
                    </div>
                    <div className="space-y-3 text-gray-700 text-base">
                      <div>
                        <span className="font-semibold text-gray-900">
                          Company Name:
                        </span>{" "}
                        {clientData.company_name}
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900">
                          Owner Name:
                        </span>{" "}
                        {clientData.owner_name}
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900">
                          Phone:
                        </span>{" "}
                        {clientData.phone}
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900">
                          Email:
                        </span>{" "}
                        {clientData.client_emailid}
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900">
                          Type of Constitution:
                        </span>{" "}
                        {clientData.type_of_constitution}
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {/* STEP 2 - Address Details */}
              {step === 1 && (
                <Card className="bg-white shadow-md rounded-xl ">
                  <div className="space-y-2 text-base text-gray-700">
                    <div>
                      <span className="font-bold">Address:</span>{" "}
                      {clientData.address}
                    </div>
                    <div>
                      <span className="font-bold">Region:</span>{" "}
                      {clientData.region}
                    </div>
                    <div>
                      <span className="font-bold">City:</span> {clientData.city}
                    </div>
                    <div>
                      <span className="font-bold">State:</span>{" "}
                      {clientData.state}
                    </div>
                    <div>
                      <span className="font-bold">Country:</span>{" "}
                      {clientData.country}
                    </div>
                    <div>
                      <span className="font-bold">Zip Code:</span>{" "}
                      {clientData.zip_code}
                    </div>
                  </div>
                </Card>
              )}

              {/* STEP 3 - GST Details */}
              {step === 2 && (
                <Card b className="bg-white shadow-md rounded-xl mb-4">
                  <div className="space-y-2 text-base text-gray-700">
                    <div>
                      <span className="font-bold">GSTIN:</span>{" "}
                      {clientData.gstin}
                    </div>
                    <div>
                      <span className="font-bold">Has GST:</span>{" "}
                      {clientData.has_gstin ? "Yes" : "No"}
                    </div>
                    <div>
                      <span className="font-bold">
                        Aggregate Turnover Exceeded:
                      </span>{" "}
                      {clientData.aggregate_turnover_exceeded ? "Yes" : "No"}
                    </div>
                  </div>
                </Card>
              )}

              {/* STEP 4 - CLIENT DOCUMENT DETAILS */}
              {step === 3 && (
                <Card
                  bordered={false}
                  className="bg-white shadow-md rounded-xl "
                >
                  <div className="grid grid-cols-1 gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Document Type</label>
                        <Field
                          name="persnl_doc_type"
                          className={inputClasses}
                        />
                        <ErrorMessage
                          name="persnl_doc_type"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Document Number</label>
                        <Field name="persnl_doc_no" className={inputClasses} />
                        <ErrorMessage
                          name="persnl_doc_no"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Full Name</label>
                        <Field name="persnl_name" className={inputClasses} />
                        <ErrorMessage
                          name="persnl_name"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Date of Birth</label>
                        <Field
                          name="persnl_dob"
                          type="date"
                          className={inputClasses}
                        />
                        <ErrorMessage
                          name="persnl_dob"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Email</label>
                        <Field
                          name="persnl_email"
                          type="email"
                          className={inputClasses}
                        />
                        <ErrorMessage
                          name="persnl_email"
                          component="div"
                          className={errorClasses}
                        />
                      </div>

                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Phone</label>
                        <Field name="persnl_phone" className={inputClasses} />
                        <ErrorMessage
                          name="persnl_phone"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Gender</label>
                        <Field
                          as="select"
                          name="persnl_gender"
                          className={inputClasses}
                        >
                          <option value="">Select</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </Field>
                        <ErrorMessage
                          name="persnl_gender"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Nationality</label>
                        <Field
                          name="persnl_nationality"
                          className={inputClasses}
                        />
                        <ErrorMessage
                          name="persnl_nationality"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                    </div>
                    <div className={totalFieldclasses}>
                      <label className={labelClasses}>Address</label>
                      <Field name="persnl_address" className={inputClasses} />
                      <ErrorMessage
                        name="persnl_address"
                        component="div"
                        className={errorClasses}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>City</label>
                        <Field name="persnl_city" className={inputClasses} />
                        <ErrorMessage
                          name="persnl_city"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>State</label>
                        <Field name="persnl_state" className={inputClasses} />
                        <ErrorMessage
                          name="persnl_state"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Postal Code</label>
                        <Field
                          name="persnl_postalcode"
                          className={inputClasses}
                        />
                        <ErrorMessage
                          name="persnl_postalcode"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                      <div className={totalFieldclasses}>
                        <label className={labelClasses}>Country</label>
                        <Field name="persnl_country" className={inputClasses} />
                        <ErrorMessage
                          name="persnl_country"
                          component="div"
                          className={errorClasses}
                        />
                      </div>
                    </div>

                    <div className={totalFieldclasses}>
                      <label className="block font-semibold text-gray-700 mb-2">
                        Upload Document
                      </label>
                      <Upload
                        accept=".jpg,.jpeg,.png,.pdf"
                        fileList={fileList}
                        beforeUpload={beforeUpload}
                        onPreview={handlePreview}
                        onChange={({ fileList }) => setFileList(fileList)}
                        listType="picture"
                        maxCount={1}
                      >
                        <Button icon={<UploadOutlined />} type="default" block>
                          Upload Document
                        </Button>
                      </Upload>
                      <Modal
                        open={previewVisible}
                        title={previewTitle}
                        footer={null}
                        onCancel={() => setPreviewVisible(false)}
                      >
                        {previewImage ? (
                          <img
                            alt="Document Preview"
                            style={{ width: "100%" }}
                            src={previewImage}
                          />
                        ) : null}
                      </Modal>
                    </div>
                  </div>
                </Card>
              )}
            </div>

            <div className="flex justify-between items-center border-t border-gray-100 py-4 px-10 bg-white rounded-b-2xl">
              {step > 0 ? (
                <Button
                  onClick={prev}
                  size="large"
                  type="ghost"
                  disabled={loading}
                >
                  Back
                </Button>
              ) : (
                <span />
              )}
              {step < 3 ? (
                <Button type="primary" size="large" onClick={next}>
                  Next
                </Button>
              ) : (
                <Button
                  type="primary"
                  size="large"
                  loading={loading}
                  onClick={() => handleSubmit()}
                  style={{ background: "#2563eb", borderColor: "#2563eb" }}
                >
                  Submit
                </Button>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  );
}

// ---
// For utility CSS: use Tailwind or add similar classes via custom CSS.
// Colors: modern, mostly gray with primary blue for CTAs.
// Step indicator gets gray and blue shades for clarity and guidance.
// Card from AntD gives strong separation but keeps everything on a bright white background with shadow.
// All corners are rounded (borderRadius).
// Button use is clear — ghost for back actions, primary for forward.
// Remove excessive borders; white with high contrast text.
// Upload is simple, lives in the flow, matches input visual style.

// ---
