const express = require('express');

const bodyParser = require('body-parser');
const cors = require('cors');

require('dotenv').config();

const initRoutes = require('./routes');
require('./config/db.mongo');
const logger = require('./utility/logger');

function createApp() {
  const app = express();

  app.use(cors());
  app.use(
    bodyParser.urlencoded({
      extended: true
    })
  );
  app.use(bodyParser.json());
  app.use(logger.logRequest);

  initRoutes(app);

  return app;
}

module.exports = { createApp };

