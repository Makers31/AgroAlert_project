const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");
const { calculateSuggestedPrice, getNearbyUsers } = require("../services/marketService");

// @desc    Get all products on the market
// @route   GET /api/market
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const products = await prisma.product.findMany({
    include: { farmer: { select: { id: true, firstName: true, lastName: true, location: true } } },
    orderBy: { createdAt: "desc" },
  });
  res.json(products);
});

// @desc    Create a new product listing
// @route   POST /api/market
// @access  Private
const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, quantity, category, imageUrl } = req.body;

  // Calculate suggested price based on category and farmer location
  const farmer = await prisma.user.findUnique({ where: { id: req.user.id } });
  const suggestedPrice = calculateSuggestedPrice(category, farmer?.location || "");

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price: parseFloat(price) || suggestedPrice,
      quantity: parseInt(quantity),
      category,
      imageUrl,
      farmerId: req.user.id,
    },
  });

  res.status(201).json(product);
});

// @desc    Create an order
// @route   POST /api/market/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || product.quantity < quantity) {
    res.status(400);
    throw new Error("Product not available in sufficient quantity");
  }

  const order = await prisma.order.create({
    data: {
      productId,
      buyerId: req.user.id,
      quantity: parseInt(quantity),
      totalPrice: product.price * quantity,
    },
  });

  res.status(201).json(order);
});

// @desc    Get suggested price for a product category
// @route   GET /api/market/suggested-price
// @access  Public
const getSuggestedPrice = asyncHandler(async (req, res) => {
  const { category, region } = req.query;
  const price = calculateSuggestedPrice(category || "maize", region || "");
  res.json({ category, region, suggestedPrice: price });
});

// @desc    Get nearby farmers/buyers
// @route   GET /api/market/nearby
// @access  Private
const getNearby = asyncHandler(async (req, res) => {
  const { lat, lon, radiusKm } = req.query;
  if (!lat || !lon) {
    res.status(400);
    throw new Error("Latitude and longitude are required");
  }

  const users = await getNearbyUsers(parseFloat(lat), parseFloat(lon), parseInt(radiusKm) || 50);
  res.json({ nearbyUsers: users, count: users.length });
});

module.exports = { getProducts, createProduct, createOrder, getSuggestedPrice, getNearby };