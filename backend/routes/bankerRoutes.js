/**
 * Banker's Algorithm Routes
 */

const express = require('express');
const router = express.Router();
const { runSimulation, processRequest, getNeed } = require('../controllers/bankerController');

router.post('/run', runSimulation);
router.post('/request', processRequest);
router.post('/calculate-need', getNeed);

module.exports = router;
