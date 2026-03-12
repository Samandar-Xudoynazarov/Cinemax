const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true },
  description: { type: String, required: true },
  poster: { type: String, required: true },
  backdrop: { type: String, default: '' },
  trailer: { type: String, default: '' },
  year: { type: Number, required: true },
  duration: { type: Number, default: 0 }, // minutes
  rating: { type: Number, default: 0, min: 0, max: 10 },
  imdbRating: { type: Number, default: 0 },
  genres: [{ type: String }],
  language: { type: String, default: 'English' },
  country: { type: String, default: 'USA' },
  director: { type: String, default: '' },
  cast: [{ name: String, character: String, photo: String }],
  status: { type: String, enum: ['released', 'upcoming', 'trending'], default: 'released' },
  featured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  quality: { type: String, enum: ['SD', 'HD', 'FHD', '4K'], default: 'HD' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

movieSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-') + '-' + this.year;
  }
  next();
});

module.exports = mongoose.model('Movie', movieSchema);
