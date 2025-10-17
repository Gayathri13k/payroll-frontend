// // ExportButton.js

// import React from "react";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import ExportIcon from "../../../assets/SVG/ExportIcon";
// const ExportButton = ({ dataArray }) => {
//   const exportToExcel = () => {
//     console.log(dataArray,"dataarrardataarray")
//     if (dataArray?.length <= 0) {
//       alert("No data to export!");
//       return;
//     }

//     const workbook = XLSX?.utils?.book_new();
//     const worksheet = XLSX?.utils?.json_to_sheet(dataArray);
//     XLSX?.utils?.book_append_sheet(workbook, worksheet, "Sheet 1");

//     const excelBuffer = XLSX.write(workbook, {
//       bookType: "xlsx",
//       type: "array",
//     });
//     const excelBlob = new Blob([excelBuffer], {
//       type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
//     });
//     saveAs(excelBlob, "exported_data.xlsx");
//   };

//   return (
//     <button
//        className="bg-[#ffffff] border border-[#ebebeb] shadow-md flex px-[0.75vw] h-[2.25vw] w-[9vw] 
//                  justify-center gap-[0.5vw] items-center rounded-[0.6vw] 
//                   outline-[2px] outline-transparent
//                  hover:outline-[#4096ff] cursor-pointer transition-all duration-200"
//       onClick={exportToExcel}
//     >
//       <ExportIcon size={"1vw"} color="#4d4d4d" />
//                   <span className="font-bold text-[#4d4d4d] text-[0.9vw]">
//                     Export
//                   </span>
//     </button>
//   );
// };

// export default ExportButton;



// ExportButton.js
import React from "react";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import ExportIcon from "../../../assets/SVG/ExportIcon";

const ExportButton = ({ dataArray }) => {
  const exportToExcel = async () => {
    console.log(dataArray, "dataArray");

    if (!dataArray || dataArray.length === 0) {
      alert("No data to export!");
      return;
    }

    // Create a new workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Exported Data");

    // ✅ Get column headers dynamically from object keys
    const columns = Object.keys(dataArray[0]).map((key) => ({
      header: key.charAt(0).toUpperCase() + key.slice(1), // capitalize header
      key: key,
      width: 25, // default column width
    }));

    worksheet.columns = columns;

    // ✅ Add rows from data
    worksheet.addRows(dataArray);

    // ✅ Style header row
    const headerRow = worksheet.getRow(1);
    headerRow.font = { bold: true, color: { argb: "FFFFFFFF" } };
    headerRow.alignment = { vertical: "middle", horizontal: "center" };
    headerRow.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF0070C0" }, // blue background
    };
    headerRow.height = 20;

    // ✅ Auto-align all data rows
    worksheet.eachRow((row, rowNumber) => {
      row.alignment = { vertical: "middle", horizontal: "center" };
      if (rowNumber !== 1) {
        row.font = { color: { argb: "FF000000" } };
      }
    });

    // ✅ Generate buffer and trigger download
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(blob, "exported_data.xlsx");
  };

  return (
    <button
      className="bg-[#ffffff] border border-[#ebebeb] shadow-md flex px-[0.75vw] h-[2.25vw] w-[9vw] 
                 justify-center gap-[0.5vw] items-center rounded-[0.6vw] 
                 outline-[2px] outline-transparent
                 hover:outline-[#4096ff] cursor-pointer transition-all duration-200"
      onClick={exportToExcel}
    >
      <ExportIcon size={"1vw"} color="#4d4d4d" />
      <span className="font-bold text-[#4d4d4d] text-[0.9vw]">
        Export
      </span>
    </button>
  );
};

export default ExportButton;
