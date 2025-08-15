var express = require("express");
var router = express.Router();
const userControllers = require("../controllers/userControllers");

/* GET users listing. */
router.post("/", userControllers.createUser);

router.post("/login", userControllers.loginUser);
// router.post("/login", (req, res) => {
//   console.log("POST /users/login recibido");
//   res.json({ token: "token-de-prueba" });
// });

module.exports = router;
