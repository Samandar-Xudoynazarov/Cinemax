const Favorite = require('../models/favorite.model');

const getFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id })
      .populate('movie')
      .sort('-createdAt');
    const movies = favorites.map(f => f.movie).filter(Boolean);
    res.json({ success: true, data: { movies } });
  } catch (error) {
    next(error);
  }
};

const toggleFavorite = async (req, res, next) => {
  try {
    const { movieId } = req.params;
    const existing = await Favorite.findOne({ user: req.user._id, movie: movieId });

    if (existing) {
      await existing.deleteOne();
      return res.json({ success: true, message: 'Removed from favorites', isFavorite: false });
    }

    await Favorite.create({ user: req.user._id, movie: movieId });
    res.json({ success: true, message: 'Added to favorites', isFavorite: true });
  } catch (error) {
    next(error);
  }
};

module.exports = { getFavorites, toggleFavorite };
