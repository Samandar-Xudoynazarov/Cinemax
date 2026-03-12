const router = require('express').Router();
const { getFavorites, toggleFavorite } = require('../controllers/favorite.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/', protect, getFavorites);
router.post('/:movieId/toggle', protect, toggleFavorite);

module.exports = router;
