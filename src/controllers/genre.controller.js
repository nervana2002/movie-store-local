const Genre = require('../models/Genre');

class GenreController {
  static async getAll(req, res, next) {
    try {
      const genres = await Genre.find().sort({ name: 1 });
      res.status(200).json({ success: true, data: genres });
    } catch (error) {
      throw new Error(`Failed to fetch genres: ${error.message}`);
    }
  }

  static async getById(req, res, next) {
    try {
      const genre = await Genre.findById(req.params.id);
      if (!genre) return res.status(404).json({ message: 'Genre not found' });
      res.status(200).json({ success: true, data: genre });
    } catch (error) {
      throw new Error(`Failed to fetch genre: ${error.message}`);
    }
  }

  static async create(req, res, next) {
    try {
      const { name, description } = req.body;
      const existing = await Genre.findOne({ name });
      if (existing) return res.status(400).json({ message: 'Genre already exists' });

      const genre = await Genre.create({ name, description });
      res.status(201).json({ success: true, data: genre });
    } catch (error) {
      throw new Error(`Failed to create genre: ${error.message}`);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const genre = await Genre.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
      if (!genre) return res.status(404).json({ message: 'Genre not found' });
      res.status(200).json({ success: true, data: genre });
    } catch (error) {
      throw new Error(`Failed to update genre: ${error.message}`);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;
      const genre = await Genre.findByIdAndDelete(id);
      if (!genre) return res.status(404).json({ message: 'Genre not found' });
      res.status(200).json({ success: true, message: 'Genre deleted' });
    } catch (error) {
      throw new Error(`Failed to delete genre: ${error.message}`);
    }
  }
}

module.exports = GenreController;
