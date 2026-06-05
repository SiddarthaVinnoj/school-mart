const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalProducts =
      await Product.countDocuments();

    const totalOrders =
      await Order.countDocuments();

    const orders = await Order.find();

    const totalRevenue = orders.reduce(
      (acc, order) =>
        acc + order.totalAmount,
      0
    );

    const pendingOrders =
      await Order.countDocuments({
        orderStatus: "Placed",
      });

    const deliveredOrders =
      await Order.countDocuments({
        orderStatus: "Delivered",
      });

    res.status(200).json({
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue,
      pendingOrders,
      deliveredOrders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getRecentOrders = async (
  req,
  res
) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


exports.getRevenueAnalytics =
  async (req, res) => {
    try {
      const revenue =
        await Order.aggregate([
          {
            $group: {
              _id: {
                month: {
                  $month: "$createdAt",
                },
              },
              revenue: {
                $sum: "$totalAmount",
              },
            },
          },
          {
            $sort: {
              "_id.month": 1,
            },
          },
        ]);

      res.status(200).json(revenue);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };