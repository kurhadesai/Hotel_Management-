const express = require("express");
const { submitMessage, getMessages, deleteMessage } = require("../controllers/contactController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/", submitMessage);
router.get("/", protect, getMessages);
router.delete("/:id", protect, deleteMessage);

module.exports = router;
