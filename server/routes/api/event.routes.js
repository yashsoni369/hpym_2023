const eventController = require('../../controllers/event.controller.js');

module.exports = router => {
    router.post('/events', eventController.createEvent);
    router.get('/events', eventController.getAllEvents);
    router.get('/events/published', eventController.getPublishedEvents);
    router.get('/events/:id', eventController.getEventById);
    router.put('/events/:id', eventController.updateEvent);
    router.delete('/events/:id', eventController.deleteEvent);
    router.get('/events/:id/stats', eventController.getEventStats);
}
