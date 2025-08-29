import apiClient from "../apiClient";

/**
 * Fetch all available cities
 * @returns {Promise<{id: number, name: string}[]>}
 */
export const getCities = async () => {
  const res = await apiClient.get("/cities", {
    params: { country_id: 1 },
  });
  return res.data.data;
};
