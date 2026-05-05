const Movie = require('../models/movieModel');

// Show home page with movies list
exports.indexPage = function (req, res) {
    Movie.find({})
        .then(function (movies) {
            res.render('index', { movies: movies });
        })
        .catch(function (err) {
            console.log('Index page error: ' + err);
            res.status(500).send('Something went wrong. Please try again later.');
        });
};

// Show add movie form
exports.addMovie = function (req, res) {
    res.render('addMovie');
};

// Show all movies in a list
exports.viewMovie = function (req, res) {
    Movie.find({})
        .then(function (movies) {
            res.render('viewMovie', { movies: movies });
        })
        .catch(function (err) {
            console.log('View movies error: ' + err);
            res.status(500).send('Unable to fetch movies at this time.');
        });
};

// Show single movie details
exports.singleMovie = function (req, res) {
    var movieId = req.params.id;

    Movie.findById(movieId)
        .then(function (movie) {
            if (!movie) {
                return res.status(404).send('No movie found with that ID');
            }
            res.render('movie', { movie: movie });
        })
        .catch(function (err) {
            console.log('Single movie error: ' + err);
            res.status(500).send('Could not load the movie details.');
        });
};

// Process add movie form submission
exports.insertMovie = function (req, res) {
    var formData = req.body;

    var newMovie = new Movie({
        name: formData.name,
        thumbnail: formData.thumbnail,
        banner: formData.banner,
        year: formData.year,
        genre: [formData.genre],
        description: formData.description
    });

    newMovie.save()
        .then(function () {
            res.redirect('/view-movie');
        })
        .catch(function (err) {
            console.log('Insert movie error: ' + err);
            res.status(500).send('Failed to add the movie. Please check your input.');
        });
};

// Show edit movie form
exports.editMovie = function (req, res) {
    var movieId = req.params.id;

    Movie.findById(movieId)
        .then(function (movie) {
            if (!movie) {
                return res.status(404).send('Cannot find movie to edit');
            }
            res.render('editMovie', { movie: movie });
        })
        .catch(function (err) {
            console.log('Edit movie error: ' + err);
            res.status(500).send('Unable to load edit form.');
        });
};

// Process update movie form submission
exports.updateMovie = function (req, res) {
    var movieId = req.params.id;
    var updatedInfo = {
        name: req.body.name,
        thumbnail: req.body.thumbnail,
        banner: req.body.banner,
        year: req.body.year,
        genre: [req.body.genre],
        description: req.body.description
    };

    Movie.findByIdAndUpdate(movieId, updatedInfo)
        .then(function () {
            res.redirect('/view-movie');
        })
        .catch(function (err) {
            console.log('Update movie error: ' + err);
            res.status(500).send('Could not update the movie.');
        });
};

// Delete a movie
exports.deleteMovie = function (req, res) {
    var movieId = req.params.id;

    Movie.findByIdAndDelete(movieId)
        .then(function () {
            res.redirect('/view-movie');
        })
        .catch(function (err) {
            console.log('Delete movie error: ' + err);
            res.status(500).send('Unable to delete the movie.');
        });
};