const Genre = require('../models/Genre');
const Movie = require('../models/Movie');

async function checkExistsGenre(req, res, next) {
  try {
    const id = req.params.id || req.params.genreId;
    if (!id) return res.status(400).json({ message: 'Missing id in path' });

    const genre = await Genre.findById(id);
    if (!genre) return res.status(404).json({ message: 'Genre not found' });

    next();
  } catch (error) {
    next(error);
  }
}

async function checkExistsMovie(req, res, next) {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'Missing id in path' });

    const movie = await Movie.findById(id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    next();
  } catch (error) {
    next(error);
  }
}

module.exports = { checkExistsGenre, checkExistsMovie };
