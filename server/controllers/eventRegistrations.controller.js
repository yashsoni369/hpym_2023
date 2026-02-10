const eventRegistrationsService = require('../services/eventRegistrations.service');
const responseHelper = require('../utility/responseHelper');

const eventRegistrationsController = {};

eventRegistrationsController.register = async (req, res) => {
  const response = await eventRegistrationsService.register(req, res);
  responseHelper.sendResponse(response);
};

eventRegistrationsController.list = async (req, res) => {
  const response = await eventRegistrationsService.list(req, res);
  responseHelper.sendResponse(response);
};

eventRegistrationsController.cancel = async (req, res) => {
  const response = await eventRegistrationsService.cancel(req, res);
  responseHelper.sendResponse(response);
};

eventRegistrationsController.stats = async (req, res) => {
  const response = await eventRegistrationsService.stats(req, res);
  responseHelper.sendResponse(response);
};

module.exports = eventRegistrationsController;

