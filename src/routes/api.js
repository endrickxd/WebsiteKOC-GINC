const express = require('express');
const router = express.Router();

const upload = require('../middlewares/upload');
const quoteController = require('../controllers/quoteController');
const jobController = require('../controllers/jobController');
const reviewController = require('../controllers/reviewController');

router.get('/reviews', reviewController.getReviews);
router.post('/reviews', upload.single('image'), reviewController.createReview);

router.post('/quote', quoteController.sendQuoteRequest);

router.post('/careers', upload.single('resume'), jobController.submitJobApplication);

module.exports = router;
