# Toast Notifications & Validation Guide

## Overview
Comprehensive toast notifications and form validation have been implemented for both **Frontend** and **Admin Panel** to provide real-time feedback to users and prevent invalid data submission.

---

## Installation
Both applications have been updated with `react-toastify`:
```bash
npm install react-toastify
```

---

## Frontend Setup

### 1. **Toast Notifications** (`frontend/src/utils/toast.js`)

#### Import Toast Utils
```javascript
import { toastUtils } from '../utils/toast';
```

#### Available Methods
```javascript
// Basic notifications
toastUtils.success('Product added to cart!');
toastUtils.error('Something went wrong!');
toastUtils.warning('Please check your input');
toastUtils.info('Information message');

// Loading notification
const toastId = toastUtils.loading('Loading...');
toastUtils.updateLoading(toastId, 'Loaded!', 'success');
toastUtils.dismiss(toastId);

// Pre-built messages
toastUtils.addedToCart();
toastUtils.removedFromCart();
toastUtils.loginSuccess();
toastUtils.signupSuccess();
toastUtils.orderPlaced();
toastUtils.paymentSuccess();
toastUtils.emptyCart();
toastUtils.itemOutOfStock();
toastUtils.sessionExpired();
```

### 2. **Form Validation** (`frontend/src/utils/validation.js`)

#### Import Validators
```javascript
import { validators, validateForm, isFormValid } from '../utils/validation';
```

#### Available Validators
```javascript
// Single field validation
validators.email(email)              // Returns error message or null
validators.password(password)        // Min 6 characters
validators.name(name)                // Min 2 characters
validators.phone(phone)              // 10-digit format
validators.address(address)          // Min 5 characters
validators.city(city)                // Min 2 characters
validators.pincode(pincode)          // 6-digit format
validators.state(state)              // Min 2 characters
validators.quantity(quantity)        // 1-999
validators.cartItem(item)            // Validates product structure
validators.paymentAmount(amount)     // > 0 and < 999999

// Form-level validation
const errors = validateForm(formData, [
  { name: 'email', validator: validators.email },
  { name: 'password', validator: validators.password },
  { name: 'name', validator: validators.name }
]);

if (!isFormValid(errors)) {
  toastUtils.invalidInput();
}
```

### 3. **Example Implementation - Login Page**

```javascript
import { validators } from '../utils/validation';
import { toastUtils } from '../utils/toast';

const [formData, setFormData] = useState({
  email: '',
  password: ''
});
const [errors, setErrors] = useState({});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
  
  // Clear error on change
  if (errors[name]) {
    setErrors({ ...errors, [name]: '' });
  }
};

const handleSubmit = async (e) => {
  e.preventDefault();
  const newErrors = {};
  
  // Validate fields
  const emailError = validators.email(formData.email);
  if (emailError) newErrors.email = emailError;
  
  const passwordError = validators.password(formData.password);
  if (passwordError) newErrors.password = passwordError;

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    toastUtils.invalidInput();
    return;
  }

  try {
    // API call
    toastUtils.loginSuccess();
  } catch (err) {
    toastUtils.loginFailed();
  }
};
```

---

## Admin Panel Setup

### 1. **Toast Notifications** (`admin/src/utils/toast.js`)

#### Import & Use
```javascript
import { toastUtils } from '../utils/toast';

// Admin-specific messages
toastUtils.productAdded();
toastUtils.productUpdated();
toastUtils.productDeleted();
toastUtils.categoryAdded();
toastUtils.invalidProductData();
toastUtils.imageRequired();
toastUtils.tooManyImages();
toastUtils.priceError();        // Discount validation
toastUtils.stockError();
toastUtils.categoryRequired();
toastUtils.loginSuccess();
toastUtils.signupSuccess();
```

### 2. **Form Validation** (`admin/src/utils/validation.js`)

#### Available Admin Validators
```javascript
import { validators } from '../utils/validation';

validators.productName(name)              // 3-100 chars
validators.category(category)             // Required
validators.price(price)                   // > 0, max 999999
validators.discountPrice(discountPrice)   // Optional, < price
validators.priceDiscount(price, discount) // Cross-validation
validators.stock(stock)                   // 0-99999
validators.description(description)       // 10-1000 chars
validators.images(images, imageFiles)     // 1-5 images
validators.categoryName(name)             // 2-50 chars
validators.categoryDescription(desc)      // 10-500 chars
validators.email(email)                   // Valid format
validators.name(name)                     // 2-50 chars
validators.password(password)             // 6-50 chars
validators.phone(phone)                   // 10-digit
validators.searchTerm(term)               // Max 50 chars
```

### 3. **Example - Product Form Validation**

```javascript
import { validators, validateForm } from '../utils/validation';
import { toastUtils } from '../utils/toast';

const [formData, setFormData] = useState({
  name: '',
  category: '',
  price: '',
  discountPrice: '',
  stock: '',
  description: '',
  images: []
});
const [errors, setErrors] = useState({});

const validateProductForm = () => {
  const newErrors = {};
  
  // Validate each field
  const nameError = validators.productName(formData.name);
  if (nameError) newErrors.name = nameError;
  
  const categoryError = validators.category(formData.category);
  if (categoryError) newErrors.category = categoryError;
  
  const priceError = validators.price(formData.price);
  if (priceError) newErrors.price = priceError;
  
  const discountError = validators.priceDiscount(formData.price, formData.discountPrice);
  if (discountError) newErrors.discountPrice = discountError;
  
  const stockError = validators.stock(formData.stock);
  if (stockError) newErrors.stock = stockError;
  
  const descError = validators.description(formData.description);
  if (descError) newErrors.description = descError;
  
  const imgError = validators.images(formData.images, []);
  if (imgError) newErrors.images = imgError;
  
  return newErrors;
};

const handleSaveProduct = async () => {
  const errors = validateProductForm();
  
  if (Object.keys(errors).length > 0) {
    setErrors(errors);
    toastUtils.invalidProductData();
    return;
  }

  try {
    // Save product
    toastUtils.productAdded();
  } catch (err) {
    toastUtils.error(err.message);
  }
};
```

---

## Pages Updated with Toast & Validation

### Frontend
- ✅ **Login.jsx** - Email, password validation + toasts
- ✅ **App.js** - ToastContainer added globally

### Admin
- ✅ **Login.jsx** - Email, password validation + toasts
- ✅ **Signup.jsx** - Full form validation + toasts
- ✅ **index.js** - ToastContainer added globally

---

## Toast Configuration

Default configuration applied to all toasts:
```javascript
{
  position: 'top-right',      // top-left, top-right, top-center, etc.
  autoClose: 3000,            // 3 seconds (error: 4 seconds)
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  newestOnTop: true
}
```

---

## Validation Rules Reference

### Frontend
| Field | Rule | Example |
|-------|------|---------|
| Email | Must be valid format | user@example.com |
| Password | Min 6 chars | P@ssw0rd |
| Name | 2+ chars | John Doe |
| Phone | 10 digits | 9876543210 |
| Address | 5+ chars | 123 Main St |
| Pincode | 6 digits | 560001 |
| Quantity | 1-999 | 5 |

### Admin
| Field | Rule | Example |
|-------|------|---------|
| Product Name | 3-100 chars | "Mathematics Textbook" |
| Price | > 0, max 999999 | 199.99 |
| Discount | < Original Price | 150 (if price=199) |
| Stock | 0-99999 | 50 |
| Description | 10-1000 chars | "Complete course material..." |
| Images | 1-5 files | product1.jpg, product2.jpg |
| Category | Required | "Books" |

---

## Best Practices

1. **Always validate before submission**
   ```javascript
   const errors = validateForm(data, fieldConfigs);
   if (!isFormValid(errors)) {
     toastUtils.invalidInput();
     return;
   }
   ```

2. **Clear field errors on user input**
   ```javascript
   if (errors[fieldName]) {
     setErrors({ ...errors, [fieldName]: '' });
   }
   ```

3. **Show specific error messages**
   ```javascript
   {errors.email && <p className="error">{errors.email}</p>}
   ```

4. **Use loading toasts for long operations**
   ```javascript
   const loadingId = toastUtils.loading('Saving...');
   try {
     // operation
     toastUtils.updateLoading(loadingId, 'Saved!', 'success');
   } catch (err) {
     toastUtils.updateLoading(loadingId, 'Failed!', 'error');
   }
   ```

5. **Group related validations**
   ```javascript
   // Bad
   validateEmail(); validatePassword(); validateName();
   
   // Good
   const errors = validateForm(formData, [
     { name: 'email', validator: validators.email },
     { name: 'password', validator: validators.password },
     { name: 'name', validator: validators.name }
   ]);
   ```

---

## Implementation Checklist

- [x] react-toastify installed
- [x] Toast utils created (frontend & admin)
- [x] Validation utils created (frontend & admin)
- [x] ToastContainer added to apps
- [x] Login page updated
- [x] Signup page updated
- [ ] Products form validation (to be added)
- [ ] Checkout form validation (to be added)
- [ ] Categories form validation (to be added)
- [ ] Customer registration validation (to be added)

---

## Future Enhancements

- [ ] Add real-time validation (as user types)
- [ ] Add form field masking (phone, pincode)
- [ ] Add custom error messages per API response
- [ ] Add success animations
- [ ] Add form state persistence
- [ ] Add forgot password validation
- [ ] Add OTP validation flows
- [ ] Add address verification API integration

---

## Support

For issues or questions, check the validation and toast utility files:
- `frontend/src/utils/validation.js`
- `frontend/src/utils/toast.js`
- `admin/src/utils/validation.js`
- `admin/src/utils/toast.js`
