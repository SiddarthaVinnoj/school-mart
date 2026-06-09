# Quick Start Guide

## Prerequisites
- Node.js and npm installed
- MongoDB Atlas account
- Cloudinary account

## Step 1: Set Cloudinary Credentials

Edit `backend/.env`:
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Step 2: Start Backend
```bash
cd backend
npm run dev
```

## Step 3: Start Frontend
```bash
cd frontend
npm start
```

## Step 4: Start Admin
```bash
cd admin
npm start
```

## That's It! 🎉

- Frontend: http://localhost:3000
- Admin: http://localhost:3001
- Backend API: http://localhost:5000/api

## Key Features Integrated

✅ Product CRUD with Image Uploads (Cloudinary)
✅ Category Management
✅ Shopping Cart
✅ Order Management
✅ User Authentication (JWT)
✅ Admin Dashboard
✅ Inventory Management

## API Examples

### Create Product (with images)
```javascript
const formData = new FormData();
formData.append('name', 'Book Title');
formData.append('category', 'Books');
formData.append('price', 499);
formData.append('stock', 50);
formData.append('images', imageFile1);
formData.append('images', imageFile2);

const response = await createProduct(formData);
```

### Get All Products
```javascript
const products = await getProducts();
```

### Add to Cart
```javascript
const cart = await addToCartApi({
  productId: '123',
  quantity: 1
});
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| API not connecting | Check REACT_APP_API_URL in .env |
| Images not uploading | Verify Cloudinary credentials |
| 401 Unauthorized | Check JWT token in localStorage |
| Database error | Verify MONGO_URI in backend .env |

## Important Files

| File | Purpose |
|------|---------|
| `backend/middleware/upload.js` | Multer + Cloudinary config |
| `frontend/src/api/axios.js` | Axios instance with JWT |
| `admin/src/pages/Products.jsx` | Admin products with API |
| `admin/src/components/ProductModal.jsx` | Product form with uploads |

---

For detailed documentation, see `INTEGRATION_GUIDE.md`
