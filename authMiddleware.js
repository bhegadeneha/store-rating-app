const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {

  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "No Token"
    });
  }

  try {

    const decoded =
      jwt.verify(token, "secretkey");

    req.user = decoded;

    next();

  } catch {

    return res.status(401).json({
      message: "Invalid Token"
    });
  }
};

module.exports = verifyToken;