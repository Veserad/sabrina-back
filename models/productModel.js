const mongoose = require("../config/mongoose");

const productSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  quantity: { type: Number, required: true, min: 0 },
  price: { type: Number, required: true, min: 0 },
  category: {
    type: mongoose.Schema.ObjectId,
    ref: "categorias",
    required: true,
  },
});

const formatter = new Intl.NumberFormat("es-Ar", {
  style: "currency",
  currency: "ARS",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

productSchema.virtual("cuotas").get(function () {
  const valorCuota = this.price / 3;
  return `3 CUOTAS SIN INTERÉS DE ${formatter.format(valorCuota)}`;
});

productSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("productos", productSchema);
