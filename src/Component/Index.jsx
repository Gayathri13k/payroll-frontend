// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../App.css";
// import PopUpModal from "./Profile/PopUpModal";
// import Profile from "./Profile/Profile";
// import { useTheme } from "../Context/ThemeContext";
// import { FaUserCircle } from "react-icons/fa";

// const tabs = [
//   { id: 1, name: "Master", path: "/master" },
//   { id: 2, name: "Employee", path: "/employee" }, // 👈 New Employee tab
//   { id: 3, name: "Attendance", path: "/attendance" },
//   { id: 4, name: "Payroll", path: "/payroll" },
//   { id: 5, name: "Reports", path: "/reports" },
// ];

// export const Index = ({
//   selectedModule,
//   setSelectedModule,
//   isSidebarOpen,
//   setIsSidebarOpen,
// }) => {
//   const navigate = useNavigate();
//   const [isProfileOpen, setIsProfileIsOpen] = useState(false);

//   const openProfilePopUp = () => {
//     setIsProfileIsOpen(true);
//   };

//   const closeProfilePopUp = () => {
//     setIsProfileIsOpen(false);
//   };

//   useEffect(() => {
//     const selectedTab = tabs.find((tab) => tab.id === selectedModule);
//     if (selectedTab) {
//       navigate(selectedTab.path);
//     }
//   }, [selectedModule, navigate]);

//   const { isDark } = useTheme();

//   return (
//     <div className="px-[2vw] pt-[1vw] w-screen">
//       <div className="h-[3.4vw] bg-[#FFFFFF4D] dark:bg-[#4d4d4d] rounded-full w-full shadow-md flex items-center">
//         <div className="w-full flex flex-row items-center gap-[1vw] justify-between px-[2vw]">
//           <div className="text-[1.5vw] font-extrabold text-black dark:text-white">
//             E-Payroll
//           </div>

//           <div className="flex gap-[2vw] items-center">
//             {tabs.map((tab) => (
//               <button
//                 key={tab.id}
//                 className={`flex items-center justify-center px-[1.5vw] h-[3vw] rounded-full transition-transform duration-300 ${
//                   selectedModule === tab.id
//                     ? "bg-[#4d4d4d] dark:bg-[#49d6d6] text-white dark:text-black"
//                     : "bg-transparent text-black dark:text-white hover:scale-110"
//                 }`}
//                 onClick={() => setSelectedModule(tab.id)}
//               >
//                 <span className="text-[0.95vw] font-semibold">{tab.name}</span>
//               </button>
//             ))}

//             {/* Profile Button */}
//             <div
//               className="bg-[#03246C80] dark:bg-[#49d6d6] w-[2.5vw] h-[2.5vw] rounded-full flex items-center justify-center hover:scale-125 shadow-slate-400 cursor-pointer transition-all duration-300"
//               onClick={openProfilePopUp}
//             >
//               <FaUserCircle className="text-white dark:text-black text-[1.5vw]" />
//             </div>
//           </div>
//         </div>
//       </div>

//       <PopUpModal
//         className="border border-[#1f487c] h-[100%] border-b-8 border-r-8 border-b-[#1f487c] border-r-[#1f487c] rounded-md dark:border-gray-500"
//         show={isProfileOpen}
//         closeicon={false}
//         onClose={closeProfilePopUp}
//         module={"profile"}
//       >
//         <Profile />
//       </PopUpModal>
//     </div>
//   );
// };



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaClipboardList,
  FaCogs,
  FaFileAlt,
  FaMoneyCheckAlt,
  FaUserCircle,
} from "react-icons/fa";
import "../App.css";
import PopUpModal from "./Profile/PopUpModal";
import Profile from "./Profile/Profile";
import { Tooltip } from "antd";
import { useTheme } from "../Context/ThemeContext";
import { FaPeopleGroup } from "react-icons/fa6";

const tabs = [
  { id: 1, name: "Master", path: "/master", icon: <FaCogs /> },
  { id: 2, name: "Employee", path: "/employee", icon: <FaPeopleGroup /> },
  { id: 3, name: "Attendance", path: "/attendance", icon: <FaClipboardList /> },
  { id: 4, name: "Payroll", path: "/payroll", icon: <FaMoneyCheckAlt /> },
  { id: 5, name: "Reports", path: "/reports", icon: <FaFileAlt /> },
];

export const Index = ({
  selectedModule,
  setSelectedModule,
  isSidebarOpen,
  setIsSidebarOpen,
}) => {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileIsOpen] = useState(false);
  const [tabName, setTabName] = useState();

  const openProfilePopUp = () => {
    setIsProfileIsOpen(true);
  };

  const closeProfilePopUp = () => {
    setIsProfileIsOpen(false);
  };

  useEffect(() => {
    const selectedTab = tabs.find((tab) => tab.id === selectedModule);
    if (selectedTab) {
      navigate(selectedTab.path);
      setTabName(selectedTab?.name);
    }
  }, [selectedModule, navigate]);

  const {
    isDark,
    setIsDark,
    selectedLightIndex,
    setSelectedLightIndex,
    selectedDarkIndex,
    setSelectedDarkIndex,
    lightCombos,
    darkCombos,
  } = useTheme();

  return (
    <div className="px-[2vw] pt-[1vw] w-screen">
      <div className="h-[3.4vw] bg-[#FFFFFF4D] dark:bg-[#4d4d4d] rounded-full w-full shadow-md flex items-center">
        <div className="w-full flex flex-row items-center gap-[1vw] justify-between px-[2vw]">
          <div className="text-[1.5vw] font-extrabold text-black dark:text-white">
            E-Payroll - <span>{tabName}</span>
          </div>

          <div className="flex gap-[2vw] items-center">
            {tabs.map((tab) => (
              <Tooltip
                key={tab.id}
                title={tab.name}
                arrow={false}
                placement="bottom"
                overlayInnerProps={{
                  backgroundColor:
                    selectedModule === tab.id
                      ? isDark
                        ? "#4d4d4d"
                        : "#FFF"
                      : isDark
                      ? "#49d6d6"
                      : "#4d4d4d",

                  color:
                    selectedModule === tab.id
                      ? isDark
                        ? "#49d6d6"
                        : "#4d4d4d"
                      : isDark
                      ? "#4d4d4d"
                      : "#FFF",

                  fontSize: "0.9vw",
                  borderRadius: "0.3vw",
                }}
              >
                <button
                  className={`flex items-center justify-center w-[3vw] h-[3vw] rounded-full transition-transform duration-300 ${
                    selectedModule === tab.id
                      ? "bg-[#4d4d4d] dark:bg-[#49d6d6] text-white dark:text-black"
                      : "bg-transparent text-black dark:text-white hover:scale-125"
                  }`}
                  onClick={() => setSelectedModule(tab.id)}
                >
                  <span className="text-[2vw]">
                    {
                      {
                        1: <FaCogs />,
                        2: <FaPeopleGroup  />,
                        3: <FaClipboardList />,
                        4: <FaMoneyCheckAlt />,   
                        5: <FaFileAlt />,                       
                      }[tab.id]
                    }
                  </span>
                </button>
              </Tooltip>
            ))}

            {/* Profile Icon with Tooltip */}
            <Tooltip
              title="Profile"
              placement="bottom"
              arrow={false}
              overlayInnerProps={{
                backgroundColor: isDark ? "#4d4d4d" : "#FFF",
                color: isDark ? "#49d6d6" : "#4d4d4d",
                fontSize: "0.9vw",
                borderRadius: "0.3vw",
              }}
            >
              <div
                className="bg-[#03246C80] dark:bg-[#49d6d6] w-[2.5vw] h-[2.5vw] rounded-full flex items-center justify-center hover:scale-125 shadow-slate-400 cursor-pointer transition-all duration-300"
                onClick={openProfilePopUp}
              >
                <FaUserCircle className="text-white dark:text-black text-[1.5vw]" />
              </div>
            </Tooltip>
          </div>
        </div>
      </div>

      <PopUpModal
        className="border border-[#1f487c] h-[100%] border-b-8 border-r-8 border-b-[#1f487c] border-r-[#1f487c] rounded-md dark:border-gray-500"
        show={isProfileOpen}
        closeicon={false}
        onClose={closeProfilePopUp}
        module={"profile"}
      >
        <Profile  />
      </PopUpModal>
    </div>
    
  );
};
