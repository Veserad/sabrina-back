const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost:27017/Sabrina-Back")
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.log("MongoDB connection error: ", error.message));

module.exports = mongoose;
