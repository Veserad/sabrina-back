const jwt = require("jsonwebtoken");
function verifyToken(req, res, next) {
  const header = req.headers.authorization;
  if (!header) {
    return res
      .status(401)
      .json({ message: "No se ha proporcionado un token de autorización" });
  }
  const token = header.split(" ")[1];
  jwt.verify(token, "SergioProjectUsers", function (error, payload) {
    if (error) {
      return res.status(401).json({ error: error.message });
    }
    console.log("payload:", payload);
    next();
  });
}
module.exports = verifyToken;
