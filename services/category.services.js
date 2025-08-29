// services/category.service.js

import apiClient from "./apiClient";

export class CategoryService {
  static async getCategoryProducts(slug,locale) {
    try {
      const response = await apiClient.get("/products", {
        params: { category_slug: slug },
        headers: { lang: locale || "en" },
      });
      console.log(slug,locale);
      
      return response.data.data;
    } catch (error) {
      console.error("Category API error:", error);
      return [];
    }
  }
}
