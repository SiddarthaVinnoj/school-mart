import API from "./axios";

export const getDashboardStats = () =>
  API.get("/dashboard/stats");

export const getDashboardCharts = () =>
  API.get("/dashboard/charts");

export const getRevenueData = () =>
  API.get("/dashboard/revenue");

export const getOrderStats = () =>
  API.get("/dashboard/orders");
