/**
 * Comprehensive validation utilities for admin panel
 */

export const validators = {
  // Product name validation
  productName: (name) => {
    if (!name || !name.trim()) return 'Product name is required';
    if (name.trim().length < 3) return 'Product name must be at least 3 characters';
    if (name.length > 100) return 'Product name cannot exceed 100 characters';
    return null;
  },

  // Product category validation
  category: (category) => {
    if (!category || !category.trim()) return 'Please select a category';
    return null;
  },

  // Product price validation
  price: (price) => {
    const p = parseFloat(price);
    if (!price || isNaN(p)) return 'Price must be a valid number';
    if (p < 0) return 'Price cannot be negative';
    if (p === 0) return 'Price must be greater than 0';
    if (p > 999999) return 'Price is too high';
    return null;
  },

  // Discount price validation
  discountPrice: (discountPrice) => {
    if (!discountPrice) return null; // Optional field
    const dp = parseFloat(discountPrice);
    if (isNaN(dp)) return 'Discount price must be a valid number';
    if (dp < 0) return 'Discount price cannot be negative';
    return null;
  },

  // Validate discount < original price
  priceDiscount: (price, discountPrice) => {
    if (!discountPrice) return null;
    const p = parseFloat(price);
    const dp = parseFloat(discountPrice);
    if (dp >= p) return 'Discount price must be less than original price';
    return null;
  },

  // Stock validation
  stock: (stock) => {
    const s = parseInt(stock);
    if (stock === '' || stock === undefined) return 'Stock quantity is required';
    if (isNaN(s)) return 'Stock must be a valid number';
    if (s < 0) return 'Stock cannot be negative';
    if (s > 99999) return 'Stock quantity is too high';
    return null;
  },

  // Description validation
  description: (description) => {
    if (!description || !description.trim()) return 'Description is required';
    if (description.trim().length < 10) return 'Description must be at least 10 characters';
    if (description.length > 1000) return 'Description cannot exceed 1000 characters';
    return null;
  },

  // Image validation
  images: (images, imageFiles) => {
    const totalImages = (images ? images.length : 0) + (imageFiles ? imageFiles.length : 0);
    if (totalImages === 0) return 'Please upload at least one image';
    if (totalImages > 5) return 'Maximum 5 images allowed';
    return null;
  },

  // Category name validation
  categoryName: (name) => {
    if (!name || !name.trim()) return 'Category name is required';
    if (name.trim().length < 2) return 'Category name must be at least 2 characters';
    if (name.length > 50) return 'Category name cannot exceed 50 characters';
    return null;
  },

  // Category description validation
  categoryDescription: (description) => {
    if (!description || !description.trim()) return 'Category description is required';
    if (description.trim().length < 10) return 'Description must be at least 10 characters';
    if (description.length > 500) return 'Description cannot exceed 500 characters';
    return null;
  },

  // Email validation (for admin/user management)
  email: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !email.trim()) return 'Email is required';
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return null;
  },

  // Admin name validation
  name: (name) => {
    if (!name || !name.trim()) return 'Name is required';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    if (name.length > 50) return 'Name cannot exceed 50 characters';
    return null;
  },

  // Admin password validation
  password: (password) => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    if (password.length > 50) return 'Password cannot exceed 50 characters';
    return null;
  },

  // Phone validation
  phone: (phone) => {
    if (!phone || !phone.trim()) return 'Phone number is required';
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
      return 'Please enter a valid 10-digit phone number';
    }
    return null;
  },

  // Search term validation
  searchTerm: (term) => {
    if (!term || !term.trim()) return null;
    if (term.length > 50) return 'Search term is too long';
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

/**
 * Get error message for a field (handles nested errors)
 */
export const getFieldError = (errors, fieldName) => {
  return errors[fieldName] || null;
};
