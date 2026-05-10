const mongoose = require('mongoose');

const timeSlotSchema = new mongoose.Schema({
  date: { type: String, required: true },
  time: { type: String, required: true },
  isBooked: { type: Boolean, default: false },
});

const expertSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Technology', 'Finance', 'Health', 'Legal', 'Marketing', 'Design', 'Business', 'Education'],
    },
    experience: { type: Number, required: [true, 'Experience is required'], min: 0 },
    rating: { type: Number, default: 4.0, min: 0, max: 5 },
    bio: { type: String, default: '' },
    avatar: { type: String, default: '' },
    hourlyRate: { type: Number, default: 100 },
    timeSlots: [timeSlotSchema],
  },
  { timestamps: true }
);

expertSchema.index({ name: 'text', bio: 'text' });

module.exports = mongoose.model('Expert', expertSchema);