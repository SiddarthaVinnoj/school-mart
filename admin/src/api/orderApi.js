import API from "./axios";

export const getAllOrders = () => API.get("/orders");
export const updateOrderStatus = (id, orderStatus, paymentStatus) =>
  API.put(`/orders/${id}/status`, { orderStatus, paymentStatus });
export const getRecentOrders = () => API.get("/dashboard/recent-orders");
