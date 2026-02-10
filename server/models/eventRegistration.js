const mongoose = require('mongoose');

const eventRegistrationSchema = new mongoose.Schema(
  {
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'event', required: true },

    firstName: { type: String, required: true, trim: true },
    middleName: { type: String, default: '', trim: true },
    lastName: { type: String, required: true, trim: true },
    mobileNo: { type: String, required: true, trim: true },
    gender: { type: String, default: '' },
    dob: { type: Date },

    sabha: { type: String, default: '' },
    transport: { type: String, enum: ['Bus', 'Self'], default: 'Bus' },

    isNew: { type: Boolean, default: false },
    seva: { type: Number, default: 0 },

    isCancelled: { type: Boolean, default: false },
    cancelledAt: { type: Date }
  },
  { timestamps: true }
);

eventRegistrationSchema.index({ eventId: 1, mobileNo: 1 }, { unique: true });
eventRegistrationSchema.index({ eventId: 1, isCancelled: 1, createdAt: -1 });

module.exports = mongoose.model(
  'eventRegistration',
  eventRegistrationSchema,
  'event_registrations'
);

