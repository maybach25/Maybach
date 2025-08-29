import axios from "axios";
import Cookies from "js-cookie";
import { getCartToken } from "../utils/cartToken";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
    "app-api-key": process.env.NEXT_PUBLIC_APP_API_KEY,
  },
});

// Helper function to safely access client-side storage
const getClientSideHeaders = () => {
  if (typeof window === "undefined") return {};

  try {
    const headers = {};
    const tokenRaw = localStorage?.getItem("token");
    const token = tokenRaw ? JSON.parse(tokenRaw) : null;
    const cartToken = getCartToken();
    const lang =
      localStorage?.getItem("locale") || Cookies.get("NEXT_LOCALE") || "en";

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    if (cartToken) {
      headers["cart-token"] = cartToken;
    }

    headers.lang = lang;

    return headers;
  } catch (error) {
    console.error("[apiClient] Error getting client-side headers:", error);
    return {};
  }
};

apiClient.interceptors.request.use((config) => {
  // Apply client-side headers if available
  const clientHeaders = getClientSideHeaders();
  config.headers = {
    ...config.headers,
    ...clientHeaders,
  };

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const errorData = {
        url: error.config?.url,
        status: error.response.status,
        data: error.response.data,
        headers: error.config?.headers,
      };

      console.error("[apiClient] API Error:", {
        ...errorData,
        // Don't log sensitive headers
        headers: {
          ...errorData.headers,
          Authorization: errorData.headers?.Authorization ? "*****" : undefined,
        },
      });

      // Handle specific error cases
      if (error.response.status === 401) {
        // You might want to clear auth tokens here
        if (typeof window !== "undefined") {
          localStorage.removeItem("token");
          window.location.href = "/login"; // Or use Next.js router
        }
      }
    } else if (error.request) {
      console.error("[apiClient] No response received:", error.request);
    } else {
      console.error("[apiClient] Request setup error:", error.message);
    }

    // Return a consistent error structure
    return Promise.reject({
      status: error.response?.status || 500,
      message: error.response?.data?.message || error.message,
      data: error.response?.data,
      isAxiosError: true,
    });
  }
);

export default apiClient;