import axios from "axios";
import { toast } from "react-toastify";

const BASE_URL = import.meta.env.VITE_API_URL;

const loginEndpoints = {
  client: `${BASE_URL}/clientlogin/login`,
  employee: `${BASE_URL}/emplogin/login`,
  pro: `${BASE_URL}/prologin/login`,
};

export const login = async (ClientID, userType, values ,valuesuuid) => {
  const url = loginEndpoints[userType];
  // console.log(userType, url, "userType");
  if (!url) throw new Error("Invalid user type");

  // Different field for client
  const payload = {
    email: values?.email_id,
    password: values?.password,
    client_uuid:valuesuuid,
    client_id:ClientID,
  };

  try {
    const response = await axios.post(`${BASE_URL}/client_Login/`, payload); // send payload directly
    // console.log(response, "LoginSuccessfull");
    // if (!response?.data?.token) {
    //   throw new Error(response?.data?.message || "Invalid credentials");
    // }
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message || "Login failed. Check credentials.";
    toast.warn(message);
    throw error; // optional: rethrow for additional handling
  }
};
