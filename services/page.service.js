import apiClient from "./apiClient";

export class PageService {
  static async getPageById(id, locale) {
    try {
      const response = await apiClient.get("/pages", {
        params: { id },
        headers: { lang: locale || "en" },
      });

      // Adjust depending on your API structure:
      // If response.data.data is an object → return it directly
      // If it's an array → return the first item
      const page = Array.isArray(response.data.data)
        ? response.data.data[0]
        : response.data.data;

      return page;
    } catch (error) {
      console.error("Page API error:", error);
      return null;
    }
  }
}
