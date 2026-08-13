const { ContactMessage } = require("../models");
const asyncHandler = require("../utils/asyncHandler");

// @desc    Submit the public contact form
// @route   POST /api/contact
// @access  Public
const submitMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "name, email and message are required" });
  }

  const entry = await ContactMessage.create({ name, email, message });
  res.status(201).json({ success: true, message: "Message sent successfully", data: entry });
});

// @desc    Get all contact/enquiry messages (admin)
// @route   GET /api/contact
// @access  Private
const getMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.findAll({ order: [["id", "DESC"]] });
  res.json({ success: true, count: messages.length, data: messages });
});

// @desc    Delete a contact message (admin)
// @route   DELETE /api/contact/:id
// @access  Private
const deleteMessage = asyncHandler(async (req, res) => {
  const entry = await ContactMessage.findByPk(req.params.id);
  if (!entry) {
    return res.status(404).json({ success: false, message: "Message not found" });
  }
  await entry.destroy();
  res.json({ success: true, message: "Message deleted" });
});

module.exports = { submitMessage, getMessages, deleteMessage };
