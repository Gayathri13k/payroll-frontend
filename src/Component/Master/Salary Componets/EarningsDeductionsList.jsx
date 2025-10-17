import React, { useState } from "react";
import { Table, ConfigProvider, Tooltip, Switch } from "antd";
import { MdEdit, MdDelete } from "react-icons/md";

export const EarningsDeductionsList = ({ tabName }) => {
const [openRow, setOpenRow] = useState(null); 
  const [data, setData] = useState(() => {
    if (tabName === "Earnings") {
      return [
        {
          id: 1,
          name: "Basic Pay",
          earningType: "Fixed",
          calcType: "Percentage",
          epf: "Yes",
          esi: "Yes",
          status: true,
        },
        {
          id: 2,
          name: "HRA",
          earningType: "Allowance",
          calcType: "Fixed Amount",
          epf: "No",
          esi: "Yes",
          status: true,
        },
        {
          id: 3,
          name: "Bonus",
          earningType: "Variable",
          calcType: "Fixed Amount",
          epf: "No",
          esi: "No",
          status: false,
        },
      ];
    } else {
      return [
        {
          id: 1,
          name: "PF",
          deductionType: "Employee Contribution",
          frequency: "Monthly",
          status: true,
        },
        {
          id: 2,
          name: "ESI",
          deductionType: "Statutory Deduction",
          frequency: "Monthly",
          status: true,
        },
        {
          id: 3,
          name: "TDS",
          deductionType: "Tax Deduction",
          frequency: "Monthly",
          status: false,
        },
      ];
    }
  });

  // Handle toggle
  const handleToggle = (id) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };
    const getStatusClasses = (status) => {
    switch (status) {
      case "Hold":
        return "bg-[#FFEAA5] text-[#FF9D00] border-[#FF9D00]";
      case "Active":
        return "bg-[#ECFDF3] text-[#34AE2A] border-[#34AE2A]]";
      case "InActive":
        return "bg-[#FDECEC] text-[#E52A2A] border-[#E52A2A]";
      case "Inactive":
        return "bg-[#FDECEC] text-[#E52A2A] border-[#E52A2A]";
      default:
        return "bg-[#dedfe3] text-[#3e4243] border-[#3e4243]";
    }
  };

  const commonFont = "text-[0.85vw]";
  const headerFont = "text-[1vw] font-semibold";

  // Define columns dynamically
  const columns =
    tabName === "Earnings"
      ? [
          {
            title: <span className={headerFont}>Name</span>,
            dataIndex: "name",
            key: "name",
            render: (text) => (
              <Tooltip title={text}>
                <span className={commonFont}>{text}</span>
              </Tooltip>
            ),
          },
          {
            title: <span className={headerFont}>Earning Type</span>,
            dataIndex: "earningType",
            key: "earningType",
            render: (text) => (
              <span className={commonFont}>{text}</span>
            ),
          },
          {
            title: <span className={headerFont}>Calculation Type</span>,
            dataIndex: "calcType",
            key: "calcType",
            render: (text) => (
              <span className={commonFont}>{text}</span>
            ),
          },
          {
            title: <span className={headerFont}>Consider for EPF</span>,
            dataIndex: "epf",
            key: "epf",
            align: "center",
            render: (text) => <span className={commonFont}>{text}</span>,
          },
          {
            title: <span className={headerFont}>Consider for ESI</span>,
            dataIndex: "esi",
            key: "esi",
            align: "center",
            render: (text) => <span className={commonFont}>{text}</span>,
          },
          {
            title: <span className={headerFont}>Status</span>,
            key: "status",
            align: "center",
            render: (row) => (
              <Switch
                size="small"
                checked={row.status}
                onChange={() => handleToggle(row.id)}
              />
            ),
          },
          {
            title: <span className={headerFont}>Action</span>,
            key: "action",
            align: "center",
            render: () => (
              <div className="flex justify-center gap-[0.8vw]">
                <MdEdit
                  size="1vw"
                  className="cursor-pointer text-[#4C67ED] hover:text-[#2b46b1]"
                />
                <MdDelete
                  size="1vw"
                  className="cursor-pointer text-red-500 hover:text-red-600"
                />
              </div>
            ),
          },
        ]
      : [
          {
            title: <span className={headerFont}>Name</span>,
            dataIndex: "name",
            key: "name",
            render: (text) => (
              <Tooltip title={text}>
                <span className={commonFont}>{text}</span>
              </Tooltip>
            ),
          },
          {
            title: <span className={headerFont}>Deduction Type</span>,
            dataIndex: "deductionType",
            key: "deductionType",
            render: (text) => <span className={commonFont}>{text}</span>,
          },
          {
            title: <span className={headerFont}>Frequency</span>,
            dataIndex: "frequency",
            key: "frequency",
            render: (text) => <span className={commonFont}>{text}</span>,
          },
{
  title: <span className="text-[1vw] font-semibold">Status</span>,
  align: "center",
  width: "6vw",
  render: (row, index) => {
    const isOpen = openRow === index; // Only open if this row is active

    const handleToggle = () => {
      setOpenRow(isOpen ? null : index); // Toggle open/close for this row
    };

    return (
      <div className="relative flex justify-center items-center text-[0.85vw]">
        <button
          type="button"
          onClick={handleToggle}
          className="cursor-pointer flex items-center justify-center text-[0.85vw] font-medium border-[0.1vw] rounded-full w-[5vw] gap-x-[0.7vw] py-[0.1vw] text-[#4d4d4d] border-[#d1d5db] bg-white hover:bg-gray-50"
        >
          <span>Active</span>
        </button>

        {isOpen && (
          <div className="absolute top-[2.2vw] w-[7vw] bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-10">
            <div className="py-1">
              {["Active", "Inactive", "Hold"].map((status) => (
                <button
                  key={status}
                  className="block w-full text-left px-4 py-2 text-[0.85vw] text-gray-700 hover:bg-gray-100"
                  onClick={() => {
                    // You can also update row status here if needed
                    console.log(`Clicked ${status} for row ${index}`);
                    setOpenRow(null); // Close after selection
                  }}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  },
}
,
          // {
          //   title: <span className={headerFont}>Status</span>,
          //   key: "status",
          //   align: "center",
          //   render: (row) => (
          //     <Switch
          //       size="small"
          //       checked={row.status}
          //       onChange={() => handleToggle(row.id)}
          //     />
          //   ),
          // },
          {
            title: <span className={headerFont}>Action</span>,
            key: "action",
            align: "center",
            render: () => (
              <div className="flex justify-center gap-[0.8vw]">
                <MdEdit
                  size="1vw"
                  className="cursor-pointer text-[#4C67ED] hover:text-[#2b46b1]"
                />
                <MdDelete
                  size="1vw"
                  className="cursor-pointer text-red-500 hover:text-red-600"
                />
              </div>
            ),
          },
        ];

  return (
    <div className="mt-[0.5vw]">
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
          rowKey="id"
          columns={columns}
          dataSource={data}
          pagination={false}
          bordered={false}
          style={{ width: "100%", height: "auto" }}
        />
      </ConfigProvider>
    </div>
  );
};
