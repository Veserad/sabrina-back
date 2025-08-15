const bcrypt = require("bcrypt");
const userSchema = require("../models/userModel");
const jwt = require("jsonwebtoken");

const createUser = async (req, res, next) => {
  try {
    const { name, lastName, email, password, phone } = req.body;
    const newUser = new userSchema({
      name,
      lastName,
      email,
      password,
      phone,
    });
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    console.log("error: ", error);
    next(error);
  }
};

const loginUser = async (req, res, next) => {
  console.log("loginUser ejecutándose");
  try {
    const { email, password } = req.body;
    const user = await userSchema.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ message: "Incorrect username and/or password" });
    }
    if (!bcrypt.compareSync(password, user.password)) {
      return res
        .status(404)
        .json({ message: "Incorrect username and/or password" });
    }
    const token = jwt.sign({ id: user._id }, "SergioProjectUsers", {
      expiresIn: "1h",
    });
    res.status(200).json({
      token,
      message: "Login successful",
      userId: user._id,
      nombre: user.name,
    });
  } catch (error) {
    console.log("error: ", error);
    next(error);
  }
};

module.exports = { createUser, loginUser };
