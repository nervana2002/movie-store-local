const express = require('express');
const router = express.Router();
const GenreController = require('../controllers/genre.controller');
const { checkExistsGenre } = require('../middlewares/validationMiddleware');

router.get('/', GenreController.getAll);
router.get('/:id', GenreController.getById);
router.post('/', GenreController.create);
router.put('/:id', checkExistsGenre, GenreController.update);
router.delete('/:id', checkExistsGenre, GenreController.delete);

module.exports = router;
