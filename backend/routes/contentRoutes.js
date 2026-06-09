const express = require('express');
const router = express.Router();
const {
  getFeatures,
  getTestimonials,
  getFaqs,
} = require('../controllers/contentController');

router.get('/features', getFeatures);
router.get('/testimonials', getTestimonials);
router.get('/faqs', getFaqs);

module.exports = router;
