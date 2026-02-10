const logger = require('../utility/logger').logger;
const eventModel = require('../models/event');
const registerationModel = require('../models/registeration');
const mongoose = require('mongoose');

const eventService = {};

eventService.createEvent = async (req, res) => {
    try {
        var eventData = {
            name: req.body.name,
            description: req.body.description,
            date: req.body.date,
            location: req.body.location,
            organizer: req.body.organizer,
            maxCapacity: req.body.maxCapacity || 0,
            category: req.body.category || 'Other',
            status: req.body.status || 'Draft',
            isActive: req.body.isActive !== undefined ? req.body.isActive : true
        };
        var event = await eventModel.create(eventData);
        return { statusCode: 201, message: 'Event Created Successfully', data: event, res }
    } catch (e) {
        logger.error('Create Event Error ', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e }
    }
}

eventService.getAllEvents = async (req, res) => {
    try {
        var query = {};
        if (req.query.status) {
            query.status = req.query.status;
        }
        if (req.query.category) {
            query.category = req.query.category;
        }
        if (req.query.isActive !== undefined) {
            query.isActive = req.query.isActive === 'true';
        }
        var events = await eventModel.find(query).sort({ date: -1 });
        return { statusCode: 200, message: 'All Events', data: events, res }
    } catch (e) {
        logger.error('Get All Events Error ', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e }
    }
}

eventService.getEventById = async (req, res) => {
    try {
        var event = await eventModel.findById(req.params.id);
        if (!event) {
            return { statusCode: 404, message: 'Event Not Found', data: '', res }
        }
        return { statusCode: 200, message: 'Event Details', data: event, res }
    } catch (e) {
        logger.error('Get Event By Id Error ', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e }
    }
}

eventService.updateEvent = async (req, res) => {
    try {
        var event = await eventModel.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!event) {
            return { statusCode: 404, message: 'Event Not Found', data: '', res }
        }
        return { statusCode: 200, message: 'Event Updated Successfully', data: event, res }
    } catch (e) {
        logger.error('Update Event Error ', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e }
    }
}

eventService.deleteEvent = async (req, res) => {
    try {
        var event = await eventModel.findByIdAndDelete(req.params.id);
        if (!event) {
            return { statusCode: 404, message: 'Event Not Found', data: '', res }
        }
        return { statusCode: 200, message: 'Event Deleted Successfully', data: event, res }
    } catch (e) {
        logger.error('Delete Event Error ', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e }
    }
}

eventService.getEventStats = async (req, res) => {
    try {
        var eventId = mongoose.Types.ObjectId(req.params.id);
        var event = await eventModel.findById(req.params.id);
        if (!event) {
            return { statusCode: 404, message: 'Event Not Found', data: '', res }
        }

        var stats = await registerationModel.aggregate([
            {
                '$match': { 'eventId': eventId }
            },
            {
                '$lookup': {
                    'from': 'samparks',
                    'localField': 'samparkId',
                    'foreignField': '_id',
                    'as': 'sampark'
                }
            },
            {
                '$unwind': { 'path': '$sampark' }
            },
            {
                '$group': {
                    '_id': null,
                    'totalRegistrations': { '$sum': 1 },
                    'newMembers': {
                        '$sum': { '$cond': [{ '$eq': ['$isNew', true] }, 1, 0] }
                    },
                    'existingMembers': {
                        '$sum': { '$cond': [{ '$eq': ['$isNew', false] }, 1, 0] }
                    },
                    'byBus': {
                        '$sum': { '$cond': [{ '$eq': ['$transport', 'Bus'] }, 1, 0] }
                    },
                    'bySelf': {
                        '$sum': { '$cond': [{ '$eq': ['$transport', 'Self'] }, 1, 0] }
                    },
                    'totalSeva': { '$sum': '$seva' }
                }
            }
        ]);

        var result = {
            event: event,
            stats: stats.length > 0 ? stats[0] : {
                totalRegistrations: 0,
                newMembers: 0,
                existingMembers: 0,
                byBus: 0,
                bySelf: 0,
                totalSeva: 0
            }
        };

        return { statusCode: 200, message: 'Event Stats', data: result, res }
    } catch (e) {
        logger.error('Get Event Stats Error ', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e }
    }
}

eventService.getPublishedEvents = async (req, res) => {
    try {
        var events = await eventModel.find({ status: 'Published', isActive: true }).sort({ date: 1 });
        return { statusCode: 200, message: 'Published Events', data: events, res }
    } catch (e) {
        logger.error('Get Published Events Error ', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e }
    }
}

module.exports = eventService;
