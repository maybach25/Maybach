// services/account/profile.js
import apiClient from "../apiClient";

export const getUserProfile = async () => {
  const res = await apiClient.get("/profile/me");
  return res.data.data;
};

export const updateUserProfile = async (data) => {
  const res = await apiClient.post("/profile/update", data);
  return res.data;
};


export const changeUserPassword = async ({ old_password, new_password }) => {
  const response = await apiClient.post("/profile/change_password", {
    old_password,
    new_password,
  });

  return response.data;
};
