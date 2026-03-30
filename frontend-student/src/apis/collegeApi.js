import axios from "../config/axiosConfig";

export const collegeLogin = async (req) => {
  try {
    const response = await axios.post("/api/colleges/login", req);
    return response.data;
  } catch (error) {
    console.error("collegeLogin error:", error);
    throw error.response?.data || error;
  }
};
