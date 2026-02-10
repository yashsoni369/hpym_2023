const mongoose = require('mongoose');

var registeration = new mongoose.Schema({
    samparkId: { type: mongoose.Schema.Types.ObjectId, ref: 'sampark' },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'event' },
    transport: { type: String, enum: ['Bus', 'Self'] },
    isNew: Boolean,
    seva: Number
}, { timestamps: true });

module.exports = mongoose.model("registeration", registeration,"hpym_2023_registerations");