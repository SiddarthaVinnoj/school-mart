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
import { toastUtils } from "../utils/toast";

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

  const [isLoadingCart, setIsLoadingCart] =
    useState(false);

  const loadCart = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setCartItems([]);
        return;
      }

      setIsLoadingCart(true);
      const { data } = await getCart();
      
      if (data?.items) {
        setCartItems(data.items);
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.log('Error loading cart from backend:', error);
      setCartItems([]);
    } finally {
      setIsLoadingCart(false);
    }
  };

  // Load cart when component mounts or when token changes
  useEffect(() => {
    loadCart();
    
    // Listen for cart events (reset on logout, update on login)
    const handleCartReset = () => {
      setCartItems([]);
    };
    
    const handleCartUpdate = () => {
      loadCart();
    };
    
    window.addEventListener('cartReset', handleCartReset);
    window.addEventListener('cartUpdate', handleCartUpdate);
    return () => {
      window.removeEventListener('cartReset', handleCartReset);
      window.removeEventListener('cartUpdate', handleCartUpdate);
    };
  }, []);

  const addToCart = async (
    product
  ) => {
    try {
      await addToCartApi({
        productId: product._id,
        quantity: 1,
      });

      await loadCart();
      toastUtils.addedToCart();
      setIsCartOpen(true);
    } catch (error) {
      console.log('Add to cart error:', error);
      toastUtils.error('Failed to add product to cart');
    }
  };

  const removeFromCart =
    async (productId) => {
      try {
        await removeFromCartApi(
          productId
        );

        await loadCart();
        toastUtils.removedFromCart();
      } catch (error) {
        console.log('Remove from cart error:', error);
        toastUtils.error('Failed to remove item from cart');
      }
    };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    
    // Update local state
    setCartItems(prevItems =>
      prevItems.map(item =>
        item._id === productId || item.id === productId 
          ? { ...item, quantity } 
          : item
      )
    );
  };

  const clearCart = async () => {
    try {
      await clearCartApi();
      await loadCart();
      toastUtils.cartCleared();
    } catch (error) {
      console.log('Clear cart error:', error);
      toastUtils.error('Failed to clear cart');
    }
  };

  const getCartTotal = () =>
    cartItems.reduce(
      (acc, item) =>
        acc +
        (item.product?.price || item.price) *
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
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        isCartOpen,
        setIsCartOpen,
        isLoadingCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
