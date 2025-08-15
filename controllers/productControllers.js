const productSchema = require("../models/productModel");

const createProduct = async (req, res, next) => {
  try {
    const { name, description, quantity, price, category } = req.body;
    const newProduct = new productSchema({
      name,
      description,
      quantity,
      price,
      category,
    });
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.log("error: ", error);
    next(error);
  }
};

const getAllProducts = async (req, res, next) => {
  const queryFind = {
    name: { $regex: `.*${req.query.buscar || ""}.*`, $options: "i" },
  };
  try {
    const products = await productSchema.find(queryFind).populate("category");
    res.status(200).json(products);
  } catch (error) {
    console.log("error: ", error);
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await productSchema.findById(req.params.id);
    res.status(200).json(product);
  } catch (error) {
    console.log("error: ", error);
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await productSchema.findByIdAndUpdate(
      req.params.id,
      req.body
    );
    res.status(200).json(product);
  } catch (error) {
    console.log("error: ", error);
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    await productSchema.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.log("error: ", error);
    next(error);
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
