import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getCart,
  addToCartApi,
  removeFromCartApi,
  clearCartApi,
} from "../api/cartApi";

const CartContext =
  createContext();

export const useCart = () =>
  useContext(CartContext);

export const CartProvider = ({
  children,
}) => {
  const [cartItems, setCartItems] =
    useState([]);

  const [isCartOpen, setIsCartOpen] =
    useState(false);

  const loadCart = async () => {
    try {
      const { data } =
        await getCart();

      setCartItems(
        data?.items || []
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (
      localStorage.getItem("token")
    ) {
      loadCart();
    }
  }, []);

  const addToCart = async (
    product
  ) => {
    await addToCartApi({
      productId: product._id,
      quantity: 1,
    });

    await loadCart();

    setIsCartOpen(true);
  };

  const removeFromCart =
    async (productId) => {
      await removeFromCartApi(
        productId
      );

      await loadCart();
    };

  const clearCart = async () => {
    await clearCartApi();

    await loadCart();
  };

  const getCartTotal = () =>
    cartItems.reduce(
      (acc, item) =>
        acc +
        item.product.price *
          item.quantity,
      0
    );

  const getCartCount = () =>
    cartItems.reduce(
      (acc, item) =>
        acc + item.quantity,
      0
    );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartCount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};