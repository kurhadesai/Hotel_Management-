const express = require("express");
const {
  createBooking,
  getBookings,
  updateBookingStatus,
  deleteBooking,
} = require("../controllers/bookingController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/", createBooking);
router.get("/", protect, getBookings);
router.put("/:id", protect, updateBookingStatus);
router.delete("/:id", protect, deleteBooking);

module.exports = router;
