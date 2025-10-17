import axios from "axios";
import { toast } from "react-toastify";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getEsiPf = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/esi_pf/get_esi_pf`);
    console.log("Getting ESI data", response.data);
    return response.data;
  } catch (error) {
    console.error("Error Fetching roles", error);
    throw error;
  }
};
