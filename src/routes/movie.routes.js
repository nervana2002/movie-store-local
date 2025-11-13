const express = require('express');
const router = express.Router();
const MovieController = require('../controllers/movie.controller');
const { checkExistsMovie } = require('../middlewares/validationMiddleware');

router.get('/', MovieController.getAll);
router.get('/:id', MovieController.getById);
router.post('/', MovieController.create);
router.put('/:id', checkExistsMovie, MovieController.update);
router.delete('/:id', checkExistsMovie, MovieController.delete);

router.get('/genre/:genreId', MovieController.getByGenre);

module.exports = router;
