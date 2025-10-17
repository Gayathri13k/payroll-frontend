import React, { useState } from "react";
import CompanySetup from "./CompanySetup/CompanySetup";
import Roles from "./Roles/Roles";
import TaxSetupForm from "./Tax&CurrencySetup/TaxSetup";
import { CurrencySetup } from "./Tax&CurrencySetup/CurrencySetup";
import { ThemeToggle } from "../Common/Theme/ThemeToggle";
import EsiPfList from "./EsiPf/EsiPfList";
import ConfigureSetup from "./ConfigureSetup/ConfigureSetup";
import Indexsalary from "./Salary Componets/Indexsalary";

// import {ThemeSetup} from "../Common/Theme/ThemeToggle";

export const IndexMaster = () => {
  const [activeMasterTab, setActiveMasterTab] = useState("Company Setup");

  const renderContent = () => {
    switch (activeMasterTab) {
      case "Company Setup":
        return <CompanySetup />;
      case "Tax setup":
        return <TaxSetupForm />;
      case "Currency Setup":
        return <CurrencySetup />;

      case "Theme Setup":
        return (
          <div>
            <ThemeToggle />
            {/* <ThemeSetup /> */}
          </div>
        );
      case "Roles Setup":
        return (
          <div>
            <Roles />
          </div>
        );
        case "ESI & PF":
        return (
          <>
            <EsiPfList />
          </>
        );
      case "Notification Setup":
        return <div>Notification Setup Content Goes Here</div>;
      case "Date/time Setup":
        return <div>Date/time Setup Content Goes Here</div>;
      case "ConfigureSetup":
         return (
          <>
            <ConfigureSetup />
          </>
        );
      // case "Indexsalary":
      //    return (
      //     <>
      //       <Indexsalary />
      //     </>
      //   );
      default:
        return <CompanySetup />;
    }
  };

  return (
    <div>
      <div className="flex flex-col my-[1vw]">
        <div className="flex gap-x-[2vw] ml-[-1vw] border-b border-gray-200 dark:border-gray-700 pb-[0.5vw]">
          <div>
            <h1
              className={`cursor-pointer ml-[1vw] text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "Company Setup"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("Company Setup")}
            >
              Company Setup
            </h1>
          </div>
          <div>
            <h1
              className={`cursor-pointer text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "Tax setup"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("Tax setup")}
            >
              Tax setup
            </h1>
          </div>
            <div>
            <h1
              className={`cursor-pointer text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "ESI & PF"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("ESI & PF")}
            >
              ESI & PF
            </h1>
          </div>
          <div>
            <h1
              className={`cursor-pointer text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "Currency Setup"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("Currency Setup")}
            >
              Currency Setup
            </h1>
          </div>
          <div>
            <h1
              className={`cursor-pointer text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "Theme Setup"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("Theme Setup")}
            >
              Theme Setup
            </h1>
          </div>
          <div>
            <h1
              className={`cursor-pointer text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "Roles Setup"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("Roles Setup")}
            >
              Roles Setup
            </h1>
          </div>
          <div>
            <h1
              className={`cursor-pointer text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "Notification Setup"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("Notification Setup")}
            >
              Notification Setup
            </h1>
          </div>
          <div>
            <h1
              className={`cursor-pointer text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "Date/time Setup"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("Date/time Setup")}
            >
              Date/time Setup
            </h1>
          </div>
          <div>
            <h1
              className={`cursor-pointer text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "ConfigureSetup"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("ConfigureSetup")}
            >
              Configure Setup
            </h1>
          </div>
          {/* <div>
            <h1
              className={`cursor-pointer text-[1.1vw] py-[0.5vw] ${
                activeMasterTab === "Indexsalary"
                  ? "border-b-[0.2vw] font-bold border-[#000000] dark:border-white dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              onClick={() => setActiveMasterTab("Indexsalary")}
            >
              SalaryComponents
            </h1>
          </div> */}
        </div>
      </div>

      {/* Render content based on active tab */}
      {renderContent()}
    </div>
  );
};
