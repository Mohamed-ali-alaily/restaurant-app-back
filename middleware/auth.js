
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).send("Access Denied: No Token");
  }

  // Bearer TOKEN
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).send("Access Denied: Token malformed");
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).send("Invalid Token");
  }
};
