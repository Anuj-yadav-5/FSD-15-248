const mongoose = require("mongoose");
const Book = require("../models/Book");
const Issue = require("../models/Issue");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /api/issues - Issue a book to a student
const issueBook = async (req, res) => {
    try {
        const { studentName, bookId } = req.body;

        if (!studentName || !String(studentName).trim() || !bookId) {
            return res.status(400).json({
                message: "studentName and bookId are required"
            });
        }

        if (!isValidId(bookId)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        // Atomically decrease copies only when at least one copy is available.
        const book = await Book.findOneAndUpdate(
            { _id: bookId, copies: { $gte: 1 } },
            { $inc: { copies: -1 } },
            { new: true, runValidators: true }
        );

        if (!book) {
            const existingBook = await Book.findById(bookId);
            if (!existingBook) {
                return res.status(404).json({ message: "Book not found" });
            }
            return res.status(400).json({ message: "No copies are currently available" });
        }

        try {
            const issue = await Issue.create({
                studentName: String(studentName).trim(),
                bookId: book._id
            });

            await issue.populate("bookId");

            return res.status(201).json({
                message: "Book issued successfully",
                issue,
                availableCopies: book.copies
            });
        } catch (error) {
            // Restore the copy if creating the issue record fails.
            await Book.findByIdAndUpdate(book._id, { $inc: { copies: 1 } });
            throw error;
        }
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// GET /api/issues - Get all issue records with book details
const getAllIssues = async (req, res) => {
    try {
        const issues = await Issue.find()
            .populate("bookId", "title author copies")
            .sort({ issueDate: -1 });

        return res.status(200).json({
            count: issues.length,
            issues
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// PUT /api/issues/:id/return - Return an issued book
const returnBook = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ message: "Invalid issue ID" });
        }

        // Only an Issued record can be changed to Returned.
        const issue = await Issue.findOneAndUpdate(
            { _id: req.params.id, status: "Issued" },
            { $set: { status: "Returned" } },
            { new: true, runValidators: true }
        );

        if (!issue) {
            const existingIssue = await Issue.findById(req.params.id);
            if (!existingIssue) {
                return res.status(404).json({ message: "Issue record not found" });
            }
            return res.status(400).json({ message: "This book has already been returned" });
        }

        const book = await Book.findByIdAndUpdate(
            issue.bookId,
            { $inc: { copies: 1 } },
            { new: true }
        );

        if (!book) {
            return res.status(404).json({
                message: "Issue marked as returned, but the referenced book no longer exists"
            });
        }

        await issue.populate("bookId");

        return res.status(200).json({
            message: "Book returned successfully",
            issue,
            availableCopies: book.copies
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    issueBook,
    getAllIssues,
    returnBook
};
