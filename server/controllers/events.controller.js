const eventsService = require('../services/events.service');
const responseHelper = require('../utility/responseHelper');

const eventsController = {};

eventsController.create = async (req, res) => {
  const response = await eventsService.create(req, res);
  responseHelper.sendResponse(response);
};

eventsController.list = async (req, res) => {
  const response = await eventsService.list(req, res);
  responseHelper.sendResponse(response);
};

eventsController.getById = async (req, res) => {
  const response = await eventsService.getById(req, res);
  responseHelper.sendResponse(response);
};

eventsController.update = async (req, res) => {
  const response = await eventsService.update(req, res);
  responseHelper.sendResponse(response);
};

module.exports = eventsController;

