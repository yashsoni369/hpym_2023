const logger = require('../utility/logger').logger;
const eventModel = require('../models/event');
const mongoose = require('mongoose');

const eventService = {};

// Create a new event
eventService.createEvent = async (req, res) => {
    try {
        const eventData = req.body;
        const event = await eventModel.create(eventData);
        return { statusCode: 201, message: 'Event created successfully', data: event, res };
    } catch (e) {
        logger.error('Error creating event:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

// Get all events with optional filters
eventService.getAllEvents = async (req, res) => {
    try {
        const { status, eventType, sabhaName, isActive, fromDate, toDate } = req.query;
        let query = {};

        if (status) {
            query.status = status;
        }
        if (eventType) {
            query.eventType = eventType;
        }
        if (sabhaName) {
            query.sabhaName = sabhaName;
        }
        if (isActive !== undefined) {
            query.isActive = isActive === 'true';
        }
        if (fromDate || toDate) {
            query.eventDate = {};
            if (fromDate) {
                query.eventDate.$gte = new Date(fromDate);
            }
            if (toDate) {
                query.eventDate.$lte = new Date(toDate);
            }
        }

        const events = await eventModel.find(query).sort({ eventDate: -1 });
        const totalRecords = await eventModel.countDocuments(query);

        return { statusCode: 200, message: 'Events list', data: { events, totalRecords }, res };
    } catch (e) {
        logger.error('Error getting events:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

// Get a single event by ID
eventService.getEventById = async (req, res) => {
    try {
        const eventId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return { statusCode: 400, message: 'Invalid event ID', data: '', res };
        }

        const event = await eventModel.findById(eventId);

        if (!event) {
            return { statusCode: 404, message: 'Event not found', data: '', res };
        }

        return { statusCode: 200, message: 'Event details', data: event, res };
    } catch (e) {
        logger.error('Error getting event by ID:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

// Update an event
eventService.updateEvent = async (req, res) => {
    try {
        const eventId = req.params.id;
        const updateData = req.body;

        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return { statusCode: 400, message: 'Invalid event ID', data: '', res };
        }

        const event = await eventModel.findByIdAndUpdate(
            eventId,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!event) {
            return { statusCode: 404, message: 'Event not found', data: '', res };
        }

        return { statusCode: 200, message: 'Event updated successfully', data: event, res };
    } catch (e) {
        logger.error('Error updating event:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

// Delete an event
eventService.deleteEvent = async (req, res) => {
    try {
        const eventId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return { statusCode: 400, message: 'Invalid event ID', data: '', res };
        }

        const event = await eventModel.findByIdAndDelete(eventId);

        if (!event) {
            return { statusCode: 404, message: 'Event not found', data: '', res };
        }

        return { statusCode: 200, message: 'Event deleted successfully', data: event, res };
    } catch (e) {
        logger.error('Error deleting event:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

// Get upcoming events
eventService.getUpcomingEvents = async (req, res) => {
    try {
        const currentDate = new Date();
        const events = await eventModel.find({
            eventDate: { $gte: currentDate },
            status: 'Published',
            isActive: true
        }).sort({ eventDate: 1 }).limit(10);

        return { statusCode: 200, message: 'Upcoming events', data: events, res };
    } catch (e) {
        logger.error('Error getting upcoming events:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

// Get past events
eventService.getPastEvents = async (req, res) => {
    try {
        const currentDate = new Date();
        const events = await eventModel.find({
            eventDate: { $lt: currentDate },
            isActive: true
        }).sort({ eventDate: -1 }).limit(10);

        return { statusCode: 200, message: 'Past events', data: events, res };
    } catch (e) {
        logger.error('Error getting past events:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

// Update event status
eventService.updateEventStatus = async (req, res) => {
    try {
        const eventId = req.params.id;
        const { status } = req.body;

        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return { statusCode: 400, message: 'Invalid event ID', data: '', res };
        }

        if (!['Draft', 'Published', 'Cancelled', 'Completed'].includes(status)) {
            return { statusCode: 400, message: 'Invalid status value', data: '', res };
        }

        const event = await eventModel.findByIdAndUpdate(
            eventId,
            { $set: { status } },
            { new: true }
        );

        if (!event) {
            return { statusCode: 404, message: 'Event not found', data: '', res };
        }

        return { statusCode: 200, message: 'Event status updated successfully', data: event, res };
    } catch (e) {
        logger.error('Error updating event status:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

// Get events by type
eventService.getEventsByType = async (req, res) => {
    try {
        const eventType = req.params.type;
        const events = await eventModel.find({
            eventType,
            isActive: true
        }).sort({ eventDate: -1 });

        return { statusCode: 200, message: `${eventType} events`, data: events, res };
    } catch (e) {
        logger.error('Error getting events by type:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

// Get events statistics
eventService.getEventStats = async (req, res) => {
    try {
        const totalEvents = await eventModel.countDocuments({ isActive: true });
        const publishedEvents = await eventModel.countDocuments({ status: 'Published', isActive: true });
        const upcomingEvents = await eventModel.countDocuments({
            eventDate: { $gte: new Date() },
            status: 'Published',
            isActive: true
        });
        const completedEvents = await eventModel.countDocuments({ status: 'Completed', isActive: true });

        const eventsByType = await eventModel.aggregate([
            { $match: { isActive: true } },
            { $group: { _id: '$eventType', count: { $sum: 1 } } }
        ]);

        return {
            statusCode: 200,
            message: 'Event statistics',
            data: {
                totalEvents,
                publishedEvents,
                upcomingEvents,
                completedEvents,
                eventsByType
            },
            res
        };
    } catch (e) {
        logger.error('Error getting event stats:', e);
        return { statusCode: 500, message: 'Internal Server Error', data: '', res, error: e };
    }
};

module.exports = eventService;
