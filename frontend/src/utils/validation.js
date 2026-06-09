/**
 * Comprehensive validation utilities for frontend
 */

export const validators = {
  // Email validation
  email: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email is required';
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return null;
  },

  // Password validation
  password: (password) => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return null;
  },

  // Password confirmation
  passwordMatch: (password, confirmPassword) => {
    if (password !== confirmPassword) return 'Passwords do not match';
    return null;
  },

  // Name validation
  name: (name) => {
    if (!name || !name.trim()) return 'Name is required';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    return null;
  },

  // Phone validation
  phone: (phone) => {
    if (!phone) return 'Phone number is required';
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
      return 'Please enter a valid 10-digit phone number';
    }
    return null;
  },

  // Cart items validation
  cartItem: (item) => {
    if (!item) return 'Product not found';
    if (!item._id) return 'Invalid product';
    if (!item.name) return 'Product name is missing';
    if (!item.price || item.price <= 0) return 'Invalid product price';
    if (!item.images || item.images.length === 0) return 'Product image is missing';
    return null;
  },

  // Quantity validation
  quantity: (quantity) => {
    const qty = parseInt(quantity);
    if (!quantity || isNaN(qty)) return 'Quantity must be a valid number';
    if (qty < 1) return 'Quantity must be at least 1';
    if (qty > 999) return 'Quantity cannot exceed 999';
    return null;
  },

  // Address validation
  address: (address) => {
    if (!address || !address.trim()) return 'Address is required';
    if (address.trim().length < 5) return 'Address must be at least 5 characters';
    return null;
  },

  // City validation
  city: (city) => {
    if (!city || !city.trim()) return 'City is required';
    if (city.trim().length < 2) return 'City name must be at least 2 characters';
    return null;
  },

  // Pincode validation
  pincode: (pincode) => {
    if (!pincode) return 'Pincode is required';
    const pincodeRegex = /^[0-9]{6}$/;
    if (!pincodeRegex.test(pincode)) {
      return 'Please enter a valid 6-digit pincode';
    }
    return null;
  },

  // State validation
  state: (state) => {
    if (!state || !state.trim()) return 'State is required';
    if (state.trim().length < 2) return 'State name must be at least 2 characters';
    return null;
  },

  // Search term validation
  searchTerm: (term) => {
    if (!term || !term.trim()) return null;
    if (term.length > 50) return 'Search term is too long (max 50 characters)';
    return null;
  },

  // Checkout validation - check if cart has items
  checkoutCart: (cart) => {
    if (!cart || !Array.isArray(cart) || cart.length === 0) {
      return 'Your cart is empty. Add items before checkout.';
    }
    return null;
  },

  // Payment amount validation
  paymentAmount: (amount) => {
    const amt = parseFloat(amount);
    if (!amount || isNaN(amt)) return 'Amount must be a valid number';
    if (amt <= 0) return 'Amount must be greater than 0';
    if (amt > 999999) return 'Amount is too large';
    return null;
  },
};

/**
 * Validate an entire form object
 * @param {Object} formData - Form data to validate
 * @param {Array} fields - Array of field configs: [{name, validator}, ...]
 * @returns {Object} Errors object with field names as keys
 */
export const validateForm = (formData, fields) => {
  const errors = {};

  fields.forEach(({ name, validator }) => {
    const error = validator(formData[name]);
    if (error) {
      errors[name] = error;
    }
  });

  return errors;
};

/**
 * Check if errors object is empty
 */
export const isFormValid = (errors) => {
  return Object.keys(errors).length === 0;
};
