import axios from "axios";
// import { fetchCustomers } from "../Redux/Slice/MasterModule/Customers/CustomerThunks";
import { toast } from "react-toastify";
import { fetchRoles } from "../../Redux/Slice/MasterModule/Roles/RoleThunks";
import { fetchPlan } from "../../Redux/Slice/PlanManagement/PlanThunk";
// import { fetchSalesPo } from "../Redux/Slice/SalesModule/SalePOThunk";
// import { fetchSalesDC } from "../Redux/Slice/SalesModule/SalesDCThunk";
// import { fetchPurchasePo } from "../Redux/Slice/PurchaseModule/PurchasePOThunk";
// import { fetchPurchaseGRN } from "../Redux/Slice/PurchaseModule/PurchaseGRNThunk";
// import { fetchBillEntry } from "../Redux/Slice/PurchaseModule/PurchaseBillEntryThunk";
// import { fetchInvoice } from "../Redux/Slice/SalesModule/InvoiceThunk";
// import { fetchSuppliers } from "../Redux/Slice/MasterModule/Suppliers/SupplierThunks";
// import { fetchEmployee } from "../Redux/Slice/UserManagement/EmployeeThunk";

export const Deleteall = async (
  api,
  dispatch,
  module,
  filter,
  setPermission,
  CurrentTab,
  listType
) => {
  try {
    const response = await axios.delete(api);

    switch (module) {
      // case "customer":
      //   dispatch(fetchCustomers());
      //   break;
      case "roles":
        dispatch(fetchRoles());
        break;
      case "plans":
        dispatch(fetchPlan());
        break;
      // case "SaleDC":
      //   dispatch(fetchSalesDC());
      //   break;
      // case "PurchasePO":
      //   dispatch(fetchPurchasePo());
      //   break;
      // case "GRN":
      //   dispatch(fetchPurchaseGRN());
      //   break;
      // case "BillEntry":
      //   dispatch(fetchBillEntry());
      //   break;
      // case "SaleInvoice":
      //   dispatch(fetchInvoice());
      //   break;
      // case "supplier":
      //   dispatch(fetchSuppliers());
      //   break;
      // case "Employee":
      //   dispatch(fetchEmployee());
      //   break;
      // case "clients":
      //   dispatch(fetchClient());
      //   break;
      default:
        break;
    }

    toast.success(response.data.message || "Deleted successfully");
    return response.data;
  } catch (error) {
    const errorMsg =
      error.response?.data?.error || // custom error message
      error.response?.data?.message || // fallback if backend uses 'message'
      "Failed to delete. Please try again."; // default message

    toast.error(errorMsg);
    throw error;
  }
};
