const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");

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

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price: parseFloat(price),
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

module.exports = { getProducts, createProduct, createOrder };