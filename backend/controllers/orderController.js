const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Product = require("../models/Product");

exports.createOrder = async (
  req,
  res
) => {
  try {
    const cart =
      await Cart.findOne({
        user: req.user._id,
      }).populate("items.product");

    if (
      !cart ||
      cart.items.length === 0
    ) {
      return res.status(400).json({
        message: "Cart is empty",
      });
    }

    let subtotal = 0;

    const validItems = cart.items.filter(
  (item) => item.product
);

if (validItems.length === 0) {
  return res.status(400).json({
    message: "No valid products in cart",
  });
}

const orderItems = validItems.map((item) => {
  subtotal += item.product.price * item.quantity;

  return {
    product: item.product._id,
    quantity: item.quantity,
    price: item.product.price,
  };
});
    const gst = subtotal * 0.18;

    const shippingCharge =
      subtotal > 1000 ? 0 : 100;

    const totalAmount =
      subtotal +
      gst +
      shippingCharge;

    const order =
      await Order.create({
        user: req.user._id,

        items: orderItems,

        shippingAddress:
          req.body.shippingAddress,

        subtotal,
        gst,
        shippingCharge,
        totalAmount,

        paymentMethod:
          req.body.paymentMethod,
      });

    cart.items = [];

    await cart.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getMyOrders =
  async (req, res) => {
    try {
      const orders =
        await Order.find({
          user: req.user._id,
        }).populate(
          "items.product"
        );

      res.json(orders);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

exports.getAllOrders =
  async (req, res) => {
    try {
      const orders =
        await Order.find()
          .populate("user")
          .populate(
            "items.product"
          );

      res.json(orders);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

exports.updateOrderStatus =
  async (req, res) => {
    try {
      const order = await Order.findById(req.params.id);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      if (req.body.orderStatus) {
        order.orderStatus = req.body.orderStatus;
      }

      if (req.body.paymentStatus) {
        order.paymentStatus = req.body.paymentStatus;
      }

      await order.save();

      res.json(order);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };