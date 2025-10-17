import React from "react";
import logo from "../../assets/user.png";
import dayjs from "dayjs";

const PaySlip = ({ viewedSlip }) => {
  console.log(viewedSlip, "viviviv");
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const month = months?.[viewedSlip?.month - 1];
  const totalEarnings =
    Number(viewedSlip?.basic_salary) +
    Number(viewedSlip?.da) +
    Number(viewedSlip?.hra) +
    Number(viewedSlip?.over_time_amt) +
    Number(viewedSlip?.double_charge) +
    0 +
    0 +
    Number(viewedSlip?.other_allowances);
  const totalDeductions =
    Number(viewedSlip?.pf_employee) +
    0 +
    Number(viewedSlip?.tax_deduction) +
    Number(viewedSlip?.esi_employee) +
    Number(viewedSlip.lop) +
    0 +
    0;
  function numberToWords(amount) {
    const ones = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];

    const tens = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety",
    ];

    function convert(n) {
      if (n < 20) return ones[n];
      if (n < 100)
        return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
      if (n < 1000)
        return (
          ones[Math.floor(n / 100)] +
          " Hundred" +
          (n % 100 ? " and " + convert(n % 100) : "")
        );
      if (n < 1000000)
        return (
          convert(Math.floor(n / 1000)) +
          " Thousand" +
          (n % 1000 ? " " + convert(n % 1000) : "")
        );
      return "Number too large";
    }

    return amount === 0 ? "Zero" : convert(amount);
  }
  return (
    <div className="">
      <div className="flex w-full p-[1vw]">
        <div className="flex gap-[0.5vw] w-[60%]">
          <img 
            src={
              viewedSlip?.company_logo
                ? `${import.meta.env.VITE_API_IMAGE_URL}${
                    viewedSlip.company_logo
                  }`
                : "https://placehold.co/100x100/A5B4FC/ffffff?text=P"
            }
          alt="logo"
          className="w-[3vw]" 
          />
          <div className="text-[0.75vw]">
            <p> {viewedSlip.company_name}</p>
            <p>
              {viewedSlip?.address},{viewedSlip?.city},{viewedSlip?.state} {viewedSlip?.zip_code}
              {/* 22RQ+Q4Q, Kalapatti Main Rd, Indira Nagar, Civil Aerodrome Post,
              Coimbatore, Tamil Nadu 641014 */}
            </p>
          </div>
        </div>
        <div className="w-[40%] text-[0.75vw] flex flex-col place-items-end justify-end">
          <p>
            Payslip:{" "}
            <span className="font-extrabold">
              {month} {viewedSlip?.year}
            </span>
          </p>
          <p>Generated: {viewedSlip?.created_at}</p>
        </div>
      </div>
      <hr className="h-[0.15vw] bg-slate-400" />
      <div className="h-[calc(45vw-5.5vw)] overflow-y-auto">
        <div className="grid grid-cols-2 gap-[1vw] w-full p-[1vw]">
          <div className="border-[0.1vw] border-slate-300 rounded-[0.5vw] p-[1vw]">
            <p className="text-[#3875ef] text-[1vw] font-semibold">EMPLOYEE</p>
            <div className="grid grid-cols-2 w-full mt-[0.25vw]">
              <div className="flex flex-col gap-[0.25vw]">
                <div>
                  <p className="text-[0.75vw] font-semibold">Name</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip.first_name} {viewedSlip.last_name}
                  </p>
                </div>
                <div>
                  <p className="text-[0.75vw] font-semibold">Department</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip?.department}
                  </p>
                </div>
                <div>
                  <p className="text-[0.75vw] font-semibold">Location</p>
                  <p className="font-semibold text-[1vw] text-black">
                    Coimbatore
                  </p>
                </div>
                <div>
                  <p className="text-[0.75vw] font-semibold">Bank A/C</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip.bank_name} -{" "}
                    {viewedSlip.bank_account_number
                      ? viewedSlip.bank_account_number.replace(
                          /\d(?=\d{4})/g,
                          "*"
                        )
                      : ""}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-[0.25vw]">
                <div>
                  <p className="text-[0.75vw] font-semibold">Employee Id</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip?.employeeId}
                  </p>
                </div>
                <div>
                  <p className="text-[0.75vw] font-semibold">Designation</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip?.designation}
                  </p>
                </div>
                <div>
                  <p className="text-[0.75vw] font-semibold">Joining Date</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {dayjs(viewedSlip?.date_of_joining).format("DD MMM YY")}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-[0.1vw] border-slate-300 rounded-[0.5vw] p-[1vw]">
            <p className="text-[#3875ef] text-[1vw] font-semibold">
              PAYROLL METADATA
            </p>
            <div className="grid grid-cols-2 w-full mt-[0.25vw]">
              <div className="flex flex-col gap-[0.25vw]">
                <div>
                  <p className="text-[0.75vw] font-semibold">Employee Type</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip?.employeement_type}
                  </p>
                </div>
                <div>
                  <p className="text-[0.75vw] font-semibold">PF No.</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip?.pf_number}
                  </p>
                </div>
                <div>
                  <p className="text-[0.75vw] font-semibold">Paid</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip?.total_days_worked}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-[0.25vw]">
                <div>
                  <p className="text-[0.75vw] font-semibold">Pay Frequency</p>
                  <p className="font-semibold text-[1vw] text-black">Monthly</p>
                </div>
                <div>
                  <p className="text-[0.75vw] font-semibold">ESI No.</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip?.esi_number}
                  </p>
                </div>
                <div>
                  <p className="text-[0.75vw] font-semibold">LOP</p>
                  <p className="font-semibold text-[1vw] text-black">
                    {viewedSlip?.lop_days} Days
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2  gap-[1vw] w-full p-[1vw] ">
          <div className="border-[0.1vw] border-slate-300 rounded-[0.5vw] p-[1vw] ">
            <p className="text-[#3875ef] text-[1vw] font-semibold">
              EARNINGS (FIXED)
            </p>
            <div className="w-full mt-[0.25vw] flex flex-col gap-[0.25vw]">
              <div className="flex justify-between">
                <p className="text-[0.9vw] font-semibold">Description</p>
                <p className="text-[0.9vw] font-semibold">Amount</p>
              </div>
              <hr className="text-slate-400" />
              <div className="flex justify-between">
                <p className="text-[1vw] ">Basic Salary + DA</p>
                <p className="font-semibold text-[1vw] text-[#3875ef]">
                  ₹ {Number(viewedSlip?.basic_salary) + Number(viewedSlip?.da)}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-[1vw] ">House Rent Allowance</p>
                <p className="font-semibold text-[1vw] text-[#3875ef]">
                  ₹ {Number(viewedSlip?.hra)}
                </p>
              </div>
              {/* <div className="flex justify-between">
                <p className="text-[1vw] ">Petrol Allowance</p>
                <p className="font-semibold text-[1vw] text-[#3875ef]">₹ 0</p>
              </div>
              <div className="flex justify-between">
                <p className="text-[1vw] ">Mobile Allowance</p>
                <p className="font-semibold text-[1vw] text-[#3875ef]">₹ 0</p>
              </div> */}
              <div className="flex justify-between">
                <p className="text-[1vw] ">Other Allowances</p>
                <p className="font-semibold text-[1vw] text-[#3875ef]">
                  ₹ {Number(viewedSlip?.other_allowances)}
                </p>
              </div>
              <hr className="text-slate-400" />
              <div className="flex justify-between">
                <p className="text-[1vw] font-semibold text-black">Gross Pay</p>
                <p className="font-semibold text-[1vw] text-black">
                  ₹ {viewedSlip?.gross_salary}
                </p>
              </div>
              <hr className="text-slate-400" />
            </div>
            <div className=" mt-[1.5vw]">
              <p className="text-[#3875ef] text-[1vw] font-semibold">
                ADDITONAL EARNINGS
              </p>
              <div className="w-full mt-[0.25vw] flex flex-col gap-[0.25vw]">
                <div className="flex justify-between">
                  <p className="text-[0.9vw] font-semibold">Description</p>
                  <p className="text-[0.9vw] font-semibold">Amount</p>
                </div>
                <hr className="text-slate-400" />
                <div className="flex justify-between">
                  <p className="text-[1vw] ">Over Time</p>
                  <p className="font-semibold text-[1vw] text-[#3875ef]">
                    ₹ {Number(viewedSlip?.over_time_amt)}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-[1vw] ">Double Charge</p>
                  <p className="font-semibold text-[1vw] text-[#3875ef]">
                    ₹ {Number(viewedSlip?.double_charge)}
                  </p>
                </div>

                <hr className="text-slate-400" />
                <div className="flex justify-between">
                  <p className="text-[1vw] font-semibold text-black">
                    Total Earnings
                  </p>
                  <p className="font-semibold text-[1vw] text-black">
                    ₹ {totalEarnings}
                  </p>
                </div>
                <hr className="text-slate-400" />
              </div>
            </div>
          </div>
          <div>
            <div className="border-[0.1vw] border-slate-300 rounded-[0.5vw] p-[1vw] mb-[0.5vw] ">
              <p className="text-[#3875ef] text-[1vw] font-semibold">
                DEDUCTIONS
              </p>
              <div className="w-full mt-[0.25vw] flex flex-col gap-[0.25vw]">
                <div className="flex justify-between">
                  <p className="text-[0.9vw] font-semibold">Description</p>
                  <p className="text-[0.9vw] font-semibold">Amount</p>
                </div>
                <hr className="text-slate-400" />
                <div className="flex justify-between">
                  <p className="text-[1vw] ">Employee PF</p>
                  <p className="font-semibold text-[1vw] text-[#3875ef]">
                    ₹ {Number(viewedSlip?.pf_employee)}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-[1vw] ">Professional Tax</p>
                  <p className="font-semibold text-[1vw] text-[#3875ef]">₹ 0</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-[1vw] ">Tax Deduction</p>
                  <p className="font-semibold text-[1vw] text-[#3875ef]">
                    ₹ {Number(viewedSlip?.tax_deduction)}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-[1vw] ">ESI</p>
                  <p className="font-semibold text-[1vw] text-[#3875ef]">
                    ₹ {Number(viewedSlip?.esi_employee)}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-[1vw] ">Advance</p>
                  <p className="font-semibold text-[1vw] text-[#3875ef]">
                    ₹ {Number(viewedSlip?.loan_or_advance_deduction)}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-[1vw] ">Loss Of Pay</p>
                  <p className="font-semibold text-[1vw] text-[#3875ef]">₹ {viewedSlip.lop}</p>
                </div>
                <hr className="text-slate-400" />
                <div className="flex justify-between">
                  <p className="text-[1vw] font-semibold text-black">
                    Total Deductions
                  </p>
                  <p className="font-semibold text-[1vw] text-black">
                    ₹ {totalDeductions}
                  </p>
                </div>
                <hr className="text-slate-400" />
              </div>
            </div>
            <div className="bg-gray-100 border border-green-200 rounded-[0.5vw] p-[0.7vw] flex flex-col justify-center">
              <div className="flex ">
                <div className="w-[0.25vw] h-[3vw] mx-[0.5vw] mt-1 bg-[#17c79d]"></div>
                <div>
                  <h1 className="text-[1.5vw]  font-semibold text-[#000] leading-tight">
                    Rs.
                    {viewedSlip?.net_pay?.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}
                  </h1>
                  <span className="text-[#17c79d] text-[1vw]">
                    Total Net Pay
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr className="text-slate-400" />
        <div className="grid grid-cols-5 py-[1vw] px-[2vw] bg-[#f1f6fc]">
          <div className="col-span-2">
            <p className="text-[1vw] ">Net Payable (in words)</p>
            <p className="font-semibold text-[1vw] text-black">
              {numberToWords(viewedSlip?.net_pay)}
            </p>
          </div>
          <div>
            <p className="text-[1vw] ">Gross</p>
            <p className="font-semibold text-[1vw] text-black">
              ₹ {viewedSlip?.gross_salary}
            </p>
          </div>
          <div>
            <p className="text-[1vw] ">Deduction</p>
            <p className="font-semibold text-[1vw] text-black">
              ₹ {viewedSlip?.total_deds}
            </p>
          </div>
          <div>
            <p className="text-[1vw] ">Net Pay</p>
            <p className="font-semibold text-[1vw] text-[#17c79d]">
              ₹ {viewedSlip?.net_pay}
            </p>
          </div>
        </div>
        <div className="text-[0.75vw] text-center bg-[#f1f6fc]">
          <p>Computer-generated payslip. No physical signature required.</p>
          <p>Queries? Email payroll@nubiznez.com</p>
        </div>
      </div>
    </div>
  );
};

export default PaySlip;
