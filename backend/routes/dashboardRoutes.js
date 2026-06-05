const express = require("express");

const router = express.Router();

const protect = require(
  "../middleware/auth"
);

const admin = require(
  "../middleware/admin"
);

const {
  getDashboardStats,
  getRecentOrders,
  getRevenueAnalytics,
} = require("../controllers/dashboardController");

router.get(
  "/stats",
  protect,
  admin,
  getDashboardStats
);

router.get(
  "/recent-orders",
  protect,
  admin,
  getRecentOrders
);

router.get("/revenue", protect, admin, getRevenueAnalytics);

module.exports = router;