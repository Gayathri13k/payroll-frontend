import React, { useState, useEffect } from "react";
import { ConfigProvider, Table } from "antd";
import dayjs from "dayjs";
import axios from "axios";
import { getEsiPf } from "../../../API/Master/ESIPF";
import { BiSearchAlt } from "react-icons/bi";
import { HiOutlinePlusSm } from "react-icons/hi";
import { useUserContext } from "../../../Context/UserContext";
import PfEsiForm from "./AddEsiPf";
import Modal from "../../Common/Modal/Modal";

export default function EsiPfList() {
  const [esiPfData, setEsiPfData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [openModal, setOpenModal] = useState(false);

  const {
    action,
    setAction,
    empId,
    setEmpId,
    empData,
    setEmpData,
    headerTab,
    setHeaderTab,
  } = useUserContext();

  const fetchEsiPfData = async () => {
    setLoading(true);
    try {
      const response = await getEsiPf();
      setEsiPfData(
        response
        // Array.isArray(response.data) ? response.data : [response.data]
      );
    } catch (error) {
      console.error("Error fetching ESI/PF data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEsiPfData();
  }, []);

  const closeModal = () => {
    setOpenModal(false);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  const columns = [
    {
      title: <span className="text-[1vw] font-semibold">ID</span>,
      dataIndex: "id_esi_pf",
      key: "id_esi_pf",
      align: "center",
      width: "12vw",
      render: (text) => <div className="text-[0.85vw]">{text}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">PF Salary Limit</span>,
      dataIndex: "pf_salary_lmt",
      key: "pf_salary_lmt",
      align: "center",
      width: "12vw",
      render: (text) => <div className="text-[0.85vw]">₹{text}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">PF %</span>,
      dataIndex: "pf_percentage",
      key: "pf_percentage",
      align: "center",
      width: "8vw",
      render: (text) => <div className="text-[0.85vw]">{text}%</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">ESI Salary Limit</span>,
      dataIndex: "esi_salary_lmt",
      key: "esi_salary_lmt",
      align: "center",
      width: "12vw",
      render: (text) => <div className="text-[0.85vw]">₹{text}</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">ESI % (Employee)</span>,
      dataIndex: "esi_percentage_employee",
      key: "esi_percentage_employee",
      align: "center",
      width: "12vw",
      render: (text) => <div className="text-[0.85vw]">{text}%</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">ESI % (Employer)</span>,
      dataIndex: "esi_percentage_employer",
      key: "esi_percentage_employer",
      align: "center",
      width: "12vw",
      render: (text) => <div className="text-[0.85vw]">{text}%</div>,
    },
    {
      title: <span className="text-[1vw] font-semibold">Effective Date</span>,
      dataIndex: "effective_date",
      key: "effective_date",
      align: "center",
      width: "14vw",
      render: (text) => (
        <div className="text-[0.85vw]">{dayjs(text).format("DD-MM-YYYY")}</div>
      ),
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between">
        <div className=" relative flex items-center">
          <BiSearchAlt
            className="absolute left-[0.8vw] top-[50%] transform -translate-y-1/2"
            size={"1vw"}
            color="#4d4d4d"
          />

          <input
            type="text"
            onKeyPress={(e) => {
              const regex = /^[a-zA-Z0-9\s_-]+$/; // Allow letters, numbers, spaces, underscore, dash
              if (!regex.test(e.key)) {
                e.preventDefault(); // Block the character
              }
            }}
            value={searchTerm}
            onChange={handleSearchChange}
            className="bg-white outline-none text-[0.9vw] pl-[3vw] pr-[3vw] w-[20vw] h-[2.25vw] border-[0.1vw] border-[#dddddd] rounded-[2vw] shadow-md"
            placeholder="Search anything..."
          />
        </div>
        <div>
          <button
            onClick={() => {
              setAction("add");
              setOpenModal(true);
            }}
            type="button"
            className="bg-[#4C67ED] dark:bg-[#49d6d6] dark:hover:bg-[#00FFFF] hover:bg-[#3b50c2] cursor-pointer border dark:border-[#49d6d6] border-[#4C67ED] shadow-md shadow-[#c4c0c0] dark:shadow-none flex px-[0.2vw] h-[2.25vw] w-[9vw] justify-center gap-[0.5vw] items-center rounded-[0.7vw] transition-colors duration-200  text-white dark:text-[#4d4d4d] "
          >
            <HiOutlinePlusSm size={"1.3vw"} />
            <span className="font-bold text-[0.9vw]">Add ESI</span>
          </button>
        </div>
      </div>
      <ConfigProvider
        theme={{
          components: {
            Table: {
              rowHoverBg: "rgb(255, 255, 255, 0)",
              rowSelectedBg: "rgb(255, 255, 255, 0)",
              rowSelectedHoverBg: "rgb(255, 255, 255, 0)",
              borderRadius: "2vw",
              shadowHover: "0 0.5vw 1vw rgba(0, 0, 0, 0.15)",
            },
          },
        }}
      >
        <Table
          // rowKey="leave_id"
          loading={loading}
          style={{ height: "68vh", width: "100%" }}
          columns={columns}
          pagination={false}
          dataSource={esiPfData}
          rowClassName={(record, index) => `custom-row-${index}`}
        />
      </ConfigProvider>

    
        <PfEsiForm 
         openModal={openModal}
          setOpenModal={setOpenModal}/>
      
    </>
  );
}
