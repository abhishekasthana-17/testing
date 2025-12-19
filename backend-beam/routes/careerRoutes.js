const express = require('express');
const multer = require('multer');
const careerController = require('../controllers/careerApplicationController');

const router = express.Router();

// Multer setup for in-memory file handling
const storage = multer.memoryStorage();
const upload = multer({ storage });

// POST route for career applications with file support
router.post(
  '/career-apply',
  upload.fields([
    { name: 'cv', maxCount: 1 },
    { name: 'coverLetter', maxCount: 1 }
  ]),
  careerController.handleCareerApplication
);

module.exports = router;
