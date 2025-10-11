/* GET 'home' page */
const homelist = (req, res) => {
  res.render('locations-list', {
    title: 'Loc8r - find a place to work with wifi',
    pageHeader: {
      title: 'Loc8r',
      strapline: 'Find places to work with wifi near you!'
    },
    sidebar: "Looking for wifi and a seat? Loc8r helps you find places to work when out and about. Perhaps with coffee, cake or a pint? Let Loc8r help you find the place you're looking for.",               
    locations: [
      { slug: 'starcups', name: 'Starcups', address: '125 High Street, Reading, RG6 1PS', rating: 3, facilities: ['Hot drinks', 'Food', 'Premium wifi'], distance: '100m' },
      { slug: 'cafe-hero', name: 'Cafe Hero', address: '125 High Street, Reading, RG6 1PS', rating: 4, facilities: ['Hot drinks', 'Food', 'Premium wifi'], distance: '200m' },
      { slug: 'burger-queen', name: 'Burger Queen', address: '125 High Street, Reading, RG6 1PS', rating: 2, facilities: ['Food', 'Premium wifi'], distance: '250m' }
    ]
  });
};

/* GET 'Location info' page */
const locationInfo = (req, res) => {
  const locationSlug = req.params.locationid; // get the slug from URL

  const location = {
    slug: locationSlug,
    name: locationSlug.charAt(0).toUpperCase() + locationSlug.slice(1), // e.g., 'Starcups'
    address: '125 High Street, Reading, RG6 1PS',
    rating: 3,
    facilities: ['Hot drinks', 'Food', 'Premium wifi'],
    coords: { lat: 51.455041, lng: -0.9690884 },
    openingHours: [
      { days: 'Monday - Friday', opening: '7:00am', closing: '7:00pm', closed: false },
      { days: 'Saturday', opening: '8:00am', closing: '5:00pm', closed: false },
      { days: 'Sunday', closed: true }
    ],
    reviews: [
      { author: 'Simon Holmes', rating: 5, timestamp: '16 July 2013', reviewText: "What a great place. I can't say enough good things about it." },
      { author: 'Charlie Chaplin', rating: 3, timestamp: '16 June 2013', reviewText: "It was okay. Coffee wasn't great, but the wifi was fast." }
    ]
  };

  res.render('location-info', { title: location.name, location });
};

/* GET 'Add review' page */
const addReview = (req, res) => {
  const locationSlug = req.params.locationid; // get slug from URL
  const location = {
    slug: locationSlug,
    name: locationSlug.charAt(0).toUpperCase() + locationSlug.slice(1)
  };

  res.render('location-review-form', { title: `Add Review for ${location.name}`, location });
};

/* GET 'about' page */
const about = (req, res) => {
  res.render('generic-text', { title: 'About' });
};

module.exports = {
  homelist,
  locationInfo,
  addReview,
  about
};