const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth");
const admin = require("../middleware/admin");
const { getUsers } = require("../controllers/userController");

router.get("/", protect, admin, getUsers);

module.exports = router;
