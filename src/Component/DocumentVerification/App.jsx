import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { IndexMaster } from "./Component/Master/IndexMaster";
import { Index } from "./Component/Index";
import { LoginProvider } from "./Context/LoginContext";
import Login from "./Component/Login/Login";
import { Bounce, ToastContainer } from "react-toastify";
import IndexUm from "./Component/UserManagement/IndexUm";
import IndexPayRoll from "./Component/PayRoll/IndexPayRoll";
import PendingApproval from "./Component/DocumentVerification/PendingApproval";
import ClientVerification from "./Component/DocumentVerification/ClientVerification";
import IndexAttendance from "./Component/Attendance/IndexAttendance";

function App() {
  const [selectedModule, setSelectedModule] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [authtoken, setAuthtoken] = useState(sessionStorage.getItem("token"));

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const LoginId = sessionStorage.getItem("LoginUserId");
    if (token) {
      setAuthtoken(token);
    }
    if (LoginId?.startsWith("PRO")) {
      setSelectedModule(2);
    } else {
      setSelectedModule(2);
    }
  }, [sessionStorage.getItem("token")]);

  const toggleSidebar = () => {
    setIsSidebarOpen((prevState) => !prevState);
    setAnimate(true);
    setTimeout(() => {
      setAnimate(false);
    }, 2000);
  };

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={true}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />

      {authtoken && (
        <Index
          selectedModule={selectedModule}
          setSelectedModule={setSelectedModule}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      )}

      {/* ✅ All routes inside a single Routes */}
      <div className={authtoken ? "mt-[1vw] px-[2vw]" : ""}>
        {authtoken && (
          <div className="bg-[#FFFFFF4D] dark:bg-[#ffffff3d] w-full px-[3vw] rounded-2xl shadow-md h-[86vh]">
            <Routes>
              {/* Public Routes */}
              <Route path="/pendingapproval" element={<PendingApproval />} />
              <Route
                path="/clientverification/:id"
                element={<ClientVerification />}
              />

              {/* Protected Routes */}
              <Route path="/master" element={<IndexMaster />} />
              <Route
                path="/attendance"
                element={
                  <div className="text-[1.25vw] font-bold text-[#4d4d4d]">
                    <IndexAttendance />
                  </div>
                }
              />
              <Route path="/payroll" element={<IndexPayRoll />} />
              <Route path="/employee" element={<IndexUm />} />
              <Route
                path="/reports"
                element={
                  <div className="text-[1.25vw] font-bold text-[#4d4d4d]">
                    Reports
                  </div>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/employee" replace />} />
            </Routes>
          </div>
        )}

        {!authtoken && (
          <Routes>
            <Route
              path="/client/:clientid"
              element={
                <LoginProvider>
                  <Login
                    setAuthtoken={setAuthtoken}
                    setSelectedModule={setSelectedModule}
                  />
                </LoginProvider>
              }
            />
            <Route
              path="/employee"
              element={
                <LoginProvider>
                  <Login
                    setAuthtoken={setAuthtoken}
                    setSelectedModule={setSelectedModule}
                  />
                </LoginProvider>
              }
            />
            {/* Fallback for non-auth users */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </div>
    </>
  );
}

export default App;

// import { Routes, Route } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { IndexMaster } from "./Component/Master/IndexMaster";
// import { Index } from "./Component/Index";
// import { LoginProvider } from "./Context/LoginContext";
// import Login from "./Component/Login/Login";
// import { Bounce, ToastContainer } from "react-toastify";
// import IndexUm from "./Component/UserManagement/IndexUm";
// import IndexPayRoll from "./Component/PayRoll/IndexPayRoll";
// // import ThemeToggle from "./Component/Common/Theme/ThemeToggle";

// import PendingApproval from "./Component/DocumentVerification/PendingApproval"
// import ClientVerification from "./Component/DocumentVerification/ClientVerification"

// function App() {
//   const [selectedModule, setSelectedModule] = useState(1);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const [authtoken, setAuthtoken] = useState(sessionStorage.getItem("token"));

//   useEffect(() => {
//     const token = sessionStorage.getItem("token");
//     const LoginId = sessionStorage.getItem("LoginUserId");
//     if (token) {
//       setAuthtoken(token);
//     }
//     if (LoginId?.startsWith("PRO")) {
//       setSelectedModule(2);
//     } else {
//       setSelectedModule(2);
//     }
//   }, [sessionStorage.getItem("token")]);

//   const toggleSidebar = () => {
//     setIsSidebarOpen((prevState) => !prevState);
//     setAnimate(true);
//     setTimeout(() => {
//       setAnimate(false);
//     }, 2000);
//   };

//   return (
//     <>
//     <Routes>

//         <Route path="/pendingapproval" element={<PendingApproval />} />
//         <Route path="/clientverification/:id" element={<ClientVerification />} />
//     </Routes>
//       <ToastContainer
//         position="top-center"
//         autoClose={2000}
//         hideProgressBar={true}
//         newestOnTop={true}
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//         theme="dark"
//         transition={Bounce}
//       />
//       {authtoken ? (
//         <>
//           <Index
//             selectedModule={selectedModule}
//             setSelectedModule={setSelectedModule}
//             isSidebarOpen={isSidebarOpen}
//             setIsSidebarOpen={setIsSidebarOpen}
//           />
//           {/* Page content container */}
//           <div className="mt-[1vw] px-[2vw]">
//             <div className=" bg-[#FFFFFF4D] dark:bg-[#ffffff3d] w-full px-[3vw] rounded-2xl shadow-md h-[86vh]">
//               <Routes>
//                 <Route path="/master" element={<IndexMaster />} />
//                 <Route
//                   path="/attendance"
//                   element={
//                     <div className="text-[1.25vw] font-bold text-[#4d4d4d] ">
//                       Attendance
//                     </div>
//                   }
//                 />
//                 <Route
//                   path="/payroll"
//                   element={
//                   <IndexPayRoll />
//                   }
//                 />
//                 <Route path="/employee" element={<IndexUm />} />
//                 <Route
//                   path="/reports"
//                   element={
//                     <div className="text-[1.25vw] font-bold text-[#4d4d4d] ">
//                       Reports
//                     </div>
//                   }
//                 />
//               </Routes>
//             </div>
//           </div>
//         </>
//       ) : (
//         <Routes>
//           {/* <Route
//             path="/client"
//             element={
//               <LoginProvider>
//                 <Login
//                   setAuthtoken={setAuthtoken}
//                   setSelectedModule={setSelectedModule}
//                 />
//               </LoginProvider>
//             }
//           /> */}
//           <Route
//             path="/employee"
//             element={
//               <LoginProvider>
//                 <Login
//                   setAuthtoken={setAuthtoken}
//                   setSelectedModule={setSelectedModule}
//                 />
//               </LoginProvider>
//             }
//           />
//           <Route
//             path="/"
//             element={
//               <LoginProvider>
//                 <Login
//                   setAuthtoken={setAuthtoken}
//                   setSelectedModule={setSelectedModule}
//                 />
//               </LoginProvider>
//             }
//           />
//         </Routes>
//       )}
//     </>
//   );
// }

// export default App;
