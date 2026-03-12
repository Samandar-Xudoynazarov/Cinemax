const router = require('express').Router();
const { createMovie, updateMovie, deleteMovie, getMovies } = require('../controllers/movie.controller');
const { getAllUsers } = require('../controllers/user.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.use(protect, adminOnly);

router.get('/movies', getMovies);
router.post('/movies', createMovie);
router.put('/movies/:id', updateMovie);
router.delete('/movies/:id', deleteMovie);
router.get('/users', getAllUsers);

module.exports = router;
