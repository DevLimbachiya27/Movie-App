const express = require('express');
const router = express.Router();

// Import movie controller functions
const movieController = require('../controllers/movieControllers');

// Home page - show movie listings
router.get('/', movieController.indexPage);

// Add a new movie - show form
router.get('/add-movie', movieController.addMovie);

// View all movies - list page
router.get('/view-movie', movieController.viewMovie);

// View single movie details
router.get('/movie/:id', movieController.singleMovie);

// Save new movie to database
router.post('/insert-movie', movieController.insertMovie);

// Edit existing movie - show form with data
router.get('/edit-movie/:id', movieController.editMovie);

// Update movie in database
router.post('/update-movie/:id', movieController.updateMovie);

// Delete movie from database
router.get('/delete-movie/:id', movieController.deleteMovie);

// Export the router for use in main app
module.exports = router;