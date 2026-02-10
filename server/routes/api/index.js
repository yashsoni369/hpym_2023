const { Router } = require('express')
const apiRouter = new Router();

const setupSSLRoutes = require('./regs.routes')
const setupAdmin = require('./admin.routes.js')
const setupEvents = require('./events.routes')


setupSSLRoutes(apiRouter);
setupAdmin(apiRouter);
setupEvents(apiRouter);


module.exports = apiRouter
