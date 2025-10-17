import { Upload } from "antd";
import { Modal } from "antd";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useState, useEffect } from "react";
import Select from "react-select";
import { State, City } from "country-state-city";
import { fetchEmployee } from "../../../Redux/Slice/UserManagement/EmployeeThunk";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import ImgCrop from "antd-img-crop";
// import Modal from "../../Common/Modal/Modal";
// import "../../Common/Modal/Modal.css";
import { handleInputKeyDown } from "../../Common/Handlekeyfunctions/Handlekeyfunction";

const stepValidations = [
  // Step 1 - Personal
  Yup.object({
    emp_profile_img: Yup.mixed()
      .required("Profile image is required")
      .test("fileType", "Only JPG or PNG files are allowed", (value) => {
        if (!value) return false;
        const allowedTypes = ["image/jpeg", "image/png"];
        if (typeof value === "string") return true; // allow existing image path during edit
        return allowedTypes.includes(value.type);
      })
      .test("fileSize", "File size must be less than 5MB", (value) => {
        if (!value || typeof value === "string") return true; // skip size check for existing file
        return value.size <= 5 * 1024 * 1024;
      }),
    first_name: Yup.string()
      .trim()
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name must be at most 50 characters")
      .required("First name is required"),
    last_name: Yup.string()
      .trim()
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name must be at most 50 characters")
      .required("Last name is required"),
    gender: Yup.string()
      .oneOf(["Male", "Female", "Other"], "Invalid gender")
      .required("Gender is required"),
    date_of_birth: Yup.date()
      .max(new Date(), "Date of birth cannot be in the future")
      .required("Date of birth is required"),
    email: Yup.string()
      .required("Email is required")
      .email("Invalid email address")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Invalid email format"
      ),
    phone_number: Yup.string()
      .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number")
      .required("Phone number is required"),

    maritial_status: Yup.string()
      .oneOf(
        ["Single", "Married", "Divorced", "Widowed"],
        "Invalid Marital Status"
      )
      .required("Marital status is required"),

    emg_contact_name: Yup.string()
      .trim()
      .min(2, "Emergency contact name must be at least 2 characters")
      .required("Emergency contact name is required"),

    emg_contact_no: Yup.string()
      .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit contact number")
      .required("Emergency contact number is required"),
    // relation_type: Yup.string()
    //   .trim()
    //   .min(2, "Emergency contact relation must be at least 2 characters")
    //   .required("Emergency contact relation is required"),

    blood_grp: Yup.string()
      .oneOf(
        ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
        "Invalid blood group"
      )
      .required("Blood group is required"),

    nationality: Yup.string()
      .trim()
      .min(2, "Nationality must be at least 2 characters")
      .required("Nationality is required"),
  }),

  // Step 2 - Address
  Yup.object({
    address: Yup.string()
      .trim()
      .min(5, "Address must be at least 5 characters")
      .required("Address is required"),
    city: Yup.string()
      .trim()
      .matches(/^[a-zA-Z\s]+$/, "City can only contain letters")
      .required("City is required"),
    state: Yup.string()
      .trim()
      .matches(/^[a-zA-Z\s]+$/, "State can only contain letters")
      .required("State is required"),
    pincode: Yup.string()
      .matches(/^\d{6}$/, "Pincode must be a 6-digit number")
      .required("Pincode is required"),
  }),

  // Step 3 - Professional
  Yup.object({
    department: Yup.string()
      .trim()
      .min(2, "Department must be at least 2 characters")
      .required("Department is required"),

    designation: Yup.string()
      .trim()
      .min(2, "Designation must be at least 2 characters")
      .required("Designation is required"),

    date_of_joining: Yup.date()
      .max(new Date(), "Date of joining cannot be in the future")
      .required("Date of joining is required"),

    employeement_type: Yup.string()
      .oneOf(
        ["Permanent", "Contract", "Intern", "Full-time", "Part-time"],
        "Invalid employment type"
      )
      .required("Employment type is required"),

    work_location: Yup.string()
      .trim()
      .min(2, "Work location must be at least 2 characters")
      .required("Work location is required"),

    basic_salary: Yup.number()
      .typeError("Basic salary must be a number")
      .positive("Basic salary must be greater than 0")
      .required("Basic salary is required"),

    work_shift: Yup.string()
      .trim()
      .min(2, "Work shift must be at least 2 characters")
      .required("Work shift is required"),

    role_type: Yup.string()
      .trim()
      .min(2, "Role type must be at least 2 characters")
      .required("Role type is required"),

    reporting_manager: Yup.string()
      .trim()
      .min(2, "Reporting manager name must be at least 2 characters")
      .required("Reporting manager is required"),

    // reporting_client_id: Yup.string()
    //   // .typeError("ClientID must be a number")
    //   // .positive("ClientID must be greater than 0")
    //   .required("ClientID is required"),

    emp_doc_upload: Yup.mixed()
      .required("Document upload is required")
      .test("fileType", "Only JPG, PNG, or PDF files are allowed", (value) => {
        if (!value) return false;
        const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
        if (typeof value === "string") return true; // Allow existing file path during edit
        return allowedTypes.includes(value.type);
      })
      .test("fileSize", "File size must be less than 5MB", (value) => {
        if (!value || typeof value === "string") return true; // skip check if already saved
        return value.size <= 5 * 1024 * 1024;
      }),
  }),

  // Step 4 - Bank & Docs
  Yup.object({
    bank_name: Yup.string()
      .trim()
      .min(2, "Bank name must be at least 2 characters")
      .required("Bank name is required"),
    bank_account_number: Yup.string()
      .matches(/^\d{9,18}$/, "Account number must be 9-18 digits")
      .required("Account number is required"),
    ifsc_code: Yup.string()
      .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code format")
      .required("IFSC Code is required"),
    pan_number: Yup.string()
      .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN number")
      .required("PAN number is required"),
    aadhar_number: Yup.string()
      .matches(/^\d{12}$/, "Aadhar number must be 12 digits")
      .required("Aadhar number is required"),
    pf_number: Yup.string()
      .matches(/^[A-Z0-9]{6,22}$/, "Invalid PF number")
      .required("PF number is required"),
    esi_number: Yup.string()
      .matches(/^[0-9]{10}$/, "ESI number must be 10 digits")
      .required("ESI number is required"),
    pt_applicable: Yup.string()
      .oneOf(["true", "false"], "Invalid PT applicable value")
      .required("PT applicable is required"),

    income_tax_applicable: Yup.string()
      .oneOf(["true", "false"], "Invalid Income tax applicable value")
      .required("Income tax applicable is required"),
  }),
];

export const AddEmployee = ({ openEmpModal, setOpenEmpModal, editRecord }) => {
  //Fetch Client deatils(clientid) from redux
  const { clientData, loading } = useSelector((state) => state.client);
  const clientid = clientData?.client_id;
  const dispatch = useDispatch(); // This dispatch for useEffect

  //state for Cities & States
  const [step, setStep] = useState(1);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  //Profile img state
  const [fileList, setFileList] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  //Document Upload state
  const [docFileList, setDocFileList] = useState([]);
  const [selectedDocFile, setSelectedDocFile] = useState(null);
  // Preview modal state both img and if doc img
  const [previewOpen, setPreviewOpen] = useState(false); // controls whether the modal is visible
  const [previewImage, setPreviewImage] = useState(""); // holds the image URL/base64 to display
  const [previewTitle, setPreviewTitle] = useState(""); // title shown in modal

  const IMAGE_URL = import.meta.env.VITE_API_IMAGE_URL;

  // useEffect for Emp Profile_img Upload
  useEffect(() => {
    if (editRecord?.emp_profile_img) {
      const fullPathimg = editRecord.emp_profile_img;
      const fileNameimg = fullPathimg.split("-").slice(1).join("-");
      setFileList([
        {
          uid: "-1",
          name: fileNameimg,
          status: "done",
          url: IMAGE_URL + fullPathimg, // 👈 Show existing image
        },
      ]);
    } else {
      setFileList([]);
    }
  }, [editRecord]);

  // useEffect for Document Upload
  useEffect(() => {
    if (editRecord?.emp_doc_upload) {
      const fullPath = editRecord.emp_doc_upload;
      const fileName = fullPath.split("-").slice(1).join("-");

      setDocFileList([
        {
          uid: "-1",
          name: fileName, // show only the file name
          status: "done",
          url: IMAGE_URL + fullPath, // full URL for preview
        },
      ]);
    } else {
      setDocFileList([]);
    }
  }, [editRecord]);

  // useEffect for States and cities
  useEffect(() => {
    // 1️⃣ Load all Indian states
    const indiaStates = State.getStatesOfCountry("IN").map((s) => ({
      label: s.name,
      value: s.isoCode,
    }));
    setStates(indiaStates);

    // 2️⃣ If editing an employee, prefill city list for their saved state
    if (editRecord?.state) {
      const selectedState = State.getStatesOfCountry("IN").find(
        (s) => s.name === editRecord.state
      );

      if (selectedState) {
        const stateCities = City.getCitiesOfState(
          "IN",
          selectedState.isoCode
        ).map((c) => ({ label: c.name, value: c.name }));
        setCities(stateCities);
      }
    }
  }, [editRecord]);

  const inputClasses =
    "w-full px-[1vw] h-[2.25vw] border border-gray-300 rounded-md focus:border-[#4C67ED] focus:outline-none text-[0.8vw]";
  const labelClasses = "block text-gray-700 font-medium mb-1 text-[0.9vw]";
  const errorClasses =
    "absolute top-[3.7vw] text-red-500 text-[0.7vw] mt-1 min-h-[1vw]";

  const StepHeader = ({ stepNumber, label }) => {
    const isCompleted = stepNumber < step;
    const isActive = stepNumber === step;

    return (
      <div className="flex flex-col items-center flex-1 relative">
        {/* Circle */}
        <div
          className={`w-8 h-8 flex items-center justify-center rounded-full font-bold mb-1
        ${
          isCompleted
            ? "bg-blue-500 text-white"
            : isActive
            ? "bg-[#4C67ED] text-white"
            : "bg-gray-300 text-gray-600"
        }`}
        >
          {stepNumber}
        </div>

        {/* Label */}
        <div
          className={`text-xs text-center ${
            isActive
              ? "text-[#4C67ED]"
              : isCompleted
              ? "text-blue-500"
              : "text-gray-400"
          }`}
        >
          {label}
        </div>

        {/* Line between steps */}
        {stepNumber < 4 && (
          <div
            className={`absolute top-3.5 right-[-57.7%] w-full h-1 ${
              isCompleted ? "bg-blue-500" : "bg-gray-300"
            }`}
          ></div>
        )}
      </div>
    );
  };

  const handleStateChange = (value, setFieldValue) => {
    setFieldValue("state", value.label);
    const stateCities = City.getCitiesOfState("IN", value.value).map((c) => ({
      label: c.name,
      value: c.name,
    }));
    setCities(stateCities);
    setFieldValue("city", "");
  };

  // HandleChange for Emp Profile img
  const handleChange = async ({ fileList: newFileList }, setFieldValue) => {
    const file = newFileList[0]?.originFileObj;

    if (file) {
      const fileSizeInMB = file.size / (1024 * 1024);
      if (fileSizeInMB > 5) {
        setFileList([]);
        setSelectedFile(null);
        // Correctly set Formik field value to null and touch it for validation
        setFieldValue("emp_profile_img", null);
        toast.error("File size exceeds 5MB limit.");
        return;
      } else {
        setFileList(newFileList);
        setSelectedFile(file);
        setFieldValue("emp_profile_img", newFileList[0]);
      }
    } else {
      setFileList([]);
      setSelectedFile(null);
      setFieldValue("emp_profile_img", null);
    }
  };
  // HandlePreview for Emp Profile img
  const handlePreview = async (file) => {
    let preview = file.url || file.preview;

    if (!preview && file.originFileObj) {
      preview = await getBase64(file.originFileObj);
    }

    if (!preview && typeof file === "string") {
      preview = IMAGE_URL + file;
    }

    setTimeout(() => {
      setPreviewImage(preview);
      setPreviewOpen(true);
      setPreviewTitle(file.name || "Profile Image");
    }, 100);
  };

  // HandleDocChange for Document upload
  const handleDocChange = ({ fileList: newFileList }, setFieldValue) => {
    const fileItem = newFileList[0];

    if (fileItem) {
      const file = fileItem.originFileObj;
      const fileSizeInMB = file.size / (1024 * 1024);
      const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];

      // ✅ Type validation
      if (!allowedTypes.includes(file.type)) {
        setDocFileList([]);
        setSelectedDocFile(null);
        setFieldValue("emp_doc_upload", null);
        toast.error("Only JPG, PNG, or PDF files are allowed!");
        return;
      }

      // ✅ Size validation
      if (fileSizeInMB > 5) {
        setDocFileList([]);
        setSelectedDocFile(null);
        setFieldValue("emp_doc_upload", null);
        toast.error("File size exceeds 5MB limit.");
        return;
      }

      // ✅ Valid file, update state
      setDocFileList(newFileList);
      setSelectedDocFile(file);
      setFieldValue("emp_doc_upload", file); // <-- Pass the raw File object
    } else {
      // ✅ No file selected (removed)
      setDocFileList([]);
      setSelectedDocFile(null);

      // Keep existing document if editing
      if (editRecord?.emp_doc_upload) {
        setFieldValue("emp_doc_upload", editRecord.emp_doc_upload); // existing URL string
      } else {
        setFieldValue("emp_doc_upload", null);
      }
    }
  };
  // HandleDocPreview for Document upload
  const handleDocPreview = async (file) => {
    // For PDF, open in new tab
    if (file.type === "application/pdf" || file.name?.endsWith(".pdf")) {
      const pdfUrl =
        file.url ||
        (file.originFileObj && URL.createObjectURL(file.originFileObj));
      window.open(pdfUrl, "_blank");
      return;
    }

    // For images
    let preview = file.url || file.preview;

    if (!preview && file.originFileObj) {
      preview = await getBase64(file.originFileObj);
    }

    if (!preview && typeof file === "string") {
      preview = IMAGE_URL + file;
    }

    if (preview) {
      setPreviewImage(preview);
      setPreviewOpen(true);
      setPreviewTitle(file.name || "Document");
    } else {
      toast.error("Unable to preview this file.");
    }
  };

  return (
    <Modal
      title={editRecord ? "Update Employee" : "Add Employee"}
      open={openEmpModal}
      onCancel={() => {
        setOpenEmpModal(false);
        setStep(1);
        // setFileList([]); // clear upload list
        // setSelectedFile(null); // clear selected file
        resetForm();
      }}
      footer={null}
      centered
      width={900}
      destroyOnHidden
      //using common modal
      // isOpen={openEmpModal}
      // onClose={() => {
      //   setOpenEmpModal(false);
      //   setStep(1);
      //   setFileList([]);
      //   setSelectedFile(null);
      //   resetForm();
      // }}
      // width="60vw"
      // height="46vw"
    >
      {/* Step headers */}
      {/* <div >
        <div className="p-[1vw] font-semibold">
          <h1>{editRecord ? "Update Employee" : "Add Employee"}</h1>
        </div> */}
      <div className="flex items-center justify-between mb-4 relative">
        <StepHeader stepNumber={1} label="Personal Details" />
        <StepHeader stepNumber={2} label="Address" />
        <StepHeader stepNumber={3} label="Professional" />
        <StepHeader stepNumber={4} label="Bank & Docs" />
      </div>
      {/* </div> */}

      <Formik
        initialValues={{
          emp_profile_img: editRecord?.emp_profile_img || "",
          first_name: editRecord?.first_name || "",
          last_name: editRecord?.last_name || "",
          gender: editRecord?.gender || "",
          date_of_birth: editRecord?.date_of_birth
            ? editRecord.date_of_birth.split("T")[0] // 👈 only keep YYYY-MM-DD
            : "",
          email: editRecord?.email || "",
          phone_number: editRecord?.phone_number || "",
          address: editRecord?.address || "",
          city: editRecord?.city || "",
          state: editRecord?.state || "",
          pincode: editRecord?.pincode || "",
          department: editRecord?.department || "",
          designation: editRecord?.designation || "",
          date_of_joining: editRecord?.date_of_joining
            ? editRecord.date_of_joining.split("T")[0]
            : "",
          employeement_type: editRecord?.employeement_type || "",
          work_location: editRecord?.work_location || "",
          basic_salary: editRecord?.basic_salary || "",

          work_shift: editRecord?.work_shift || "",
          role_type: editRecord?.role_type || "",
          reporting_manager: editRecord?.reporting_manager || "",
          emp_doc_upload: editRecord?.emp_doc_upload || "",

          bank_name: editRecord?.bank_name || "",
          bank_account_number: editRecord?.bank_account_number || "",
          ifsc_code: editRecord?.ifsc_code || "",
          pan_number: editRecord?.pan_number || "",
          aadhar_number: editRecord?.aadhar_number || "",
          pf_number: editRecord?.pf_number || "",
          esi_number: editRecord?.esi_number || "",

          pt_applicable:
            editRecord?.pt_applicable !== undefined
              ? String(editRecord.pt_applicable) // 👈 convert true/false → "true"/"false"
              : "true",

          income_tax_applicable:
            editRecord?.income_tax_applicable !== undefined
              ? String(editRecord.income_tax_applicable) // 👈 convert true/false → "true"/"false"
              : "true",

          maritial_status: editRecord?.maritial_status || "",
          emg_contact_name: editRecord?.emg_contact_name || "",
          emg_contact_no: editRecord?.emg_contact_no || "",
          blood_grp: editRecord?.blood_grp || "",
          nationality: editRecord?.nationality || "",
          relation_type: editRecord?.relation_type || "",
          reporting_client_id: clientid || "",
        }}
        validationSchema={
          step === 4
            ? null
            : step === 5
            ? stepValidations[step - 2]
            : stepValidations[step - 1]
        }
        validateOnChange={false}
        validateOnBlur={true}
        // onSubmit={async (values, { setSubmitting, resetForm }) => {
        //   if (step === 5) {
        //     try {
        //       const formData = new FormData();

        //       // Append all fields to FormData if there's a file, else keep normal JSON
        //       let hasFile = values.emp_profile_img; // add more if other files exist

        //       if (hasFile) {
        //         Object.keys(values).forEach((key) => {
        //           if (key === "emp_profile_img" && values.emp_profile_img) {
        //             formData.append(
        //               "emp_profile_img",
        //               values.emp_profile_img.originFileObj ||
        //                 values.emp_profile_img
        //             );
        //           } else {
        //             formData.append(key, values[key]);
        //           }
        //         });
        //       }

        //       if (editRecord) {
        //         // Update employee
        //         await axios.put(
        //           `${import.meta.env.VITE_API_URL}/employee/put_employee/${
        //             editRecord.emp_id
        //           }`,
        //           hasFile ? formData : values,
        //           hasFile
        //             ? { headers: { "Content-Type": "multipart/form-data" } }
        //             : {}
        //         );
        //         toast.success("Employee updated successfully!");
        //       } else {
        //         // Add new employee
        //         await axios.post(
        //           `${import.meta.env.VITE_API_URL}/employee/post_employee`,
        //           hasFile ? formData : values,
        //           hasFile
        //             ? { headers: { "Content-Type": "multipart/form-data" } }
        //             : {}
        //         );
        //         toast.success("Employee added successfully!");
        //       }

        //       resetForm();
        //       setOpenEmpModal(false);
        //       setStep(1);
        //     } catch (error) {
        //       toast.warn(
        //         error.response?.data?.error ||
        //           error.response?.data?.message ||
        //           "Something went wrong. Please try again."
        //       );
        //     } finally {
        //       setSubmitting(false);
        //       dispatch(fetchEmployee());
        //     }
        //   }
        // }}

        onSubmit={async (values, { setSubmitting, resetForm }) => {
          if (step === 5) {
            try {
              const formData = new FormData();

              // ✅ Detect if a new file is uploaded
              const hasFile = !!(
                values.emp_profile_img &&
                (values.emp_profile_img.originFileObj ||
                  values.emp_profile_img instanceof File)
              );

              // ✅ Use FormData if editing or if a new file exists
              const useFormData = hasFile || !!editRecord;

              if (useFormData) {
                Object.keys(values).forEach((key) => {
                  if (key === "emp_profile_img" && hasFile) {
                    formData.append(
                      "emp_profile_img",
                      values.emp_profile_img.originFileObj ||
                        values.emp_profile_img
                    );
                  } else {
                    formData.append(key, values[key]);
                  }
                });
              }

              if (editRecord) {
                // 🧾 Update employee
                await axios.put(
                  `${import.meta.env.VITE_API_URL}/employee/put_employee/${
                    editRecord.emp_id
                  }`,
                  useFormData ? formData : values,
                  useFormData
                    ? { headers: { "Content-Type": "multipart/form-data" } }
                    : {}
                );
                toast.success("Employee updated successfully!");
              } else {
                // 🧾 Add new employee
                await axios.post(
                  `${import.meta.env.VITE_API_URL}/employee/post_employee`,
                  useFormData ? formData : values,
                  useFormData
                    ? { headers: { "Content-Type": "multipart/form-data" } }
                    : {}
                );
                toast.success("Employee added successfully!");
              }

              // ✅ Reset form and modal state
              resetForm();
              setOpenEmpModal(false);
              setStep(1);
            } catch (error) {
              toast.warn(
                error.response?.data?.error ||
                  error.response?.data?.message ||
                  "Something went wrong. Please try again."
              );
            } finally {
              setSubmitting(false);
              dispatch(fetchEmployee());
            }
          }
        }}
        // onSubmit={async (values, { setSubmitting, resetForm }) => {
        //   if (step === 5) {
        //     try {
        //       const formData = new FormData();

        //       // ✅ Check if a new file was uploaded
        //       const hasFile = !!(
        //         values.emp_profile_img &&
        //         (values.emp_profile_img.originFileObj ||
        //           values.emp_profile_img instanceof File)
        //       );

        //       // ✅ Use FormData for edit mode or when file is uploaded
        //       const useFormData = hasFile || !!editRecord;

        //       if (useFormData) {
        //         Object.keys(values).forEach((key) => {
        //           if (key === "emp_profile_img") {
        //             if (hasFile) {
        //               // ✅ Append binary file only if new file selected
        //               formData.append(
        //                 "emp_profile_img",
        //                 values.emp_profile_img.originFileObj ||
        //                   values.emp_profile_img
        //               );
        //             }
        //             values.reporting_client_id = clientid;
        //             // ❌ Skip appending emp_profile_img if no new file selected
        //           } else {
        //             // ✅ Append all other form fields
        //             formData.append(key, values[key]);
        //             values.reporting_client_id = clientid;
        //           }
        //         });
        //       }

        //       if (editRecord) {
        //         // 🧾 Update existing employee
        //         await axios.put(
        //           `${import.meta.env.VITE_API_URL}/employee/put_employee/${
        //             editRecord.emp_id
        //           }`,
        //           useFormData ? formData : values,
        //           useFormData
        //             ? { headers: { "Content-Type": "multipart/form-data" } }
        //             : {}
        //         );
        //         toast.success("Employee updated successfully!");
        //       } else {
        //         // 🧾 Add new employee
        //         await axios.post(
        //           `${import.meta.env.VITE_API_URL}/employee/post_employee`,
        //           useFormData ? formData : values,
        //           useFormData
        //             ? { headers: { "Content-Type": "multipart/form-data" } }
        //             : {}
        //         );
        //         toast.success("Employee added successfully!");
        //       }

        //       // ✅ Reset UI after success
        //       resetForm();
        //       setOpenEmpModal(false);
        //       setStep(1);
        //     } catch (error) {
        //       toast.warn(
        //         error.response?.data?.error ||
        //           error.response?.data?.message ||
        //           "Something went wrong. Please try again."
        //       );
        //     } finally {
        //       setSubmitting(false);
        //       dispatch(fetchEmployee());
        //     }
        //   }
        // }}
      >
        {({
          isSubmitting,
          validateForm,
          resetForm,
          setFieldValue,
          values,
          setFieldTouched,
        }) => (
          <Form className="px-[2vw] min-h-[450px] flex flex-col justify-between">
            {/* === Step Forms === */}
            {/* {step === 1 && (
              <div>
                   <div className="flex justify-center items-start mt-[0.6vw] relative text-[1vw] my-[1vw]">
                  <ImgCrop showGrid rotationSlider showReset>
                    <Upload
                      name="emp_profile_img"
                      className="custom-upload"
                      action="https://www.mocky.io/v2/5cc8019d300000980a055e76"
                      listType="picture-card"
                      fileList={fileList}
                      accept=".jpg,.jpeg,.png"
                      style={{ width: "8vw", height: "8vw" }}
                      beforeUpload={() => false}
                      onChange={(info) => handleChange(info, setFieldValue)}
                      onPreview={handlePreview}
                    >
                      {fileList?.length < 1 && "+ Upload"}
                    </Upload>
                  </ImgCrop>
                 
                  <ErrorMessage
                    name="emp_profile_img"
                    component="div"
                    className="text-red-500 text-[0.7vw] absolute top-[8vw]"
                  />
                </div>
              <div className="flex flex-wrap -mx-3">
             
                <div className="w-1/2 px-3 relative mb-6">
                  <label className={labelClasses}>First Name:</label>
                  <Field type="text" name="first_name" className={inputClasses} />
                  <ErrorMessage name="first_name" component="div" className={errorClasses} />
                </div>
                <div className="w-1/2 px-3 relative mb-6">
                  <label className={labelClasses}>Last Name:</label>
                  <Field type="text" name="last_name" className={inputClasses} />
                  <ErrorMessage name="last_name" component="div" className={errorClasses} />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Gender:</label>
                  <Field as="select" name="gender" className={inputClasses}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </Field>
                  <ErrorMessage name="gender" component="div" className={errorClasses} />
                </div>
                <div className="w-1/2 px-3 mb-6">
                  <label className={labelClasses}>Date of Birth:</label>
                  <Field type="date" name="date_of_birth" className={inputClasses} />
                  <ErrorMessage name="date_of_birth" component="div" className={errorClasses} />
                </div>
                <div className="w-1/2 px-3 mb-6">
                  <label className={labelClasses}>Email:</label>
                  <Field type="email" name="email" className={inputClasses} />
                  <ErrorMessage name="email" component="div" className={errorClasses} />
                </div>
                <div className="w-1/2 px-3 mb-6">
                  <label className={labelClasses}>Phone:</label>
                  <Field type="text" name="phone_number" 
                  className={inputClasses} 
                  onInput={(e) => {
                    e.target.value = e.target.value.replace(/\D/g, ""); // 👈 only digits allowed
                  }}  
                  maxLength={10}
                  />
                  <ErrorMessage name="phone_number" component="div" className={errorClasses} />
                </div>
              </div>
              
              </div>
              
            )} */}
            {step === 1 && (
              <div>
                {/* Profile Image Upload */}
                <div className="flex justify-center items-start mt-[0.6vw] relative text-[1vw] my-[1vw]">
                  <ImgCrop showGrid rotationSlider showReset>
                    <Upload
                      name="emp_profile_img"
                      className="custom-upload"
                      action="https://www.mocky.io/v2/5cc8019d300000980a055e76"
                      listType="picture-card"
                      fileList={fileList}
                      accept=".jpg,.jpeg,.png"
                      style={{ width: "8vw", height: "8vw" }}
                      beforeUpload={() => false}
                      onChange={(info) => handleChange(info, setFieldValue)}
                      onPreview={handlePreview}
                    >
                      {fileList?.length < 1 && "+ Upload"}
                    </Upload>
                  </ImgCrop>
                  <ErrorMessage
                    name="emp_profile_img"
                    component="div"
                    className="text-red-500 text-[0.7vw] absolute top-[8vw]"
                  />
                </div>

                {/* Form Fields */}
                <div className="flex flex-wrap -mx-3">
                  {/* Row 1 */}
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>First Name:</label>
                    <Field
                      type="text"
                      name="first_name"
                      className={inputClasses}
                      onKeyDown={(e) => handleInputKeyDown(e, "alpha")}
                    />
                    <ErrorMessage
                      name="first_name"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>Last Name:</label>
                    <Field
                      type="text"
                      name="last_name"
                      className={inputClasses}
                      onKeyDown={(e) => handleInputKeyDown(e, "alpha")}
                    />
                    <ErrorMessage
                      name="last_name"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>Gender:</label>
                    <Field as="select" name="gender" className={inputClasses}>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </Field>
                    <ErrorMessage
                      name="gender"
                      component="div"
                      className={errorClasses}
                    />
                  </div>

                  {/* Row 2 */}
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>Date of Birth:</label>
                    <Field
                      type="date"
                      name="date_of_birth"
                      className={inputClasses}
                    />
                    <ErrorMessage
                      name="date_of_birth"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>Email:</label>
                    <Field
                      type="email"
                      name="email"
                      onKeyDown={(e) => handleInputKeyDown(e, "email")}
                      className={inputClasses}
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>Phone:</label>
                    <Field
                      type="text"
                      name="phone_number"
                      className={inputClasses}
                      // onInput={(e) => {
                      //   e.target.value = e.target.value.replace(/\D/g, "");
                      // }}
                      onKeyDown={(e) => handleInputKeyDown(e, "mobile")}
                      maxLength={10}
                    />
                    <ErrorMessage
                      name="phone_number"
                      component="div"
                      className={errorClasses}
                    />
                  </div>

                  {/* Row 3 - Marital Status, Blood Group, Nationality */}
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>Marital Status:</label>
                    <Field
                      as="select"
                      name="maritial_status"
                      className={inputClasses}
                    >
                      <option value="">Select</option>
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                      <option value="Divorced">Divorced</option>
                      <option value="Widowed">Widowed</option>
                    </Field>
                    <ErrorMessage
                      name="maritial_status"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>Blood Group:</label>
                    <Field
                      as="select"
                      name="blood_grp"
                      className={inputClasses}
                    >
                      <option value="">Select</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </Field>
                    <ErrorMessage
                      name="blood_grp"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>Nationality:</label>
                    <Field
                      type="text"
                      name="nationality"
                      className={inputClasses}
                    />
                    <ErrorMessage
                      name="nationality"
                      component="div"
                      className={errorClasses}
                    />
                  </div>

                  {/* Row 4 - Emergency Contact Details */}
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>
                      Emergency Contact Name:
                    </label>
                    <Field
                      type="text"
                      name="emg_contact_name"
                      className={inputClasses}
                      onKeyDown={(e) => handleInputKeyDown(e, "alpha")}
                    />
                    <ErrorMessage
                      name="emg_contact_name"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>
                      Emergency Contact Number:
                    </label>
                    <Field
                      type="text"
                      name="emg_contact_no"
                      className={inputClasses}
                      onInput={(e) => {
                        e.target.value = e.target.value.replace(/\D/g, "");
                      }}
                      maxLength={10}
                    />
                    <ErrorMessage
                      name="emg_contact_no"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                  <div className="w-1/3 px-3 mb-6 relative">
                    <label className={labelClasses}>
                      Emergency Contact Relation:
                    </label>
                    <Field
                      type="text"
                      name="relation_type"
                      className={inputClasses}
                      onKeyDown={(e) => handleInputKeyDown(e, "alpha")}
                    />
                    <ErrorMessage
                      name="relation_type"
                      component="div"
                      className={errorClasses}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-wrap -mx-3">
                <div className="w-full px-3 mb-6 relative">
                  <label className={labelClasses}>Address:</label>
                  <Field
                    type="text"
                    name="address"
                    onKeyDown={(e) => handleInputKeyDown(e, "address")}
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="address"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>State:</label>
                  <Select
                    options={states}
                    placeholder="Select State"
                    onChange={(v) => handleStateChange(v, setFieldValue)}
                    value={states.find((s) => s.label === values.state) || null}
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        minHeight: "2.25vw", // your fixed height
                        height: "2.25vw",
                        fontSize: "0.8vw",
                        padding: "0 0.3vw",
                        borderRadius: "0.4vw", // ✅ adjust this value for roundness
                        borderColor: state.isFocused
                          ? "#4C67ED"
                          : base.borderColor,
                        boxShadow: "none",
                      }),
                      valueContainer: (base) => ({
                        ...base,
                        padding: "0 0.4vw",
                        display: "flex",
                        alignItems: "center",
                        height: "2.25vw",
                      }),
                      indicatorsContainer: (base) => ({
                        ...base,
                        height: "2.25vw",
                        display: "flex",
                        alignItems: "center",
                      }),
                      dropdownIndicator: (base) => ({
                        ...base,
                        padding: "0 0.4vw",
                      }),
                      input: (base) => ({
                        ...base,
                        margin: 0,
                        padding: 0,
                      }),
                    }}
                  />
                  <ErrorMessage
                    name="state"
                    component="div"
                    className={errorClasses}
                  />
                </div>

                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>City:</label>
                  <Select
                    options={cities}
                    placeholder="Select City"
                    onChange={(v) => setFieldValue("city", v.value)}
                    value={cities.find((c) => c.value === values.city) || null}
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        minHeight: "2.25vw", // your fixed height
                        height: "2.25vw",
                        fontSize: "0.8vw",
                        padding: "0 0.3vw",
                        borderRadius: "0.4vw", // ✅ adjust this value for roundness
                        borderColor: state.isFocused
                          ? "#4C67ED"
                          : base.borderColor,
                        boxShadow: "none",
                      }),
                      valueContainer: (base) => ({
                        ...base,
                        padding: "0 0.4vw",
                        display: "flex",
                        alignItems: "center",
                        height: "2.25vw",
                      }),
                      indicatorsContainer: (base) => ({
                        ...base,
                        height: "2.25vw",
                        display: "flex",
                        alignItems: "center",
                      }),
                      dropdownIndicator: (base) => ({
                        ...base,
                        padding: "0 0.4vw",
                      }),
                      input: (base) => ({
                        ...base,
                        margin: 0,
                        padding: 0,
                      }),
                    }}
                  />

                  <ErrorMessage
                    name="city"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Pincode:</label>
                  <Field
                    type="text"
                    name="pincode"
                    className={inputClasses}
                    onKeyDown={(e) => handleInputKeyDown(e, "numeric")}
                    maxLength={6}
                  />
                  <ErrorMessage
                    name="pincode"
                    component="div"
                    className={errorClasses}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-wrap -mx-3">
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Department :</label>
                  <Field
                    type="text"
                    name="department"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="department"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Designation:</label>
                  <Field
                    type="text"
                    name="designation"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="designation"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Date of Joining:</label>
                  <Field
                    type="date"
                    name="date_of_joining"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="date_of_joining"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Employment Type:</label>
                  <Field
                    as="select"
                    name="employeement_type"
                    className={inputClasses}
                  >
                    <option value="">Select</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                  </Field>
                  <ErrorMessage
                    name="employeement_type"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Work Location:</label>
                  <Field
                    type="text"
                    name="work_location"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="work_location"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Basic Salary:</label>
                  <Field
                    type="text"
                    name="basic_salary"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="basic_salary"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Work Shift:</label>
                  <Field
                    type="text"
                    name="work_shift"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="work_shift"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Role Type:</label>
                  <Field
                    type="text"
                    name="role_type"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="role_type"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Reporting Manager:</label>
                  <Field
                    type="text"
                    name="reporting_manager"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="reporting_manager"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                {/* <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Reporting Client Id:</label>
                  <Field
                    type="text"
                    name="reporting_client_id"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="reporting_client_id"
                    component="div"
                    className={errorClasses}
                  />
                </div> */}
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Document Upload:</label>
                  <Upload
                    name="emp_doc_upload"
                    accept=".jpg,.jpeg,.png,.pdf"
                    fileList={docFileList}
                    beforeUpload={() => false} // prevent auto-upload
                    onChange={(info) => handleDocChange(info, setFieldValue)}
                    onPreview={handleDocPreview}
                    maxCount={1}
                  >
                    <button
                      type="button"
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm hover:bg-gray-100"
                    >
                      + Upload Document
                    </button>
                  </Upload>

                  <ErrorMessage
                    name="emp_doc_upload"
                    component="div"
                    className={errorClasses}
                  />
                </div>
              </div>
            )}

            {step > 3 && step < 6 && (
              <div className="flex flex-wrap -mx-3">
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Bank Name:</label>
                  <Field
                    type="text"
                    name="bank_name"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="bank_name"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Account Number:</label>
                  <Field
                    type="text"
                    name="bank_account_number"
                    onKeyDown={(e) => handleInputKeyDown(e, "numeric")}
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="bank_account_number"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>IFSC:</label>
                  <Field
                    type="text"
                    name="ifsc_code"
                    onKeyDown={(e) => handleInputKeyDown(e, "alphanumeric")}
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="ifsc_code"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>PAN:</label>
                  <Field
                    type="text"
                    name="pan_number"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="pan_number"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>Aadhar:</label>
                  <Field
                    type="text"
                    name="aadhar_number"
                    onKeyDown={(e) => handleInputKeyDown(e, "numeric")}
                    maxLength={12}
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="aadhar_number"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>PF Number:</label>
                  <Field
                    type="text"
                    name="pf_number"
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="pf_number"
                    component="div"
                    className={errorClasses}
                  />
                </div>
                <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>ESI Number:</label>
                  <Field
                    type="text"
                    name="esi_number"
                    // onKeyDown={(e) => handleInputKeyDown(e, "numeric")}
                    // maxLength={17}
                    className={inputClasses}
                  />
                  <ErrorMessage
                    name="esi_number"
                    component="div"
                    className={errorClasses}
                  />
                </div>

                {/* <div className="w-1/2 px-3 mb-6 relative">
                  <label className={labelClasses}>PT Applicable:</label>
                  <div className="flex gap-4 mt-1">
                    <button
                      type="button"
                      className={`px-3 py-1 rounded border ${
                        values.pt_applicable === "true"
                          ? "bg-[#4C67ED] text-white border-[#4C67ED]"
                          : "bg-white text-gray-700"
                      }`}
                      onClick={() => setFieldValue("pt_applicable", "true")}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      className={`px-3 py-1 rounded border ${
                        values.pt_applicable === "false"
                          ? "bg-[#4C67ED] text-white border-[#4C67ED]"
                          : "bg-white text-gray-700"
                      }`}
                      onClick={() => setFieldValue("pt_applicable", "false")}
                    >
                      No
                    </button>
                  </div>
                  <ErrorMessage
                    name="pt_applicable"
                    component="div"
                    className={errorClasses}
                  />
                </div> */}
                <div className="w-1/2 px-3 mb-6">
                  <div className="flex items-center gap-6">
                    <label
                      className={`${labelClasses} flex items-center gap-2 m-0`}
                    >
                      PT Applicable:
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <Field
                        type="radio"
                        name="pt_applicable"
                        value="true"
                        className="accent-[#4C67ED]"
                      />
                      <span>Yes</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <Field
                        type="radio"
                        name="pt_applicable"
                        value="false"
                        className="accent-[#4C67ED]"
                      />
                      <span>No</span>
                    </label>
                  </div>

                  <ErrorMessage
                    name="pt_applicable"
                    component="div"
                    className={errorClasses}
                  />
                </div>

                <div className="w-1/2 px-3 mb-6">
                  <div className="flex items-center gap-6">
                    <label className={`${labelClasses} block mb-1`}>
                      Income Tax Applicable:
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Field
                        type="radio"
                        name="income_tax_applicable"
                        value="true"
                        className="accent-[#4C67ED]"
                      />
                      <span>Yes</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <Field
                        type="radio"
                        name="income_tax_applicable"
                        value="false"
                        className="accent-[#4C67ED]"
                      />
                      <span>No</span>
                    </label>
                  </div>

                  <ErrorMessage
                    name="income_tax_applicable"
                    component="div"
                    className={errorClasses}
                  />
                </div>
              </div>
            )}

            {/* === Buttons === */}
            <div className="flex justify-between mt-3">
              <button
                type="button"
                onClick={() => {
                  // reset only current step fields
                  const stepFields = Object.keys(
                    stepValidations[step - 1].fields
                  );
                  stepFields.forEach((field) => setFieldValue(field, ""));
                  // extra reset for address step
                  if (step === 2) {
                    setCities([]); // clear city dropdown
                  }
                  if (step === 1) {
                    setFileList([]);
                    setSelectedFile(null);
                    setFieldValue("emp_profile_img", null);
                  }
                }}
                className="h-[2.5vw] w-[5vw] rounded bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
              >
                Reset
              </button>

              <div className="ml-auto flex gap-3">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="h-[2.5vw] w-[5vw] rounded bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
                  >
                    Back
                  </button>
                )}

                {step < 4 ? (
                  <button
                    type="button" // 👈 important! prevents auto submit
                    onClick={async () => {
                      const errors = await validateForm();

                      // only check current step’s fields
                      const stepFields = Object.keys(
                        stepValidations[step - 1].fields
                      );
                      stepFields.forEach((field) =>
                        setFieldTouched(field, true)
                      );
                      const stepErrors = Object.keys(errors).filter((key) =>
                        stepFields.includes(key)
                      );
                      if (stepErrors.length === 0) {
                        setStep(step + 1);
                      }
                    }}
                    className=" rounded h-[2.5vw] w-[5vw] bg-[#4C67ED] text-white font-semibold hover:bg-[#2f4096]"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && step < 4) {
                        e.preventDefault(); // stop accidental submit
                      }
                    }}
                  >
                    Next
                  </button>
                ) : (
                  // submit button for final step
                  <button
                    type="submit"
                    // disabled={isSubmitting}
                    onClick={() => {
                      if (step !== 5) {
                        setStep(step + 1);
                      }
                    }}
                    className={`h-[2.5vw] w-[5vw] rounded text-white font-semibold transition-colors duration-200 
                      ${
                        isSubmitting
                          ? "bg-indigo-400 cursor-not-allowed"
                          : "bg-[#4C67ED] hover:bg-[#2f4096]"
                      }`
                    }
                  >
                    {isSubmitting
                      ? editRecord
                        ? "Updating..."
                        : "Submitting..."
                      : editRecord
                      ? "Update"
                      : "Submit"}
                  </button>
                )}
              </div>
            </div>
            <Modal
              open={previewOpen}
              title={previewTitle}
              footer={null}
              onCancel={() => setPreviewOpen(false)}
              width="30vw"
              styles={{
                content: {
                  top: 40,
                  height: "50vh",
                },
                body: {
                  height: "40vh",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                },
              }}
            >
              <img
                alt="preview"
                style={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
                src={previewImage}
              />
            </Modal>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};
