const mongoose = require('mongoose');

var event = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    organizer: { type: String },
    maxCapacity: { type: Number, default: 0 },
    category: { type: String, enum: ['Mahotsav', 'Sabha', 'Shibir', 'Seminar', 'Sports', 'Other'], default: 'Other' },
    status: { type: String, enum: ['Draft', 'Published', 'Completed', 'Cancelled'], default: 'Draft' },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("event", event, "events");
