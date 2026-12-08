const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");
const { sendSms } = require("../config/sms");

// @desc    Get all alerts for a user
// @route   GET /api/alerts
// @access  Private
const getAlerts = asyncHandler(async (req, res) => {
  const alerts = await prisma.alert.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
  });
  res.json(alerts);
});

// @desc    Create and send an alert (SMS + push)
// @route   POST /api/alerts
// @access  Private
const createAlert = asyncHandler(async (req, res) => {
  const { title, message, type, phone } = req.body;

  const alert = await prisma.alert.create({
    data: {
      title,
      message,
      type,
      userId: req.user.id,
      phone,
    },
  });

  // Send SMS if phone provided
  if (phone) {
    try {
      await sendSms(phone, `${title}: ${message}`);
    } catch (smsErr) {
      console.warn("SMS alert failed:", smsErr.message);
    }
  }

  res.status(201).json(alert);
});

module.exports = { getAlerts, createAlert };