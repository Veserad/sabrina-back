const mongoose = require("../config/mongoose");

const categorySchema = mongoose.Schema({
  name: { type: String, required: true, unique: true },
});

module.exports = mongoose.model("categorias", categorySchema);
