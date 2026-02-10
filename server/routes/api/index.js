const { Router } = require('express')
const apiRouter = new Router();

const setupSSLRoutes = require('./regs.routes')
const setupAdmin = require('./admin.routes.js')
const setupEventRoutes = require('./event.routes')


setupSSLRoutes(apiRouter);
setupAdmin(apiRouter);
setupEventRoutes(apiRouter);


module.exports = apiRouter