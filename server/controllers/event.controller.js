const eventService = require('../services/event.service.js');
const responseHelper = require('../utility/responseHelper');

const eventController = {};

eventController.createEvent = async (req, res) => {
    var response = await eventService.createEvent(req, res);
    responseHelper.sendResponse(response)
}

eventController.getAllEvents = async (req, res) => {
    var response = await eventService.getAllEvents(req, res);
    responseHelper.sendResponse(response)
}

eventController.getEventById = async (req, res) => {
    var response = await eventService.getEventById(req, res);
    responseHelper.sendResponse(response)
}

eventController.updateEvent = async (req, res) => {
    var response = await eventService.updateEvent(req, res);
    responseHelper.sendResponse(response)
}

eventController.deleteEvent = async (req, res) => {
    var response = await eventService.deleteEvent(req, res);
    responseHelper.sendResponse(response)
}

eventController.getEventStats = async (req, res) => {
    var response = await eventService.getEventStats(req, res);
    responseHelper.sendResponse(response)
}

eventController.getPublishedEvents = async (req, res) => {
    var response = await eventService.getPublishedEvents(req, res);
    responseHelper.sendResponse(response)
}

module.exports = eventController;
