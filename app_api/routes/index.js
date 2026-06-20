const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(tripsController.tripsAddOne);

router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(tripsController.tripsUpdateOne)
  .delete(tripsController.tripsDeleteOne);

module.exports = router;