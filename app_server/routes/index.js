const express = require('express');
const router = express.Router();
const ctrlLocations = require('../controllers/locations');

// Home page
router.get('/', ctrlLocations.homelist);

// Location info page
router.get('/location/:locationid', ctrlLocations.locationInfo);

// Add review page
router.get('/location/:locationid/review/new', ctrlLocations.addReview);

// About page
router.get('/about', ctrlLocations.about);

// POST review (optional, if you want to save reviews)
router.post('/location/:locationid/review/new', (req, res) => {
  // For now, just redirect to location info
  res.redirect(`/location/${req.params.locationid}`);
});

module.exports = router;
