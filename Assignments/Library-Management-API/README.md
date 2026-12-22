# Library Management API

A REST API for a small library. It allows a librarian to manage books, issue books to students, and record book returns.

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Thunder Client / Postman for API testing

## Features

### Book Management
- Add a new book
- View all books
- View a book by ID
- Update book details
- Delete a book
- Validate book title and author
- Prevent invalid or negative copy counts

### Issue and Return
- Issue a book to a student
- View all issue records with book details
- Return an issued book
- Automatically decrease available copies on issue
- Automatically increase available copies on return
- Prevent issuing when no copies are available
- Prevent returning the same issue twice

## Book Validation Rules

- Book title is required and must be a string.
- Author name is required and must be a string.
- Title and author cannot be empty or contain only whitespace.
- Maximum length of title and author is 100 characters.
- Number of copies must be a non-negative integer.
- Invalid input is rejected with a `400 Bad Request` response.

## Project Structure

```text
Library-Management-API/
├── config/
│   └── db.js
├── controllers/
│   ├── bookController.js
│   └── issueController.js
├── models/
│   ├── Book.js
│   └── Issue.js
├── routes/
│   ├── bookRoutes.js
│   └── issueRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root. Copy the values from `.env.example` and update `MONGO_URI` with your MongoDB connection string.

Example for local MongoDB:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/library_management
```

For MongoDB Atlas, use your own Atlas connection string. Do not share or commit your `.env` file.

### 3. Start the server

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

The API runs at:

```text
http://localhost:5000
```

## API Endpoints

### Book Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Add a new book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get one book by ID |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

#### Add Book Request Body

```json
{
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "copies": 5
}
```

#### Update Book Request Body

Send one or more fields:

```json
{
  "copies": 7
}
```

### Issue and Return

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/issues` | Issue a book |
| GET | `/api/issues` | Get all issue records with book details |
| PUT | `/api/issues/:id/return` | Return a book |

#### Issue Book Request Body

```json
{
  "studentName": "Rahul Sharma",
  "bookId": "YOUR_BOOK_OBJECT_ID"
}
```

The status is set to `Issued`, and `issueDate` defaults to the current date.

To return a book, send a `PUT` request to:

```text
/api/issues/YOUR_ISSUE_OBJECT_ID/return
```

No request body is required.

## Business Rules

1. A book can be issued only if it exists and has at least one available copy.
2. Issuing a book decreases its `copies` value by one.
3. Returning a book increases its `copies` value by one and changes the issue status to `Returned`.
4. An issue record that is already `Returned` cannot be returned again.
5. Book title and author must be valid, non-empty strings.
6. Book title and author cannot exceed 100 characters.
7. Copies must be a non-negative integer.

## HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request or business rule violation |
| 404 | Resource not found |
| 500 | Internal server error |

## API Testing

The API can be tested using Thunder Client or Postman.

Important test cases include:

- Successfully adding a book
- Rejecting an empty title
- Rejecting a numeric title
- Rejecting an empty or whitespace-only author
- Rejecting title or author longer than 100 characters
- Rejecting negative or decimal copy counts
- Successfully updating book details
- Successfully issuing and returning books

## Notes

- `node_modules` is not included in the repository. Run `npm install` after cloning.
- `.env` is excluded from Git. Create it locally using `.env.example` as a guide.
- Never commit database credentials or other sensitive environment variables.
- Test the endpoints using Thunder Client or Postman.