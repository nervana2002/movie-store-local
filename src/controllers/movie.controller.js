const Movie = require('../models/Movie');
const Genre = require('../models/Genre');

class MovieController {
  static async getAll(req, res, next) {
    try {
      const movies = await Movie.find().populate('genre');
      res.status(200).json({ success: true, data: movies });
    } catch (error) {
      throw new Error(`Failed to fetch movies: ${error.message}`);
    }
  }

  static async getById(req, res, next) {
    try {
      const movie = await Movie.findById(req.params.id).populate('genre');
      if (!movie) return res.status(404).json({ message: 'Movie not found' });
      res.status(200).json({ success: true, data: movie });
    } catch (error) {
      throw new Error(`Failed to fetch movie: ${error.message}`);
    }
  }

  static async create(req, res, next) {
    try {
      const payload = req.body;
      // validate genre exists
      const genre = await Genre.findById(payload.genre);
      if (!genre) return res.status(400).json({ message: 'Invalid genre id' });

      const movie = await Movie.create(payload);
      const movieWithGenre = await movie.populate('genre');
      res.status(201).json({ success: true, data: movieWithGenre });
    } catch (error) {
      throw new Error(`Failed to create movie: ${error.message}`);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;
      const updates = req.body;

      if (updates.genre) {
        const genre = await Genre.findById(updates.genre);
        if (!genre) return res.status(400).json({ message: 'Invalid genre id' });
      }

      const movie = await Movie.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).populate('genre');
      if (!movie) return res.status(404).json({ message: 'Movie not found' });
      res.status(200).json({ success: true, data: movie });
    } catch (error) {
      throw new Error(`Failed to update movie: ${error.message}`);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;
      const movie = await Movie.findByIdAndDelete(id);
      if (!movie) return res.status(404).json({ message: 'Movie not found' });
      res.status(200).json({ success: true, message: 'Movie deleted' });
    } catch (error) {
      throw new Error(`Failed to delete movie: ${error.message}`);
    }
  }

  static async getByGenre(req, res, next) {
    try {
      const { genreId } = req.params;
      const exists = await Genre.findById(genreId);
      if (!exists) return res.status(404).json({ message: 'Genre not found' });

      const movies = await Movie.find({ genre: genreId }).populate('genre');
      res.status(200).json({ success: true, data: movies });
    } catch (error) {
      throw new Error(`Failed to fetch movies by genre: ${error.message}`);
    }
  }
}

module.exports = MovieController;
