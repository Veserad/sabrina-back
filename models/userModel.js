const bcrypt = require("bcrypt");
const mongoose = require("../config/mongoose");

const userSchema = mongoose.Schema({
  name: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: {
    type: String,
    required: true,
    validator: {
      validate: function (value) {
        const validar = /^(?=.*[a-z])(?=.*[A-A])(?=.*\d)(?=.*\W).{4,16}$/;
        return validar.test(value);
      },
      message:
        "Password must be between 4 and 16 characters long, contain at least one uppercase letter, one lowecase letter, one digit, and one special character.",
    },
  },
  phone: { type: String, required: true, unique: true },
});

userSchema.pre("save", function (next) {
  this.password = bcrypt.hashSync(this.password, 15);
  next();
});

module.exports = mongoose.model("usuarios", userSchema);
