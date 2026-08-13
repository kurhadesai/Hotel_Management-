const express = require("express");
const { login, getMe, register } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/register", protect, register); // create additional admins (requires being logged in)

module.exports = router;
