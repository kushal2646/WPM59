const mongoose = require('mongoose');

// --- Opening Times Subdocument Schema ---
const openingTimeSchema = new mongoose.Schema({
  days: { type: String, required: true },
  opening: String,
  closing: String,
  closed: { type: Boolean, required: true }
});

// --- Reviews Subdocument Schema ---
const reviewSchema = new mongoose.Schema({
  author: String,
  rating: {
    type: Number,
    required: true,
    min: 0,
    max: 5
  },
  reviewText: String,
  createdOn: { type: Date, default: Date.now }
});

// --- Main Location Schema ---
const locationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  address: String,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  facilities: [String],
  coords: {
    type: {
      type: String,
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      index: '2dsphere'
    }
  },
  openingTimes: [openingTimeSchema],
  reviews: [reviewSchema]
});

// ✅ Create model & export it
const Location = mongoose.model('Location', locationSchema);
module.exports = Location;
