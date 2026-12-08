const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");

// @desc    Get all parcels for a user
// @route   GET /api/parcels
// @access  Private
const getParcels = asyncHandler(async (req, res) => {
  const parcels = await prisma.parcel.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
  });
  res.json(parcels);
});

// @desc    Create a new parcel
// @route   POST /api/parcels
// @access  Private
const createParcel = asyncHandler(async (req, res) => {
  const { name, cropType, location, areaHectares, plantingDate } = req.body;

  const parcel = await prisma.parcel.create({
    data: {
      name,
      cropType,
      location,
      areaHectares: areaHectares ? parseFloat(areaHectares) : null,
      plantingDate: plantingDate ? new Date(plantingDate) : null,
      userId: req.user.id,
    },
  });

  res.status(201).json(parcel);
});

module.exports = { getParcels, createParcel };