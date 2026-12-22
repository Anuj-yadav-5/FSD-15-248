
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Book title is required"],
        trim: true,
        minlength: [1, "Book title cannot be empty"],
        maxlength: [100, "Book title cannot exceed 100 characters"]
    },
    author: {
        type: String,
        required: [true, "Author name is required"],
        trim: true,
        minlength: [1, "Author name cannot be empty"],
        maxlength: [100, "Author name cannot exceed 100 characters"]
    },
    copies: {
        type: Number,
        required: [true, "Number of copies is required"],
        min: [0, "Copies cannot be negative"],
        validate: {
            validator: Number.isInteger,
            message: "Copies must be a whole number"
        }
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Book", bookSchema);
