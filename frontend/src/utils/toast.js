import { toast } from 'react-toastify';

/**
 * Toast notification utility for frontend
 */

export const toastUtils = {
  // Success notification
  success: (message) => {
    toast.success(message || 'Success!', {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  },

  // Error notification
  error: (message) => {
    toast.error(message || 'Something went wrong!', {
      position: 'top-right',
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  },

  // Warning notification
  warning: (message) => {
    toast.warning(message || 'Warning!', {
      position: 'top-right',
      autoClose: 3500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  },

  // Info notification
  info: (message) => {
    toast.info(message || 'Information', {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  },

  // Loading notification (returns toast ID for later update)
  loading: (message) => {
    return toast.loading(message || 'Loading...', {
      position: 'top-right',
      closeOnClick: false,
      pauseOnHover: false,
      draggable: false,
    });
  },

  // Update a loading toast
  updateLoading: (toastId, message, type = 'success') => {
    toast.update(toastId, {
      render: message,
      type: type,
      isLoading: false,
      autoClose: 3000,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  },

  // Dismiss a toast
  dismiss: (toastId) => {
    if (toastId) {
      toast.dismiss(toastId);
    }
  },

  // Dismiss all toasts
  dismissAll: () => {
    toast.dismiss();
  },

  // Specific messages
  addedToCart: () => {
    toastUtils.success('Product added to cart!');
  },

  removedFromCart: () => {
    toastUtils.success('Product removed from cart!');
  },

  cartCleared: () => {
    toastUtils.success('Cart cleared!');
  },

  loginSuccess: () => {
    toastUtils.success('Login successful! Redirecting...');
  },

  loginFailed: () => {
    toastUtils.error('Login failed. Please check your credentials.');
  },

  signupSuccess: () => {
    toastUtils.success('Signup successful! Please login with your credentials.');
  },

  signupFailed: (error) => {
    toastUtils.error(error || 'Signup failed. Please try again.');
  },

  logoutSuccess: () => {
    toastUtils.success('Logged out successfully!');
  },

  orderPlaced: () => {
    toastUtils.success('Order placed successfully!');
  },

  paymentSuccess: () => {
    toastUtils.success('Payment successful!');
  },

  paymentFailed: () => {
    toastUtils.error('Payment failed. Please try again.');
  },

  networkError: () => {
    toastUtils.error('Network error. Please check your connection.');
  },

  validationError: (field) => {
    toastUtils.error(`Please check the ${field} field.`);
  },

  sessionExpired: () => {
    toastUtils.warning('Your session has expired. Please login again.');
  },

  emptyCart: () => {
    toastUtils.warning('Your cart is empty.');
  },

  invalidInput: () => {
    toastUtils.warning('Please fill in all required fields correctly.');
  },

  copiedToClipboard: () => {
    toastUtils.success('Copied to clipboard!');
  },

  itemOutOfStock: () => {
    toastUtils.warning('Item is out of stock.');
  },

  quantityLimitExceeded: () => {
    toastUtils.warning('Quantity limit exceeded.');
  },
};

export default toastUtils;
