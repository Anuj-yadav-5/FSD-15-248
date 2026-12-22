const mongoose = require("mongoose");
const Book = require("../models/Book");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /api/books - Add a new book
const createBook = async (req, res) => {
    try {
        const { title, author, copies } = req.body;

        if (!title || !String(title).trim() || !author || !String(author).trim() ||
            copies === undefined || copies === null) {
            return res.status(400).json({
                message: "title, author and copies are required"
            });
        }

        if (!Number.isInteger(copies) || copies < 0) {
            return res.status(400).json({
                message: "copies must be a non-negative integer"
            });
        }

        const book = await Book.create({
            title: String(title).trim(),
            author: String(author).trim(),
            copies
        });

        return res.status(201).json({
            message: "Book added successfully",
            book
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// GET /api/books - Get all books
const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        return res.status(200).json({
            count: books.length,
            books
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// GET /api/books/:id - Get one book
const getBookById = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        return res.status(200).json(book);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// PUT /api/books/:id - Update a book
const updateBook = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        const allowedFields = ["title", "author", "copies"];
        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "Provide at least one field: title, author or copies"
            });
        }

        if (updates.title !== undefined &&
            (typeof updates.title !== "string" || !updates.title.trim())) {
            return res.status(400).json({ message: "title cannot be empty" });
        }

        if (updates.author !== undefined &&
            (typeof updates.author !== "string" || !updates.author.trim())) {
            return res.status(400).json({ message: "author cannot be empty" });
        }

        if (updates.copies !== undefined &&
            (!Number.isInteger(updates.copies) || updates.copies < 0)) {
            return res.status(400).json({
                message: "copies must be a non-negative integer"
            });
        }

        if (updates.title !== undefined) updates.title = updates.title.trim();
        if (updates.author !== undefined) updates.author = updates.author.trim();

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        return res.status(200).json({
            message: "Book updated successfully",
            book
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// DELETE /api/books/:id - Delete a book
const deleteBook = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        return res.status(200).json({
            message: "Book deleted successfully",
            book
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook
};
