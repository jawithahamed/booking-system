const express = require("express");
const Booking = require("../models/Booking");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { service, date, timeSlot } = req.body;
    const booking = await Booking.create({
      user: req.user.id,
      service,
      date,
      timeSlot,
    });
    res.status(201).json(booking);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Slot already booked" });
    }
    res.status(500).json({ message: err.message });
  }
});

router.get("/my", auth, async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id });
  res.json(bookings);
});

module.exports = router;