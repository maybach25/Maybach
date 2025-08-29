import apiClient from "./apiClient";

export class SocialMediaService {
  static async getAll() {
    try {
      const response = await apiClient.get("/social-media");
      return response.data.data;
    } catch (error) {
      console.error("Social Media API error:", error);
      return [];
    }
  }
}
