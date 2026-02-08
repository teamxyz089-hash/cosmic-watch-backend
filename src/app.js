const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const errorHandler = require("./middleware/errorHandler");
const logger = require("./middleware/loggerMiddleware");
const app = express();

app.use(logger);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Mount API routes
app.use('/api', routes);

// Global error handler
app.use(errorHandler);

module.exports = { app };