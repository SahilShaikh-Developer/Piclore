const jwt = require("jsonwebtoken");
const { config } = require("../config/env");

async function identifyUser(req, res, next) {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Token not provided ,Unauthorized access",
    });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, config.jwtSecret);
  } catch {
    return res.status(401).json({
      message: "user not authorized",
    });
  }

  req.user = decoded;
  next();
}

module.exports = identifyUser;