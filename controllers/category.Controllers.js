const categoryModel = require("../models/categoryModel");

const createCategory = async function (req, res, next) {
  try {
    const { name } = req.body;
    const newCategory = new categoryModel({ name });
    const savedCategory = await newCategory.save();
    res.status(201).json(savedCategory);
  } catch (error) {
    console.log("error: ", error);
    next(error);
  }
};

module.exports = { createCategory };
