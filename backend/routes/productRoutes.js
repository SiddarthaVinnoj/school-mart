const express = require("express");

const router = express.Router();

const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require(
  "../controllers/productController"
);

const protect = require(
  "../middleware/auth"
);

const admin = require(
  "../middleware/admin"
);

router.get("/", getProducts);

router.get("/:id", getProduct);

router.post(
  "/",
  protect,
  admin,
  createProduct
);

router.put(
  "/:id",
  protect,
  admin,
  updateProduct
);

router.delete(
  "/:id",
  protect,
  admin,
  deleteProduct
);

module.exports = router;