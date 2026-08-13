const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { AdminUser } = require("../models");
const asyncHandler = require("../utils/asyncHandler");

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });

// @desc    Login admin
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Username and password are required" });
  }

  const admin = await AdminUser.findOne({ where: { username } });
  if (!admin) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  const token = generateToken(admin.id);

  res.json({
    success: true,
    message: "Login successful",
    token,
    admin: { id: admin.id, username: admin.username, email: admin.email },
  });
});

// @desc    Get currently logged-in admin
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.admin });
});

// @desc    Register a new admin user (only usable by an already-authenticated admin)
// @route   POST /api/auth/register
// @access  Private
const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ success: false, message: "username, email and password are required" });
  }

  const existing = await AdminUser.findOne({ where: { username } });
  if (existing) {
    return res.status(400).json({ success: false, message: "Username already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const admin = await AdminUser.create({ username, email, password: hashedPassword });

  res.status(201).json({
    success: true,
    message: "Admin created successfully",
    data: { id: admin.id, username: admin.username, email: admin.email },
  });
});

module.exports = { login, getMe, register };
