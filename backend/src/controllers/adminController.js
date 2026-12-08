const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private (admin)
const getStats = asyncHandler(async (req, res) => {
  const [users, parcels, products, alerts] = await Promise.all([
    prisma.user.count(),
    prisma.parcel.count(),
    prisma.product.count(),
    prisma.alert.count(),
  ]);

  res.json({ users, parcels, products, alerts });
});

module.exports = { getStats };