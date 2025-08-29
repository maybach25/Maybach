import apiClient from "../apiClient";

export const getAddresses = async (filters = {}) => {
  const res = await apiClient.get("/addresses", filters);
  return res.data.data;
};

export const createAddress = async (payload) => {
  const res = await apiClient.post("/addresses/store", payload);
  return res.data;
};

export const deleteAddress = async (id) => {
  const res = await apiClient.delete(`/addresses/delete/${id}`);
  return res.data;
};

export const updateAddress = async (id, payload) => {
  const res = await apiClient.post(`/addresses/update/${id}`, payload);
  return res.data;
};
