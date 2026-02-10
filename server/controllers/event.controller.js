const eventService = require('../services/event.service');
const responseHelper = require('../utility/responseHelper');

const eventController = {};

eventController.createEvent = async (req, res) => {
    var response = await eventService.createEvent(req, res);
    responseHelper.sendResponse(response);
};

eventController.getAllEvents = async (req, res) => {
    var response = await eventService.getAllEvents(req, res);
    responseHelper.sendResponse(response);
};

eventController.getEventById = async (req, res) => {
    var response = await eventService.getEventById(req, res);
    responseHelper.sendResponse(response);
};

eventController.updateEvent = async (req, res) => {
    var response = await eventService.updateEvent(req, res);
    responseHelper.sendResponse(response);
};

eventController.deleteEvent = async (req, res) => {
    var response = await eventService.deleteEvent(req, res);
    responseHelper.sendResponse(response);
};

eventController.getUpcomingEvents = async (req, res) => {
    var response = await eventService.getUpcomingEvents(req, res);
    responseHelper.sendResponse(response);
};

eventController.getPastEvents = async (req, res) => {
    var response = await eventService.getPastEvents(req, res);
    responseHelper.sendResponse(response);
};

eventController.updateEventStatus = async (req, res) => {
    var response = await eventService.updateEventStatus(req, res);
    responseHelper.sendResponse(response);
};

eventController.getEventsByType = async (req, res) => {
    var response = await eventService.getEventsByType(req, res);
    responseHelper.sendResponse(response);
};

eventController.getEventStats = async (req, res) => {
    var response = await eventService.getEventStats(req, res);
    responseHelper.sendResponse(response);
};

module.exports = eventController;
