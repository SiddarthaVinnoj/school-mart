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

const upload = require(
  "../middleware/upload"
);

router.get("/", getProducts);

router.get("/:id", getProduct);

router.post(
  "/",
  protect,
  admin,
  upload.array("images", 5),
  createProduct
);

router.put(
  "/:id",
  protect,
  admin,
  upload.array("images", 5),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  admin,
  deleteProduct
);

module.exports = router;