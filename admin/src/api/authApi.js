import API from "./axios";

export const loginAdmin = (credentials) =>
  API.post("/auth/login", credentials);

export const registerAdmin = (userData) =>
  API.post("/auth/register", userData);
