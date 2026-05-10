const Expert  = require('../models/Expert');
const Booking = require('../models/booking');

const createBooking = async (req, res, next) => {
  try {
    const { expertId, name, email, phone, date, timeSlot, notes } = req.body;

    const updatedExpert = await Expert.findOneAndUpdate(
      {
        _id: expertId,
        timeSlots: { $elemMatch: { date, time: timeSlot, isBooked: false } },
      },
      { $set: { 'timeSlots.$[slot].isBooked': true } },
      {
        arrayFilters: [{ 'slot.date': date, 'slot.time': timeSlot, 'slot.isBooked': false }],
        new: true,
      }
    );

    if (!updatedExpert) {
      return res.status(409).json({
        error: 'This time slot is already booked. Please choose another.',
      });
    }

    const booking = await Booking.create({ expertId, name, email, phone, date, timeSlot, notes });

    const io = req.app.get('io');
    io.emit('slot-booked', { expertId, date, timeSlot });

    res.status(201).json({ message: 'Booking confirmed successfully!', booking });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'This time slot is already booked.' });
    }
    next(err);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ['Pending', 'Confirmed', 'Completed'];
    if (!status || !allowed.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${allowed.join(', ')}` });
    }
    const booking = await Booking.findByIdAndUpdate(
      req.params.id, { status }, { new: true, runValidators: true }
    );
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.json({ message: 'Status updated', booking });
  } catch (err) { next(err); }
};

const getBookingsByEmail = async (req, res, next) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: 'Email query parameter is required' });

    const bookings = await Booking.find({ email: email.toLowerCase() })
      .populate('expertId', 'name category avatar rating')
      .sort({ createdAt: -1 });

    res.json({ bookings });
  } catch (err) { next(err); }
};

module.exports = { createBooking, updateBookingStatus, getBookingsByEmail };