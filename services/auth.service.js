import { toast } from "react-toastify";
import apiClient from "./apiClient";

export class AuthService {
  async register(formState) {
    try {
      const { data } = await apiClient.post(
        "/auth/register", // baseURL is already set in apiClient
        formState
      );

      if (data?.success) {
        this.#saveAuthData(data.data);
        toast.success(data.message);
        return true;
      }
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error?.response?.data.message || error?.data.message);
      throw error; // Re-throw to allow handling in the calling component
    }
    return false;
  }

  async login(formState) {
    try {
      const { data } = await apiClient.post(
        "/auth/login", // baseURL is already set in apiClient
        formState
      );

      if (data?.success) {
        this.#saveAuthData(data.data);
        toast.success(data.message);
        return true;
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error?.response?.data.message || error?.data.message);
      throw error; // Re-throw to allow handling in the calling component
    }
    return false;
  }

  async forgotPassword(formState) {
    try {
      const { data } = await apiClient.post("/auth/forget_password", formState);

      if (data?.success) {
        return true;
      }
    } catch (error) {
      console.error("Send error:", error);
      // toast.error(error.response?.data?.message || "Sending email failed");
      throw error; // Re-throw to allow handling in the calling component
    }
    return false;
  }

  // Private method to handle saving auth data
  #saveAuthData(authData) {
    try {
      localStorage.setItem("token", JSON.stringify(authData.token));
      localStorage.setItem("user", JSON.stringify(authData.user));
    } catch (storageError) {
      console.error("LocalStorage error:", storageError);
      toast.error("Failed to save session data");
    }
  }
  async logout() {
    try {
      const { data } = await apiClient.post("/auth/logout");
      if (data.success) {
        toast.success(data.message);
      }
    } catch (error) {
      console.warn(
        "Logout request failed:",
        error?.response?.data?.message || error.message
      );
      // Still proceed to clear local data
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
}

export default new AuthService();
