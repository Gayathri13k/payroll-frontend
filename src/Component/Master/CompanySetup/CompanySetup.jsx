import React, { useEffect, useState } from "react";
import backImg from "../../../assets/backImg.png";
import AddBusiness from "./AddBusiness";
import AddAddress from "./AddAddress";
import AddBankDetails from "./GSTDetails";
import { clientDetails } from "../../../API/Master/Roles";
import { Modal, Button } from "antd";

import UserProfile from "../../../assets/userProfile.jpg";

export default function CompanySetup() {
  const [currentStep, setCurrentStep] = useState(1);
  const [cDetails, setCDetails] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);

    const [imgError, setImgError] = useState(false);

  const userID = sessionStorage.getItem("LoginUserId");
  const steps = [
    { number: 1, label: "Company Details" },
    { number: 2, label: "Address Details" },
    { number: 3, label: "G.S.T Details" },
  ];
  const IMAGE_URL = import.meta.env.VITE_API_IMAGE_URL;

  const fetchDetails = async () => {
    try {
      const res = await clientDetails(userID);
      if (res) {
        setCDetails({
          ...res,
          company_logo: res.company_logo
            ? `${IMAGE_URL}${res.company_logo}`
            : null,
        });
      }
    } catch (err) {
      console.error("Error fetching client details:", err);
    }
  };

  useEffect(() => {
    if (userID) fetchDetails();
  }, [userID]);

  const renderStepComponent = () => {
    switch (currentStep) {
      case 1:
        return <AddBusiness cDetails={cDetails} disabled={true} />;
      case 2:
        return <AddAddress cDetails={cDetails} disabled={true} />;
      case 3:
        return <AddBankDetails cDetails={cDetails} disabled={true} />;
      default:
        return null;
    }
  };

    const handleClick = () => {
    if (cDetails?.company_logo && !imgError) {
      setIsModalOpen(true);
    }
  };

  const logoSrc =
    cDetails?.company_logo && !imgError
      ? cDetails.company_logo
      : UserProfile;


  return (
    <>
      <div className="flex w-full h-full">
        <div className="grid grid-cols-6 w-full gap-[2vw] justify-evenly items-start">
          {/* Step Sidebar */}
          <div className="flex col-span-1 bg-white w-full h-[75vh] rounded-[1vw] shadow-xl">
            <div className="flex flex-col w-full items-center justify-center gap-y-[0.5vw]">
              {steps.map((step, index) => (
                <div key={step.number} className="flex flex-col items-center">
                  <div
                    onClick={() => setCurrentStep(step.number)}
                    className={`w-[2vw] h-[2vw] flex items-center justify-center rounded-full border text-sm font-medium cursor-pointer ${
                      currentStep === step.number
                        ? "bg-black text-white border-black"
                        : "text-black border-black"
                    }`}
                  >
                    {step.number}
                  </div>
                  <div
                    className={`mt-1 text-center text-[1vw] cursor-pointer ${
                      currentStep === step.number
                        ? "font-semibold"
                        : "text-gray-600"
                    }`}
                    onClick={() => setCurrentStep(step.number)}
                  >
                    {step.label}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="h-[10vh] w-[0.2vw] bg-black my-[1vw]"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col col-span-5 bg-white w-full h-[75vh] rounded-[1vw] shadow-xl relative">
            <div className="flex flex-col justify-between h-full mx-auto p-[1vw]">
              {/* Header Banner with Logo + Company Name */}
              {/* <div className="relative">
                <img className="w-full rounded-t-[1vw]" src={backImg} alt="Back Image" />

               
                <div className="absolute -bottom-[-1vw] left-[2vw] flex items-center gap-4">
                 
                  <div
                    onClick={() => cDetails.company_logo && setIsModalOpen(true)}
                    className="relative w-[8vw] h-[8vw] rounded-full border-4 border-white bg-white shadow-md overflow-hidden flex items-center justify-center cursor-pointer"
                  >
                    {cDetails?.company_logo ? (
                      <img
                        src={cDetails.company_logo}
                        alt="Company Logo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-bold text-sm text-center">Pay-Roll</span>
                    )}
                  </div>

                 
                  <div className="flex flex-col">
                    <span className="text-[1.5vw] font-bold text-gray-900">
                      {cDetails.company_name || "-"}
                    </span>
                  </div>
                </div>
              </div> */}
              <div className="relative">
                {/* Background Banner */}
                <img
                  className="w-full rounded-t-[1vw] object-cover"
                  src={backImg}
                  alt="Back Image"
                />

                {/* Logo + Name Joined Container */}
                <div className="absolute bottom-[1vw] left-[2vw] flex items-center transition-transform duration-300 hover:-translate-y-[0.3vw]">
                  {/* Circular Logo */}
                  {/* <div
                    onClick={() =>
                      cDetails.company_logo && setIsModalOpen(true)
                    }
                    className="w-[8vw] h-[8vw] rounded-full bg-white border-3 border-white shadow-lg overflow-hidden cursor-pointer flex items-center justify-center z-10"
                  >
                    {cDetails?.company_logo ? (
                      <img
                        src={cDetails.company_logo}
                        alt="Company Logo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-bold text-[1vw] text-gray-600">
                        Pay-Roll
                      </span>
                    )}
                  </div> */}
                      <div
      onClick={handleClick}
      className="w-[8vw] h-[8vw] rounded-full bg-white border-3 border-white shadow-lg overflow-hidden cursor-pointer flex items-center justify-center z-10"
    >
      <img
        src={logoSrc}
        alt="Company Logo"
        className="w-full h-full object-cover"
        onError={() => setImgError(true)} // If image fails to load → fallback to default
      />
    </div>

                  {/* Company Name Box (visually joined to logo) */}
                  <div className="-ml-[2vw] pl-[3vw] pr-[2vw] py-[1vw] bg-white backdrop-blur-md opacity-80 border border-gray-200 shadow-lg rounded-r-full flex flex-col justify-center">
                    <span className="text-[1.4vw] font-bold text-gray-900 leading-none">
                      {cDetails.company_name || "-"}
                    </span>
                  </div>
                </div>
              </div>
              {/* Info message at bottom-left */}
            <div className="absolute bottom-[1vw] left-[1vw] text-[0.75vw] text-red-500">
              * To update your information or request changes, please contact the administrator
            </div>
              {/* Step Component */}
              <div className="mt-[1vw]  flex-1">{renderStepComponent()}</div>

              {/* Step Navigation Buttons */}
              <div className="flex justify-end gap-2 mt-4 ">
                {currentStep > 1 && (
                  <Button onClick={() => setCurrentStep((prev) => prev - 1)}>
                    Previous
                  </Button>
                )}
                {currentStep < steps.length && (
                  <Button
                    type="primary"
                    onClick={() => setCurrentStep((prev) => prev + 1)}
                  >
                    Next
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal for viewing image */}
        <Modal
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          footer={null}
          centered
          closable={false}
          // bodyStyle={{ padding: 0, position: "relative" }}
        >
          {cDetails?.company_logo && (
            <>
              <img
                src={cDetails.company_logo}
                alt="Company Logo"
                className="w-full h-auto object-contain"
              />
            </>
          )}
        </Modal>
      </div>
    </>
  );
}
