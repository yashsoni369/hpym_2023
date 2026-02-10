const mongoose = require('mongoose');

var event = new mongoose.Schema({
    'title': {
        type: String,
        required: true,
        trim: true
    },
    'description': {
        type: String,
        trim: true
    },
    'eventType': {
        type: String,
        enum: ['Sabha', 'Festival', 'Shibir', 'Satsang', 'Social', 'Service', 'Other'],
        default: 'Other'
    },
    'eventDate': {
        type: Date,
        required: true
    },
    'eventEndDate': {
        type: Date
    },
    'location': {
        type: String,
        trim: true
    },
    'address': {
        type: String,
        trim: true
    },
    'venue': {
        type: String,
        trim: true
    },
    'city': {
        type: String,
        trim: true
    },
    'pinCode': {
        type: String,
        trim: true
    },
    'maxCapacity': {
        type: Number,
        default: 0
    },
    'registrationRequired': {
        type: Boolean,
        default: false
    },
    'registrationDeadline': {
        type: Date
    },
    'registrationFee': {
        type: Number,
        default: 0
    },
    'contactPerson': {
        type: String,
        trim: true
    },
    'contactMobile': {
        type: String,
        trim: true
    },
    'contactEmail': {
        type: String,
        trim: true
    },
    'status': {
        type: String,
        enum: ['Draft', 'Published', 'Cancelled', 'Completed'],
        default: 'Draft'
    },
    'imageUrl': {
        type: String,
        trim: true
    },
    'attachments': [{
        type: String
    }],
    'targetAudience': {
        type: String,
        enum: ['All', 'Youth', 'Children', 'Families', 'Specific'],
        default: 'All'
    },
    'sabhaName': {
        type: String,
        trim: true
    },
    'mandalName': {
        type: String,
        trim: true
    },
    'additionalDetails': {
        type: String,
        trim: true
    },
    'isActive': {
        type: Boolean,
        default: true
    },
    'createdBy': {
        type: String,
        trim: true
    },
    'updatedBy': {
        type: String,
        trim: true
    }
}, { timestamps: true });

event.index({ 'eventDate': 1, 'status': 1 });
event.index({ 'eventType': 1, 'isActive': 1 });
event.index({ 'sabhaName': 1, 'eventDate': 1 });

module.exports = mongoose.model("event", event);
