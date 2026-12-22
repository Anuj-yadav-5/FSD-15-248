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
- Add a book
- View all books
- View a book by ID
- Update a book
- Delete a book

### Issue and Return
- Issue a book to a student
- View all issue records with book details
- Return an issued book
- Automatically decrease available copies on issue
- Automatically increase available copies on return
- Prevent issuing when no copies are available
- Prevent returning the same issue twice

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

The API runs at `http://localhost:5000`.

## API Endpoints

### Book Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Add a new book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get one book by ID |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

#### Add book request body

```json
{
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "copies": 5
}
```

#### Update book request body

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

#### Issue book request body

```json
{
  "studentName": "Rahul Sharma",
  "bookId": "YOUR_BOOK_OBJECT_ID"
}
```

The `status` is set to `Issued` and `issueDate` defaults to the current date.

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

## HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request or business rule violation |
| 404 | Resource not found |
| 500 | Internal server error |

## Notes

- `node_modules` is not included in the repository. Run `npm install` after cloning.
- `.env` is excluded from Git. Create it locally using `.env.example` as a guide.
- Test the endpoints using Thunder Client or Postman.
