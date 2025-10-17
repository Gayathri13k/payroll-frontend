import React, { useEffect, useRef, useState } from "react";

import { Formik, Form, Field, ErrorMessage } from "formik";
import { FaBuilding, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, useParams } from "react-router";
import * as Yup from "yup";
import { login } from "../../API/Login/Login";
import { MdAttachMoney, MdEmail } from "react-icons/md";
import { MdLock } from "react-icons/md";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import PWDIMG from "../../assets/PWDIMG.png";
import ClientVerification from "../DocumentVerification/ClientVerification";
import PendingApprovalModal from "../DocumentVerification/PendingApproval";
import { fetchClientById } from "../../Redux/Slice/ClientDetails/clientSlice";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

const validationSchema = Yup.object().shape({
  email_id: Yup.string()
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Invalid email address format"
    )
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export default function ClientLogin({ setAuthtoken, setSelectedModule }) {
  // Get user type from URL
  const userType = location?.pathname?.split("/")[1]?.trim() || "pro";
  const [rememberMe, setRememberMe] = useState(false);
  const LoginUserId = useSelector((state) => state.auth.LoginUserId);
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isPendingModalOpen, setIsPendingModalOpen] = useState(false);
  const [currentClientId, setCurrentClientId] = useState(null);
  // const [currentUuclientId, setCurrentUuclientId] = useState(null);
  const formikRef = useRef(null);
  const { clientid } = useParams();
  // const { uuid } = useParams();

  const valuesuuid = clientid.split("=")[1];
  const ClientID = clientid.split("&&")[0];

  // if (valuesuuid === "kjbewf233jnj32enda946") {
  //   console.log("crm no password login");

  //   const logins = async (ClientID, userType, values, valuesuuid) => {
  //     const result = await login(ClientID, userType, values, valuesuuid);
  //     toast.success(result.message);
  //     console.log(result);
  //     let id;
  //     // if (result?.token) {
  //     //   const token = result?.token;
  //     //   id = result?.pro_id || result?.client_id || result?.emp_id;
  //     //   sessionStorage.setItem("token", token);
  //     //   sessionStorage.setItem("LoginUserId", id);
  //     //   sessionStorage.setItem("user", result?.full_name || result?.owner_name);
  //     //   setAuthtoken(token); // ✅ set state before navigating
  //     //   console.log("LoginUserId from payload:", result);
  //     // }
  //     if (result?.token) {
  //       const token = result?.token;

  //       // Check inside result.data
  //       id =
  //         result?.data?.pro_id ||
  //         result?.data?.client_id ||
  //         result?.data?.emp_id;

  //       const userName = result?.data?.full_name || result?.data?.owner_name;

  //       sessionStorage.setItem("token", token);
  //       if (id) sessionStorage.setItem("LoginUserId", id);
  //       if (userName) sessionStorage.setItem("user", userName);
  //       if (clientid) sessionStorage.setItem("UUID", clientid);
  //       dispatch(fetchClientById(ClientID));
  //       setAuthtoken(token); // ✅ set before navigation
  //       // console.log("LoginUserId from payload:", id, "user:", userName);
  //     }

  //     if (result?.data?.req_status_id === 1) {
  //       // Open modal instead of navigation
  //       setCurrentClientId(result?.data?.client_id);
  //       setIsClientModalOpen(true);
  //     }

  //     if (result?.data?.req_status_id === 2) {
  //       setIsPendingModalOpen(true);
  //     }
  //     if (id?.startsWith("PRO")) {
  //       navigation("/attendance");
  //       window.location.reload();
  //     }
  //   };
  //   let values = "";
  //   logins(ClientID, userType, values, valuesuuid);
  // }

  useEffect(() => {
    const handleCrmLogin = async () => {
      console.log("CRM no password login");
      const result = await login(ClientID, userType, "", valuesuuid);
      toast.success(result.message);

      if (result?.token) {
        const token = result.token;
        const id =
          result.data?.pro_id || result.data?.client_id || result.data?.emp_id;
        const userName = result.data?.full_name || result.data?.owner_name;

        sessionStorage.setItem("token", token);
        if (id) sessionStorage.setItem("LoginUserId", id);
        if (userName) sessionStorage.setItem("user", userName);
        if (clientid) sessionStorage.setItem("UUID", clientid);

        dispatch(fetchClientById(ClientID));
        setAuthtoken(token);

        if (result.data?.req_status_id === 1) {
          setCurrentClientId(result.data?.client_id);
          setIsClientModalOpen(true);
        } else if (result.data?.req_status_id === 2) {
          setIsPendingModalOpen(true);
        } else if (id?.startsWith("PRO")) {
          navigation("/attendance");
        }
      }
    };

    if (valuesuuid === "kjbewf233jnj32enda946") {
      handleCrmLogin();
    }
  }, [valuesuuid]);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  // console.log(LoginUserId, "LoginUserId");

  const handleSubmit = async (values) => {
    try {
      // console.log("Login_Checking:", userType, values);
      const result = await login(ClientID, userType, values, valuesuuid);
      toast.success(result.message);
      // console.log("Result:", result.data.req_status_id);
      console.log(clientid, "clientid");
      console.log(valuesuuid, "valuesuuid");

      let id;
      // if (result?.token) {
      //   const token = result?.token;
      //   id = result?.pro_id || result?.client_id || result?.emp_id;
      //   sessionStorage.setItem("token", token);
      //   sessionStorage.setItem("LoginUserId", id);
      //   sessionStorage.setItem("user", result?.full_name || result?.owner_name);
      //   setAuthtoken(token); // ✅ set state before navigating
      //   console.log("LoginUserId from payload:", result);
      // }
      if (result?.token) {
        const token = result?.token;

        // Check inside result.data
        id =
          result?.data?.pro_id ||
          result?.data?.client_id ||
          result?.data?.emp_id;

        const userName = result?.data?.full_name || result?.data?.owner_name;

        sessionStorage.setItem("token", token);
        if (id) sessionStorage.setItem("LoginUserId", id);
        if (userName) sessionStorage.setItem("user", userName);
        if (clientid) sessionStorage.setItem("UUID", clientid);
        dispatch(fetchClientById(ClientID));
        setAuthtoken(token); // ✅ set before navigation
        // console.log("LoginUserId from payload:", id, "user:", userName);
      }

      if (result?.data?.req_status_id === 1) {
        // Open modal instead of navigation
        setCurrentClientId(result?.data?.client_id);
        setIsClientModalOpen(true);
      }

      if (result?.data?.req_status_id === 2) {
        setIsPendingModalOpen(true);
      }
      if (id?.startsWith("PRO")) {
        navigation("/attendance");
        window.location.reload();
      }
    } catch (error) {
      toast.error(error?.response?.data?.error);
      console.error("Unexpected error during login:", error);
    }
  };
  const handleClientModalClose = () => {
    setIsClientModalOpen(false);
    setCurrentClientId(null);

    // Clear login form
    if (formikRef.current) {
      formikRef.current.resetForm();
    }
  };
  const handlePendingModalClose = () => {
    setIsPendingModalOpen(false);
    setCurrentClientId(null);

    // Clear login form
    if (formikRef.current) {
      formikRef.current.resetForm();
    }
  };

  if (valuesuuid === "kjbewf233jnj32enda946") {
    return (
      <>
       {/* <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <p className="text-gray-700 text-[1vw]">Logging you in securely...</p>
        </div>
        
        {isClientModalOpen && currentClientId && (
          <ClientVerification
            open={isClientModalOpen}
            onClose={handleClientModalClose}
            clientId={currentClientId}
          />
        )}
        {isPendingModalOpen && (
          <PendingApprovalModal
            open={isPendingModalOpen}
            onClose={handlePendingModalClose}
            resetForm={() => formikRef.current?.resetForm()}
          />
        )} */}
        
        {/* Optionally show a loader */}
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-tr from-[#e0ecf8] to-[#f9f9f9]">
          <div className="flex flex-col items-center justify-center bg-white rounded-2xl shadow-lg px-[3vw] py-[2vw] border border-gray-200">
            <Spin
              indicator={
                <LoadingOutlined
                  style={{
                    fontSize: "3vw",
                    color: "#4C67ED",
                  }}
                  spin
                />
              }
            />
            <h2 className="text-[#4C67ED] text-[1.2vw] font-semibold mt-[1.2vw]">
              Logging you in securely...
            </h2>
            <p className="text-gray-500 text-[0.9vw] mt-[0.4vw]">
              Please wait while we verify your credentials
            </p>
          </div>

          {/* Keep modals available */}
          {isClientModalOpen && currentClientId && (
            <ClientVerification
              open={isClientModalOpen}
              onClose={handleClientModalClose}
              clientId={currentClientId}
            />
          )}
          {isPendingModalOpen && (
            <PendingApprovalModal
              open={isPendingModalOpen}
              onClose={handlePendingModalClose}
              resetForm={() => formikRef.current?.resetForm()}
            />
          )}
        </div>
      </>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-tr from-[#ebdfbc] to-[#bac9ec] p-[2vw]">
      <div className="flex w-full max-w-[80vw] overflow-hidden rounded-[1vw] shadow-2xl">
        {/* Left side (Login Form) */}
        <div className="flex w-full flex-col justify-center bg-white p-[3vw] lg:w-1/2">
          {/* Logo */}
          <div className="mb-[2vw] flex items-center">
            <span className="text-[1.5vw] font-extrabold text-[#4C67ED]">
              E-PayRoll
            </span>
          </div>

          {/* Title */}
          <h1 className="text-[1.3vw] font-bold text-gray-900 mb-[0.5vw]">
            Log in to your Account
          </h1>
          <p className="text-[0.8vw] text-gray-600 mb-[2vw]">
            Welcome back! Please enter your details
          </p>

          {/* Formik Form */}
          <Formik
            innerRef={formikRef}
            initialValues={{ email_id: "", password: "" }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, handleSubmit }) => (
              <Form className="flex flex-col" onSubmit={handleSubmit}>
                {/* Email Field */}
                <div className="mb-[1.5vw] relative">
                  <Field
                    type="email"
                    name="email_id"
                    placeholder="Email"
                    className="w-full h-[2.5vw] rounded-[0.6vw] border border-gray-300 pl-[2.5vw] pr-[1vw] text-[0.8vw] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                  />
                  <MdEmail className="absolute left-[0.8vw] top-1/2 -translate-y-1/2 text-gray-500 h-[1vw] w-[1vw]" />
                  <ErrorMessage
                    name="email_id"
                    component="div"
                    className="absolute text-red-600 text-[0.7vw] mt-[0.3vw]"
                  />
                </div>

                {/* Password Field */}
                <div className="mb-[1.5vw] relative">
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    className="w-full h-[2.5vw] rounded-[0.6vw] border border-gray-300 pl-[2.5vw] pr-[2.5vw] text-[0.8vw] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                  />
                  <MdLock className="absolute left-[0.8vw] top-1/2 -translate-y-1/2 text-gray-500 h-[1vw] w-[1vw]" />
                  <div
                    className="absolute right-[0.8vw] top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <FaEye className="h-[1vw] w-[1vw]" />
                    ) : (
                      <FaEyeSlash className="h-[1vw] w-[1vw]" />
                    )}
                  </div>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="absolute text-red-600 text-[0.7vw] mt-[0.3vw]"
                  />
                </div>

                {/* Remember Me + Forgot */}
                <div className="flex items-center justify-between mb-[2vw]">
                  <label className="flex items-center text-[0.8vw] text-gray-600">
                    <Field
                      type="checkbox"
                      name="rememberMe"
                      className="mr-[0.5vw] h-[0.9vw] w-[0.9vw]"
                    />
                    Remember me
                  </label>
                  <a
                    href="#"
                    className="text-[0.8vw] text-[#4C67ED] hover:underline"
                  >
                    Forgot Password?
                  </a>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[2.8vw] rounded-[0.6vw] bg-[#4C67ED] text-white text-[0.9vw] font-semibold shadow-md hover:bg-indigo-700"
                >
                  {isSubmitting ? "Logging in..." : "Log in"}
                </button>
              </Form>
            )}
          </Formik>
          {/* Footer */}
        </div>

        {/* Right side (Illustration/Content) */}
        <div className="hidden lg:flex w-1/2 items-center justify-center bg-[#4C67ED] p-[3vw]">
          <div className="text-center">
            <h2 className="text-[1.2vw] font-semibold mb-[1vw] text-white">
              Smart Payroll for Modern Businesses
            </h2>
            <p className="text-[0.8vw] text-white">
              Effortlessly process salaries, manage compliance, and deliver
              accurate payslips – all in one platform.
            </p>

            {/* Payroll Illustration Box */}
            <div className="flex flex-col items-center justify-center mt-[2vw] w-[70%] h-[15vw] bg-white rounded-[0.8vw] shadow-md mx-auto p-[1vw]">
              <img src={PWDIMG} className="w-[12.5vw] " />
              <p className="text-[0.7vw] text-gray-500">
                Automate employee payments and stay tax-compliant with ease.
              </p>
            </div>
          </div>
        </div>
      </div>
      {isClientModalOpen && currentClientId && (
        <ClientVerification
          open={isClientModalOpen}
          onClose={handleClientModalClose}
          clientId={currentClientId}
        />
      )}
      {/* Pending Approval Modal */}
      {isPendingModalOpen && (
        <PendingApprovalModal
          open={isPendingModalOpen}
          onClose={handlePendingModalClose}
          resetForm={() => formikRef.current?.resetForm()} // ✅ clear form
        />
      )}
    </div>
  );
}
