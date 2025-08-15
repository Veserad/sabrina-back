var express = require("express");
var router = express.Router();
const categoryControllers = require("../controllers/category.Controllers");
const verifyToken = require("../config/auth");
/* GET users listing. */
router.post("/", verifyToken, categoryControllers.createCategory);

module.exports = router;
