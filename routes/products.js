var express = require("express");
var router = express.Router();
const productControllers = require("../controllers/productControllers");
const verifyToken = require("../config/auth");

router.get("/", productControllers.getAllProducts);
router.post("/create", verifyToken, productControllers.createProduct);
router.get("/:id", productControllers.getProductById);
router.put("/:id", verifyToken, productControllers.updateProduct);
router.delete("/:id", verifyToken, productControllers.deleteProduct);

module.exports = router;
