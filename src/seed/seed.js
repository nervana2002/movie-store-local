require('dotenv').config();
const mongoose = require('mongoose');
const Genre = require('../models/Genre');
const Movie = require('../models/Movie');

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('Please set MONGODB_URI in .env before running seed');
  process.exit(1);
}

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding');

    // Clear existing data
    await Genre.deleteMany({});
    await Movie.deleteMany({});

    const action = await Genre.create({ name: 'Action', description: 'Action movies' });
    const drama = await Genre.create({ name: 'Drama', description: 'Drama movies' });

    await Movie.create({
      title: 'Inception',
      director: 'Christopher Nolan',
      genre: action._id,
      releaseYear: 2010,
      rating: 8.8,
      duration: 148,
      description: 'A mind-bending thriller',
      price: 9.99
    });

    await Movie.create({
      title: 'The Shawshank Redemption',
      director: 'Frank Darabont',
      genre: drama._id,
      releaseYear: 1994,
      rating: 9.3,
      duration: 142,
      description: 'Hope and friendship in prison',
      price: 7.99
    });

    console.log('Seed data created');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
}

seed();
