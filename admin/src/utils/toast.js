import { toast } from 'react-toastify';

/**
 * Toast notification utility for admin panel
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

  // Admin-specific messages
  productAdded: () => {
    toastUtils.success('Product added successfully!');
  },

  productUpdated: () => {
    toastUtils.success('Product updated successfully!');
  },

  productDeleted: () => {
    toastUtils.success('Product deleted successfully!');
  },

  productDeleteFailed: () => {
    toastUtils.error('Failed to delete product. Please try again.');
  },

  categoryAdded: () => {
    toastUtils.success('Category added successfully!');
  },

  categoryUpdated: () => {
    toastUtils.success('Category updated successfully!');
  },

  categoryDeleted: () => {
    toastUtils.success('Category deleted successfully!');
  },

  imageUploadFailed: () => {
    toastUtils.error('Image upload failed. Please try again.');
  },

  invalidProductData: () => {
    toastUtils.warning('Please fill in all required product fields correctly.');
  },

  invalidCategoryData: () => {
    toastUtils.warning('Please fill in all required category fields correctly.');
  },

  requiredFieldMissing: (fieldName) => {
    toastUtils.warning(`${fieldName} is required.`);
  },

  priceError: () => {
    toastUtils.warning('Discount price must be less than original price.');
  },

  stockError: () => {
    toastUtils.warning('Please enter a valid stock quantity.');
  },

  categoryRequired: () => {
    toastUtils.warning('Please select a category.');
  },

  imageRequired: () => {
    toastUtils.warning('Please upload at least one product image.');
  },

  tooManyImages: () => {
    toastUtils.warning('Maximum 5 images allowed.');
  },

  descriptionTooShort: () => {
    toastUtils.warning('Description must be at least 10 characters.');
  },

  loginSuccess: () => {
    toastUtils.success('Login successful! Redirecting to dashboard...');
  },

  loginFailed: () => {
    toastUtils.error('Login failed. Please check your credentials.');
  },

  signupSuccess: () => {
    toastUtils.success('Admin account created successfully! Please login.');
  },

  signupFailed: (error) => {
    toastUtils.error(error || 'Signup failed. Please try again.');
  },

  logoutSuccess: () => {
    toastUtils.success('Logged out successfully!');
  },

  dataLoading: () => {
    return toastUtils.loading('Loading data...');
  },

  dataSaved: () => {
    toastUtils.success('Data saved successfully!');
  },

  dataDeleteConfirm: () => {
    toastUtils.info('Please confirm the deletion.');
  },

  networkError: () => {
    toastUtils.error('Network error. Please check your connection.');
  },

  serverError: (error) => {
    toastUtils.error(error || 'Server error. Please try again later.');
  },

  unauthorized: () => {
    toastUtils.error('You are not authorized to perform this action.');
  },

  sessionExpired: () => {
    toastUtils.warning('Your session has expired. Please login again.');
  },

  duplicateEmail: () => {
    toastUtils.error('This email is already registered.');
  },

  invalidEmail: () => {
    toastUtils.warning('Please enter a valid email address.');
  },

  passwordTooShort: () => {
    toastUtils.warning('Password must be at least 6 characters.');
  },

  passwordMismatch: () => {
    toastUtils.warning('Passwords do not match.');
  },

  phoneInvalid: () => {
    toastUtils.warning('Please enter a valid 10-digit phone number.');
  },

  noChanges: () => {
    toastUtils.info('No changes were made.');
  },

  changesSaved: () => {
    toastUtils.success('Changes saved successfully!');
  },

  confirmDelete: (itemName) => {
    toastUtils.info(`Are you sure you want to delete ${itemName}?`);
  },
};

export default toastUtils;
