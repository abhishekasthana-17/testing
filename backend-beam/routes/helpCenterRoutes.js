const express = require('express');
const helpCenterController = require('../controllers/helpCenterController');

const router = express.Router();

// POST route for Help Center requests
router.post('/help-center', helpCenterController.handleHelpCenterSubmission);

module.exports = router;