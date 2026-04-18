
const jwt = require("jsonwebtoken");
require("dotenv").config();

const PORT = process.env.PORT || 5000;  





// ============ JWT AUTH MIDDLEWARE ============
// This function checks if the request has a valid JWT token
// and attaches the user info to req.user
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // "Bearer <token>"

  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "ration_management_secret_key_2026"); 
    req.user = decoded; // { id, username, role, name }
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token." });
  }
}

module.exports = authenticateToken;

