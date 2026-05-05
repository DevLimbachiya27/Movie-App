const mongoose = require('mongoose');
const movieSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    thumbnail: {
        type: String,
        required: true,
        trim: true
    },
    banner: {
        type: String,
        required: true,
        trim: true
    },
    year: {
        type: String,
        required: true
    },
    genre: {
        type: [String],
        required: true,
        default: ['Drama']
    },
    description: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
movieSchema.methods.getYearNumber = function () {
    return parseInt(this.year);
};
movieSchema.methods.hasGenre = function (genreName) {
    return this.genre.indexOf(genreName) > -1;
};
movieSchema.statics.findByGenre = function (genreName, callback) {
    return this.find({ genre: genreName }, callback);
};
const Movie = mongoose.model('Movie', movieSchema);
module.exports = Movie;