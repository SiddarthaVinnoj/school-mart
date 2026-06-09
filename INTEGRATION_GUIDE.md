# Frontend-Backend Integration & Cloudinary Setup Guide

## Overview
This guide provides complete instructions for integrating the frontend and admin applications with the backend API and setting up Cloudinary for image uploads.

---

## 1. Backend Setup

### 1.1 Cloudinary Configuration

1. **Create a Cloudinary Account**
   - Go to [cloudinary.com](https://cloudinary.com)
   - Sign up for a free account
   - Navigate to your Dashboard to find your credentials

2. **Update Backend `.env` File**
   - Edit `backend/.env` and add your Cloudinary credentials:
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

3. **Install Dependencies**
   - The following packages are already installed:
     - `cloudinary` - Cloudinary SDK
     - `multer` - File upload middleware
     - `multer-storage-cloudinary` - Cloudinary storage for Multer

4. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   - Server should run on `http://localhost:5000`

---

## 2. Frontend Setup

### 2.1 Configure Environment Variables

1. **Update `frontend/.env`**
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
   ```

2. **Install Dependencies (if not already done)**
   ```bash
   cd frontend
   npm install
   ```

3. **Start Frontend Development Server**
   ```bash
   npm start
   ```
   - Frontend should run on `http://localhost:3000`

### 2.2 API Integration Features

The frontend includes complete API integration for:

- **Products**: Create, Read, Update, Delete with image uploads
- **Categories**: Manage product categories
- **Cart**: Add/remove items, view cart, clear cart
- **Orders**: Create orders, view order history
- **Authentication**: Register, Login, Profile management

All API calls are made through:
- `src/api/axios.js` - Configured axios instance with JWT token handling
- `src/api/productApi.js` - Product endpoints
- `src/api/categoryApi.js` - Category endpoints
- `src/api/cartApi.js` - Cart endpoints
- `src/api/orderApi.js` - Order endpoints
- `src/api/authApi.js` - Authentication endpoints

---

## 3. Admin Dashboard Setup

### 3.1 Configure Environment Variables

1. **Update `admin/.env`**
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

2. **Install Dependencies (if not already done)**
   ```bash
   cd admin
   npm install
   ```

3. **Start Admin Dashboard**
   ```bash
   npm start
   ```
   - Admin should run on `http://localhost:3001` (or next available port)

### 3.2 Admin Features Integrated

- **Products Management**: CRUD operations with Cloudinary image uploads
- **Categories Management**: Create and manage product categories
- **Dashboard Analytics**: View sales, revenue, and order statistics
- **Orders Management**: View all orders and update order status
- **Inventory Management**: Monitor stock levels

---

## 4. API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login
- `GET /profile` - Get user profile (protected)
- `PUT /profile` - Update user profile (protected)

### Products (`/api/products`)
- `GET /` - Get all products
- `GET /:id` - Get product by ID
- `POST /` - Create product with images (admin, protected)
- `PUT /:id` - Update product (admin, protected)
- `DELETE /:id` - Delete product (admin, protected)

### Categories (`/api/categories`)
- `GET /` - Get all categories
- `GET /:id` - Get category by ID
- `POST /` - Create category (admin, protected)
- `PUT /:id` - Update category (admin, protected)
- `DELETE /:id` - Delete category (admin, protected)

### Cart (`/api/cart`)
- `GET /` - Get user's cart (protected)
- `POST /add` - Add item to cart (protected)
- `DELETE /remove/:id` - Remove item from cart (protected)
- `DELETE /clear` - Clear entire cart (protected)

### Orders (`/api/orders`)
- `POST /` - Create order (protected)
- `GET /my-orders` - Get user's orders (protected)
- `GET /` - Get all orders (admin, protected)
- `PUT /:id/status` - Update order status (admin, protected)

### Dashboard (`/api/dashboard`)
- `GET /stats` - Get dashboard statistics (admin, protected)
- `GET /charts` - Get chart data (admin, protected)
- `GET /revenue` - Get revenue data (admin, protected)
- `GET /orders` - Get order statistics (admin, protected)

---

## 5. File Upload with Cloudinary

### Image Upload Example

```javascript
import { createProduct } from '../api/productApi';

const uploadProduct = async () => {
  const formData = new FormData();
  formData.append('name', 'Product Name');
  formData.append('category', 'Books');
  formData.append('price', 499);
  formData.append('stock', 50);
  formData.append('description', 'Product description');
  
  // Append multiple images
  imageFiles.forEach(file => {
    formData.append('images', file);
  });

  try {
    const response = await createProduct(formData);
    console.log('Product created:', response.data);
  } catch (error) {
    console.error('Error:', error.response.data);
  }
};
```

### Image Storage

- Images are automatically uploaded to Cloudinary
- URLs are returned and stored in the database
- Maximum 5 images per product
- Supported formats: JPG, PNG, GIF, WebP

---

## 6. Authentication & Security

### JWT Token Management

- Tokens are automatically attached to all API requests
- Tokens are stored in `localStorage`
- On 401 response, user is logged out and redirected to login
- Token expires after 30 days (configurable in backend)

### Protected Routes

- Admin routes require:
  - Valid JWT token
  - Admin role verification
  - User authentication

---

## 7. Troubleshooting

### Connection Issues
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in frontend `.env`
- Verify CORS is enabled in backend

### Image Upload Issues
- Verify Cloudinary credentials are correct
- Check file size (max 5MB)
- Verify file format is supported
- Check browser console for detailed errors

### Authentication Issues
- Clear `localStorage` if experiencing token issues
- Log out and log back in
- Verify JWT_SECRET matches in backend

### Database Issues
- Ensure MongoDB is connected
- Check `MONGO_URI` in backend `.env`
- Verify database user has correct permissions

---

## 8. Development Workflow

### Starting All Services

1. **Terminal 1 - Backend**
   ```bash
   cd backend
   npm run dev
   ```

2. **Terminal 2 - Frontend**
   ```bash
   cd frontend
   npm start
   ```

3. **Terminal 3 - Admin**
   ```bash
   cd admin
   npm start
   ```

### Testing API Endpoints

- Use Postman or similar tool
- Include `Authorization: Bearer <token>` header for protected routes
- Use FormData for file uploads

---

## 9. Database Schema

### Product Model
```javascript
{
  name: String (required),
  description: String (required),
  category: ObjectId (ref: Category),
  price: Number (required),
  discountPrice: Number,
  stock: Number,
  images: [String], // Array of Cloudinary URLs
  rating: Number,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### User Model
```javascript
{
  name: String (required),
  email: String (unique, required),
  password: String (required, hashed),
  isAdmin: Boolean,
  createdAt: Date
}
```

### Order Model
```javascript
{
  user: ObjectId (ref: User),
  items: [{
    product: ObjectId (ref: Product),
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  status: String (pending, processing, shipped, delivered),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 10. Next Steps

1. ✅ Configure Cloudinary credentials
2. ✅ Set up environment variables for all apps
3. ✅ Start backend server
4. ✅ Start frontend and admin apps
5. 📝 Create test data for categories and products
6. 🧪 Test product creation with image uploads
7. 🧪 Test complete checkout flow
8. 🚀 Deploy to production

---

## 11. Support & Resources

- **Cloudinary Docs**: https://cloudinary.com/documentation
- **Express.js Docs**: https://expressjs.com
- **React Docs**: https://react.dev
- **MongoDB Docs**: https://docs.mongodb.com
- **JWT Docs**: https://jwt.io

---

## Environment Variables Reference

### Backend (`backend/.env`)
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (`frontend/.env`)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

### Admin (`admin/.env`)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

**Integration Complete!** 🎉

Your entire stack is now integrated and ready for development. All frontend and admin apps will communicate with the backend API, and image uploads will be handled through Cloudinary.
