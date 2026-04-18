const { body } = require("express-validator");

// ================= LOGIN VALIDATION =================
exports.loginValidation = [
  body("username")
    .trim()
    .notEmpty().withMessage("Username is required")
    .isLength({ min: 3 }).withMessage("Username must be at least 3 characters"),

  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
];

// ================= USER REGISTRATION =================
exports.userRegisterValidation = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required"),

  body("mobile")
    .notEmpty().withMessage("Mobile number is required")
    .isMobilePhone("en-IN").withMessage("Invalid mobile number"),

  body("aadhaar")
    .notEmpty().withMessage("Aadhaar is required")
    .isLength({ min: 12, max: 12 }).withMessage("Aadhaar must be 12 digits")
    .isNumeric().withMessage("Aadhaar must contain only numbers"),

  body("rationCardNo")
    .notEmpty().withMessage("Ration card number is required"),

  body("cardType")
    .isIn(["APL", "BPL", "AAY", "PHH"]).withMessage("Invalid card type"),

  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),

  body("username")
    .trim()
    .notEmpty().withMessage("Username is required")
    .isLength({ min: 3 }).withMessage("Username must be at least 3 characters"),

  body("familyMembers")
    .optional()
    .isInt({ min: 1 }).withMessage("Family members must be a positive number"),

  body("pincode")
    .optional()
    .isLength({ min: 6, max: 6 }).withMessage("Pincode must be 6 digits")
    .isNumeric().withMessage("Pincode must contain only numbers"),
];

// ================= SHOPKEEPER REGISTRATION =================
exports.shopkeeperRegisterValidation = [
  body("ownerName")
    .trim()
    .notEmpty().withMessage("Owner name is required"),

  body("mobile")
    .notEmpty().withMessage("Mobile is required")
    .isMobilePhone("en-IN").withMessage("Invalid mobile number"),

  body("aadhaar")
    .notEmpty().withMessage("Aadhaar is required")
    .isLength({ min: 12, max: 12 }).withMessage("Aadhaar must be 12 digits")
    .isNumeric().withMessage("Aadhaar must contain only numbers"),

  body("shopName")
    .trim()
    .notEmpty().withMessage("Shop name is required"),

  body("licenseNo")
    .trim()
    .notEmpty().withMessage("License number is required"),

  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),

  body("username")
    .trim()
    .notEmpty().withMessage("Username is required")
    .isLength({ min: 3 }).withMessage("Username must be at least 3 characters"),

  body("pincode")
    .optional()
    .isLength({ min: 6, max: 6 }).withMessage("Pincode must be 6 digits")
    .isNumeric().withMessage("Pincode must contain only numbers"),
];
