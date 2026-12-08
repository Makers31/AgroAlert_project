const z = require("zod");

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    res.status(400).json({
      message: "Validation error",
      errors: error.errors.map((e) => ({ path: e.path.join("."), message: e.message })),
    });
  }
};

module.exports = { validate, z };