const { Booking, Room } = require("../models");
const asyncHandler = require("../utils/asyncHandler");

// @desc    Create a room booking
// @route   POST /api/bookings
// @access  Public
const createBooking = asyncHandler(async (req, res) => {
  const { roomId, guestName, guestEmail, guestPhone, checkIn, checkOut, guests } = req.body;

  if (!roomId || !guestName || !guestEmail || !checkIn || !checkOut) {
    return res.status(400).json({
      success: false,
      message: "roomId, guestName, guestEmail, checkIn and checkOut are required",
    });
  }

  const room = await Room.findByPk(roomId);
  if (!room) {
    return res.status(404).json({ success: false, message: "Room not found" });
  }

  if (new Date(checkOut) <= new Date(checkIn)) {
    return res.status(400).json({ success: false, message: "checkOut must be after checkIn" });
  }

  const booking = await Booking.create({
    roomId,
    guestName,
    guestEmail,
    guestPhone,
    checkIn,
    checkOut,
    guests: guests || 1,
  });

  res.status(201).json({ success: true, message: "Booking request received", data: booking });
});

// @desc    Get all bookings (admin)
// @route   GET /api/bookings
// @access  Private
const getBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.findAll({
    include: [{ model: Room, as: "room" }],
    order: [["id", "DESC"]],
  });
  res.json({ success: true, count: bookings.length, data: bookings });
});

// @desc    Update booking status (admin)
// @route   PUT /api/bookings/:id
// @access  Private
const updateBookingStatus = asyncHandler(async (req, res) => {
  const booking = await Booking.findByPk(req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }

  const { status } = req.body;
  if (!["pending", "confirmed", "cancelled"].includes(status)) {
    return res.status(400).json({ success: false, message: "Invalid status value" });
  }

  booking.status = status;
  await booking.save();

  res.json({ success: true, message: "Booking updated", data: booking });
});

// @desc    Delete a booking (admin)
// @route   DELETE /api/bookings/:id
// @access  Private
const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findByPk(req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }
  await booking.destroy();
  res.json({ success: true, message: "Booking deleted" });
});

module.exports = { createBooking, getBookings, updateBookingStatus, deleteBooking };
