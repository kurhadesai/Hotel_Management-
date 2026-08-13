const jwt = require("jsonwebtoken");
const { AdminUser } = require("../models");

// Verifies the JWT sent in the Authorization header and attaches the admin to req.admin
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ success: false, message: "Not authorized. No token provided." });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const admin = await AdminUser.findByPk(decoded.id, {
      attributes: { exclude: ["password"] },
    });

    if (!admin) {
      return res.status(401).json({ success: false, message: "Not authorized. Admin no longer exists." });
    }

    req.admin = admin;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Not authorized. Invalid or expired token." });
  }
};

module.exports = { protect };
