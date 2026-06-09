import API from "./axios";

export const getDashboardStats = () =>
  API.get("/dashboard/stats");

export const getRecentOrders = () =>
  API.get("/dashboard/recent-orders");

export const getRevenueData = () =>
  API.get("/dashboard/revenue");
