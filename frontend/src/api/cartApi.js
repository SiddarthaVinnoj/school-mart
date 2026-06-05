import API from "./axios";

export const getCart = () =>
  API.get("/cart");

export const addToCartApi = (data) =>
  API.post("/cart/add", data);

export const removeFromCartApi = (
  productId
) =>
  API.delete(`/cart/remove/${productId}`);

export const clearCartApi = () =>
  API.delete("/cart/clear");