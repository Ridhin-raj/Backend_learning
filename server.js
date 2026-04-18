/* ======================================================
   MAIN SERVER — Express.js Backend
   ======================================================
   Indian Ration Management System
   
   Starts the Express server on port 5000
   Connects to MySQL database
   Sets up JWT authentication middleware
   Mounts route files for auth, user, shopkeeper, admin
   ====================================================== */

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const path = require("path");
require("dotenv").config();
const helmet = require("helmet");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 5000;



// ============ MIDDLEWARE ============
const authenticateToken = require("./middleware/authMiddleware");
const requireRole = require("./middleware/roleMiddleware");

// Parse JSON request bodies
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

app.use(helmet()); // Basic security headers

// Enable CORS (allows frontend to call backend)
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5180", "http://localhost:3000"],
  credentials: true,
}));

// Serve uploaded files (ration card images)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use((err, req, res, next) => {
  console.error("Global Error:", err);

  // Multer file error
  if (err.message === "Only images are allowed") {
    return res.status(400).json({ message: err.message });
  }

  // JWT errors (optional handling)
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ message: "Invalid token" });
  }

  // Default fallback
  res.status(500).json({
    message: "Something went wrong on the server",
  });
});


// ============ ROUTES ============

// Auth routes (login, register) — NO authentication needed
app.use("/api/auth",  require("./routes/auth"));

// User routes — requires 'user' role
app.use("/api/user", authenticateToken, requireRole("user"), require("./routes/user"));

// Shopkeeper routes — requires 'shopkeeper' role
app.use("/api/shopkeeper", authenticateToken, requireRole("shopkeeper"), require("./routes/shopkeeper"));

// Admin routes — requires 'admin' role
app.use("/api/admin", authenticateToken, requireRole("admin"), require("./routes/admin"));

// ============ HEALTH CHECK ============
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Ration Management API is running" });
});

// ============ CREATE UPLOADS FOLDER ============
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// ============ START SERVER ============
app.listen(PORT, () => {
  console.log(`
 
     in Ration Management System Backend         
     Server running on: http://localhost:${PORT} 
     API Base URL: http://localhost:${PORT}/api   
  
  `);
});
