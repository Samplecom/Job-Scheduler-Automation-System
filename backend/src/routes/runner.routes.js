const express = require('express');
const router = express.Router();

const { runJob } = require('../controllers/runner.controller');

// IMPORTANT: exact path
router.post('/run-job/:id', runJob);

module.exports = router;
