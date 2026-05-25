const express = require('express');
const router = express.Router();

const upload = require('../middlewares/upload');
const quoteController = require('../controllers/quoteController');
const jobController = require('../controllers/jobController');
const reviewController = require('../controllers/reviewController');

// Reviews REST Endpoints
router.get('/reviews', reviewController.getReviews);
router.post('/reviews', reviewController.createReview);

// Quotation Submission Endpoint
router.post('/quote', quoteController.sendQuoteRequest);

// Career Application Endpoint (Multer process single file input 'resume')
router.post('/careers', upload.single('resume'), jobController.submitJobApplication);

module.exports = router;
