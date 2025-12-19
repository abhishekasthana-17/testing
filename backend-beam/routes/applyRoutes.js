const express = require('express');
const multer = require('multer');
const applyController = require('../controllers/applyController');

const router = express.Router();

// Multer setup for in-memory file handling
const storage = multer.memoryStorage();
const upload = multer({ storage });

// POST /api/apply - Submit job application with file support
router.post(
  '/apply',
  upload.fields([
    { name: 'cv', maxCount: 1 },
    { name: 'coverLetter', maxCount: 1 }
  ]),
  applyController.handleApplySubmission
);

module.exports = router;
