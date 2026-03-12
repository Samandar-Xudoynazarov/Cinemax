const router = require('express').Router();
const { getMovies, getMovie, getTrending, getFeatured, getGenres } = require('../controllers/movie.controller');
const { optionalAuth } = require('../middleware/auth.middleware');

router.get('/', getMovies);
router.get('/trending', getTrending);
router.get('/featured', getFeatured);
router.get('/genres', getGenres);
router.get('/:id', optionalAuth, getMovie);

module.exports = router;
