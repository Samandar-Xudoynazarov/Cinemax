const Movie = require('../models/movie.model');
const Favorite = require('../models/favorite.model');

const getMovies = async (req, res, next) => {
  try {
    const {
      page = 1, limit = 20, genre, search,
      sort = '-createdAt', status, featured, year
    } = req.query;

    const filter = { isActive: true };
    if (genre) filter.genres = { $in: [genre] };
    if (status) filter.status = status;
    if (featured === 'true') filter.featured = true;
    if (year) filter.year = Number(year);
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { director: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [movies, total] = await Promise.all([
      Movie.find(filter).sort(sort).skip(skip).limit(Number(limit)),
      Movie.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        movies,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

const getMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findOneAndUpdate(
      { _id: req.params.id, isActive: true },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });

    let isFavorite = false;
    if (req.user) {
      const fav = await Favorite.findOne({ user: req.user._id, movie: movie._id });
      isFavorite = !!fav;
    }

    res.json({ success: true, data: { movie, isFavorite } });
  } catch (error) {
    next(error);
  }
};

const getTrending = async (req, res, next) => {
  try {
    const movies = await Movie.find({ isActive: true, status: 'trending' })
      .sort('-views -rating')
      .limit(10);
    res.json({ success: true, data: { movies } });
  } catch (error) {
    next(error);
  }
};

const getFeatured = async (req, res, next) => {
  try {
    const movies = await Movie.find({ isActive: true, featured: true })
      .sort('-createdAt')
      .limit(5);
    res.json({ success: true, data: { movies } });
  } catch (error) {
    next(error);
  }
};

const getGenres = async (req, res, next) => {
  try {
    const genres = await Movie.distinct('genres', { isActive: true });
    res.json({ success: true, data: { genres: genres.sort() } });
  } catch (error) {
    next(error);
  }
};

// Admin CRUD
const createMovie = async (req, res, next) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json({ success: true, data: { movie } });
  } catch (error) {
    next(error);
  }
};

const updateMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    res.json({ success: true, data: { movie } });
  } catch (error) {
    next(error);
  }
};

const deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    res.json({ success: true, message: 'Movie deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMovies, getMovie, getTrending, getFeatured, getGenres, createMovie, updateMovie, deleteMovie };
