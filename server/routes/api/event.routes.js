const eventController = require('../../controllers/event.controller');

module.exports = router => {
    // Create a new event
    router.post('/events', eventController.createEvent);

    // Get all events with optional filters
    router.get('/events', eventController.getAllEvents);

    // Get upcoming events
    router.get('/events/upcoming', eventController.getUpcomingEvents);

    // Get past events
    router.get('/events/past', eventController.getPastEvents);

    // Get event statistics
    router.get('/events/stats', eventController.getEventStats);

    // Get events by type
    router.get('/events/type/:type', eventController.getEventsByType);

    // Get a single event by ID
    router.get('/events/:id', eventController.getEventById);

    // Update an event
    router.put('/events/:id', eventController.updateEvent);

    // Update event status
    router.put('/events/:id/status', eventController.updateEventStatus);

    // Delete an event
    router.delete('/events/:id', eventController.deleteEvent);
};
