const express = require('express');
const router = express.Router();
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../swagger.json'); // path to your JSON

router.use('/', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

module.exports = router;
