const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Book title is required'],
        trim: true
    },
    author: {
        type: String,
        required: [true, 'Author name is required'],
        trim: true
    },
    isbn: {
        type: String,
        required: [true, 'ISBN is required'],
        unique: true,
        trim: true
    },
    publishedYear: {
        type: Number,
        required: [true, 'Published year is required'],
        min: 1000,
        max: new Date().getFullYear()
    },
    genre: {
        type: String,
        required: [true, 'Genre is required'],
        trim: true
    },
    copies: {
        type: Number,
        required: [true, 'Number of copies is required'],
        min: 0,
        default: 1
    },
    availableCopies: {
        type: Number,
        required: true,
        min: 0,
        default: 1
    },
    description: {
        type: String,
        trim: true,
        default: ''
    }
}, {
    timestamps: true
});

// Index for faster searches
bookSchema.index({ title: 'text', author: 'text', genre: 'text' });

module.exports = mongoose.model('Book', bookSchema);
