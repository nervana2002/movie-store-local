const mongoose = require('mongoose');

const currentYear = new Date().getFullYear();

// Movie schema
const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  director: {
    type: String,
    required: [true, 'Director is required'],
    trim: true
  },
  genre: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Genre',
    required: [true, 'Genre id is required']
  },
  releaseYear: {
    type: Number,
    validate: {
      validator: function (v) {
        return v >= 1800 && v <= currentYear + 1;
      },
      message: props => `${props.value} is not a valid release year`
    }
  },
  rating: {
    type: Number,
    min: [0, 'Rating min is 0'],
    max: [10, 'Rating max is 10']
  },
  duration: {
    type: Number,
    min: [1, 'Duration must be in minutes and > 0']
  },
  description: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: [true, 'Price is required']
  },
  inStock: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);
