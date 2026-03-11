import axios from "axios";

// Replace with your actual Firebase Function URL
const API_BASE_URL = "YOUR_FIREBASE_FUNCTION_URL";

export const createOrder = async (naturalLanguageQuery: string) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/createInstacartOrder`, {
      naturalLanguageQuery,
    });
    return response.data;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};
