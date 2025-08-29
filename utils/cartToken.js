import { generateUUID } from "./uuid";

export function getCartToken() {
  if (typeof window === "undefined") return null; // Skip on server

  let token = localStorage.getItem("cartToken");

  if (!token) {
    token = generateUUID();
    localStorage.setItem("cartToken", token);
  }

  return token;
}
