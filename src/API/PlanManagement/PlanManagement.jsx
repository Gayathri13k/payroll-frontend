import axios from "axios";
import { toast } from "react-toastify";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getPlanSubscription = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/Plan`);
    console.log("Get Plan response :", response.data);
    return response.data;
  } catch (error) {
    console.error("Error in Fetching Plans:", error);
  }
};

export const getPlansByID = async (plan_id) => {
  try {
    const response = await axios.get(`${BASE_URL}/Plan/${plan_id}`);
    console.log("Get Plan By Id response :", response.data);
    return response.data;
  } catch (error) {
    console.error("Error in Fetching Plans:", error);
  }
};


export const FilterPlans = async (plans) => {

  try {
    if (plans) {
      const response = await axios.get(`${BASE_URL}/Plan/billing/${plans}`);
      console.log("Create Plans response", response.data);
      toast.success(response.data);
      return response.data;
    } 
  } catch (error) {
    console.error("Error in Fetching Plans:", error);
  }
};


export const submitPlans = async (plans, planId) => {
  const payload = {
    plan_name: plans?.plan_name,
    plan_description: plans?.plan_description,
    price_amount: plans?.price_amount,
    currency: plans?.currency,
    billing_cycle: plans?.billing_cycle,
    trial_period_days: plans?.trial_period,
    status: plans?.status === "1" ? "Active" : "InActive",
    statusId: Number(plans?.status),
    created_by: plans?.created_by,
  };

  try {
    if (planId) {
      const response = await axios.put(`${BASE_URL}/Plan/${planId}`, payload);
      console.log("Create Plans response", response.data);
      toast.success(response.data);
      return response.data;
    } else {
      const response = await axios.post(`${BASE_URL}/Plan`, payload);
      console.log("Create Plans response", response.data);
      toast.success(response.data);
      return response.data;
    }
  } catch (error) {
    console.error("Error in Fetching Plans:", error);
  }
};

export const searchPlans = async (term) => {
  try {
    const url =
      term?.length === 0
        ? `${BASE_URL}/Plan`
        : `${BASE_URL}/Plan/search?term=${term}`;
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error("Error in searchedPurchasePO:", error);
    throw error;
  }
};

// ✅ Accept a single object as parameter
export const filterPlan = async (status) => {
  console.log(status, "statuid_update");
  try {
    const params = {};
    if (status?.status_id === 1) params.statusId = 1;
    else if (status?.status_id === 2) params.statusId = 2;

    console.log("Final params sent to API:", params);
    const response = await axios.get(`${BASE_URL}/Plan/search?status`, {
      params,
    });
    return response.data;
  } catch (error) {
    console.error("Error filtering suppliers", error);
    return [];
  }
};
