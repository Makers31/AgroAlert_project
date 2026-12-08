const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");
const { protect } = require("../middleware/auth");

// @desc    Upload an image (for disease diagnosis or product listing)
// @route   POST /api/upload
// @access  Private
const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("No image file provided");
  }

  // In production, upload to cloud storage (S3, Cloudinary, etc.)
  // For now, return a base64 data URL or a local path
  const imageBuffer = req.file.buffer;
  const base64Image = `data:${req.file.mimetype};base64,${imageBuffer.toString("base64")}`;

  // Store metadata in DB if associated with a user
  res.status(201).json({
    imageUrl: base64Image,
    filename: req.file.originalname,
    mimetype: req.file.mimetype,
    size: req.file.size,
    uploadedAt: new Date(),
  });
});

module.exports = { uploadImage };