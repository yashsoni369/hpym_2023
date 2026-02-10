const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    location: { type: String, default: '' },
    startAt: { type: Date, required: true },
    endAt: { type: Date, required: true },
    capacity: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
    registrationOpen: { type: Boolean, default: true },
    isArchived: { type: Boolean, default: false }
  },
  { timestamps: true }
);

eventSchema.index({ isArchived: 1, isPublished: 1, startAt: 1 });

module.exports = mongoose.model('event', eventSchema, 'events');

