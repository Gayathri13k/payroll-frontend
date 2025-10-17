import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Upload, Button, Spin } from "antd";

const BASE_URL = import.meta.env.VITE_API_URL;
const inputClasses = "w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500";

const validationSchema = Yup.object({
  persnl_doc_type: Yup.string().required("Document type is required"),
  persnl_doc_no: Yup.string().required("Document number is required"),
  persnl_name: Yup.string().required("Full name is required"),
  persnl_email: Yup.string().email("Invalid email").required("Email is required"),
  persnl_phone: Yup.string().matches(/^[0-9]{10}$/, "Phone must be 10 digits").required("Phone is required"),
  persnl_address: Yup.string().required("Address is required"),
  persnl_city: Yup.string().required("City is required"),
  persnl_state: Yup.string().required("State is required"),
  persnl_postalcode: Yup.string().matches(/^[0-9]{5,6}$/, "Enter valid Postal code").required("Postal Code is required"),
  persnl_country: Yup.string().required("Country is required"),
  persnl_dob: Yup.date().max(new Date(), "DOB cannot be in the future").required("Date of birth is required"),
  persnl_gender: Yup.string().required("Gender is required"),
  persnl_nationality: Yup.string().required("Nationality is required"),
});

const DocumentUpload = () => {
  const { id } = useParams();
  const [clientData, setClientData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${BASE_URL}/client/get_client_by_id/${id}`)
      .then((res) => {
        setClientData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Spin tip="Loading..." /></div>;

  const initialValues = {
    persnl_doc_type: clientData.persnl_doc_type || "",
    persnl_doc_no: clientData.persnl_doc_no || "",
    persnl_name: clientData.persnl_name || "",
    persnl_email: clientData.persnl_email || "",
    persnl_phone: clientData.persnl_phone || "",
    persnl_address: clientData.persnl_address || "",
    persnl_city: clientData.persnl_city || "",
    persnl_state: clientData.persnl_state || "",
    persnl_postalcode: clientData.persnl_postalcode || "",
    persnl_country: clientData.persnl_country || "",
    persnl_dob: clientData?.persnl_dob ? clientData.persnl_dob.split("T")[0] : "",
    persnl_gender: clientData.persnl_gender || "",
    persnl_nationality: clientData.persnl_nationality || "",
    persnl_doc_image: null,
  };

  const handleSubmit = (values) => {
    const formData = new FormData();
    Object.keys(values).forEach((key) => {
      formData.append(key, values[key]);
    });

    axios.put(`${BASE_URL}/client/update_client_doc/${id}`, formData)
      .then((res) => {
        console.log("Updated Successfully", res.data);
        // toast.success("Updated successfully");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-2xl p-6">
        <h2 className="text-2xl font-semibold mb-6 text-center">Document Upload</h2>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ setFieldValue }) => (
            <Form className="space-y-4">
              <div>
                <label className="block mb-1">Document Type</label>
                <Field name="persnl_doc_type" className={inputClasses} />
                <ErrorMessage name="persnl_doc_type" component="div" className="text-red-500 text-xs" />
              </div>

              <div>
                <label className="block mb-1">Document Number</label>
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
                <Field name="persnl_email" type="email" className={inputClasses} />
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

              <div>
                <label className="block mb-1">City</label>
                <Field name="persnl_city" className={inputClasses} />
                <ErrorMessage name="persnl_city" component="div" className="text-red-500 text-xs" />
              </div>

              <div>
                <label className="block mb-1">State</label>
                <Field name="persnl_state" className={inputClasses} />
                <ErrorMessage name="persnl_state" component="div" className="text-red-500 text-xs" />
              </div>

              <div>
                <label className="block mb-1">Postal Code</label>
                <Field name="persnl_postalcode" className={inputClasses} />
                <ErrorMessage name="persnl_postalcode" component="div" className="text-red-500 text-xs" />
              </div>

              <div>
                <label className="block mb-1">Country</label>
                <Field name="persnl_country" className={inputClasses} />
                <ErrorMessage name="persnl_country" component="div" className="text-red-500 text-xs" />
              </div>

              <div>
                <label className="block mb-1">Date of Birth</label>
                <Field name="persnl_dob" type="date" className={inputClasses} />
                <ErrorMessage name="persnl_dob" component="div" className="text-red-500 text-xs" />
              </div>

              <div>
                <label className="block mb-1">Gender</label>
                <Field as="select" name="persnl_gender" className={inputClasses}>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </Field>
                <ErrorMessage name="persnl_gender" component="div" className="text-red-500 text-xs" />
              </div>

              <div>
                <label className="block mb-1">Nationality</label>
                <Field name="persnl_nationality" className={inputClasses} />
                <ErrorMessage name="persnl_nationality" component="div" className="text-red-500 text-xs" />
              </div>

              <div>
                <label className="block mb-1">Upload Document</label>
                <Upload
                  beforeUpload={(file) => {
                    setFieldValue("persnl_doc_image", file);
                    return false;
                  }}
                  maxCount={1}
                >
                  <Button>Upload Document</Button>
                </Upload>
              </div>

              <div className="text-center mt-6">
                <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
                  Submit
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default DocumentUpload;
