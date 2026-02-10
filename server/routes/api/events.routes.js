const eventsController = require('../../controllers/events.controller');
const eventRegistrationsController = require('../../controllers/eventRegistrations.controller');

module.exports = router => {
  // Events
  router.get('/events', eventsController.list);
  router.post('/events', eventsController.create);
  router.get('/events/:eventId', eventsController.getById);
  router.put('/events/:eventId', eventsController.update);

  // Event registrations
  router.get('/events/:eventId/registrations', eventRegistrationsController.list);
  router.post('/events/:eventId/registrations', eventRegistrationsController.register);
  router.get('/events/:eventId/stats', eventRegistrationsController.stats);
  router.post(
    '/events/:eventId/registrations/:registrationId/cancel',
    eventRegistrationsController.cancel
  );
};

