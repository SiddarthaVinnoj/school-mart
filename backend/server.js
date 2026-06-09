require("dotenv").config();
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const userRoutes = require("./routes/userRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const contentRoutes = require("./routes/contentRoutes");

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const { seedHomepageData } = require("./data/contentSeed");
const { seedCategories } = require("./data/categorySeed");
const { seedUsers } = require("./data/userSeed");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send(
    "SchoolMart API Running..."
  );
});

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/products",
  productRoutes
);

app.use(
  "/api/categories",
  categoryRoutes
);

app.use("/api/cart", cartRoutes);

app.use(
  "/api/orders",
  orderRoutes
);

app.use(
  "/api/payment-methods",
  paymentRoutes
);

app.use(
  "/api/content",
  contentRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/users",
  userRoutes
);

const PORT =
  process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await seedHomepageData();
  await seedCategories();
  await seedUsers();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Server running on port ${PORT}`
    );
  });
};

startServer();