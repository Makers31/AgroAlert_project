const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { prisma } = require("../config/db");
const { sendSms } = require("../config/sms");
const env = require("../config/env");

// @desc    Register a new user (farmer or buyer)
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { email, password, phone, role = "farmer", firstName, lastName, location } = req.body;

  if (!email || !password || !phone) {
    res.status(400);
    throw new Error("Please provide email, password and phone");
  }

  const userExists = await prisma.user.findUnique({ where: { email } });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      phone,
      role,
      firstName,
      lastName,
      location,
    },
  });

  // Send welcome SMS
  try {
    await sendSms(phone, `Welcome to AgroAlert! Your account is ready.`);
  } catch (smsErr) {
    console.warn("SMS welcome failed:", smsErr.message);
  }

  const token = jwt.sign({ id: user.id, role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

  res.status(201).json({
    id: user.id,
    email: user.email,
    role: user.role,
    token,
  });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign({ id: user.id, role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

  res.json({
    id: user.id,
    email: user.email,
    role: user.role,
    token,
  });
});

// @desc    Get user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  res.json({ id: user.id, email: user.email, role: user.role, phone: user.phone });
});

module.exports = { registerUser, loginUser, getMe };