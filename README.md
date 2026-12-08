# FSD Workshop-I | Node.js

This repository contains my practical work, experiments, and learning notes for **FSD Workshop-I** at ABES Engineering College.

The course focuses on Node.js, backend development, server-side programming, APIs, and database integration.

## 📚 Course Learning Flow

```text
Node.js Fundamentals
       ↓
Modules & Core Modules
       ↓
File System Operations
       ↓
Asynchronous Programming
       ↓
Events & Event Loop
       ↓
HTTP Server & Routing
       ↓
GraphQL & Express.js
       ↓
HTTP Methods & CRUD
       ↓
MongoDB & REST APIs
       ↓
GitHub & Docker
       ↓
Student Management System
```

---

## 1. Node.js Fundamentals

**Node.js** is a JavaScript runtime environment that allows JavaScript to execute outside the browser.

**Uses:**

- Backend development
- Web servers and APIs
- Real-time applications
- Command-line tools

It uses Google's V8 JavaScript engine to execute code.

## 2. Modules and CommonJS

A **module** is a reusable block of code that helps organize an application into smaller parts.

CommonJS is a module system used in Node.js.

| Syntax | Purpose |
|---|---|
| `require()` | Import a module |
| `module.exports` | Export a module |

Examples of built-in modules: `fs`, `path`, `http`, and `events`.

## 3. Node.js Core Modules

Node.js provides built-in modules without requiring external installation.

| Module | Purpose |
|---|---|
| `fs` | File and directory operations |
| `path` | Handle file and directory paths |
| `http` | Create HTTP servers |
| `events` | Handle and trigger events |

### Path Module

Used to work with file and directory paths.

Important methods:

- `basename()` – Get file name
- `dirname()` – Get directory path
- `extname()` – Get file extension
- `join()` – Combine path segments

### File System Module (`fs`)

Used to create, read, update, and delete files.

| Method | Purpose |
|---|---|
| `writeFile()` | Create or overwrite a file |
| `readFile()` | Read file contents |
| `appendFile()` | Add content to a file |
| `unlink()` | Delete a file |

The module provides both synchronous and asynchronous methods.

## 4. File System Operations and CRUD

CRUD represents four basic data operations:

| Operation | Meaning |
|---|---|
| Create | Add new data |
| Read | Retrieve data |
| Update | Modify existing data |
| Delete | Remove data |

These operations can be performed on files using the `fs` module.

## 5. Synchronous and Asynchronous Programming

**Synchronous:** Operations execute one after another. The program waits for the current operation to finish.

**Asynchronous:** Operations can continue in the background while other code executes.

| Synchronous | Asynchronous |
|---|---|
| Blocking | Usually non-blocking |
| Waits for completion | Allows other work to continue |
| Example: `readFileSync()` | Example: `readFile()` with callback |

### Blocking vs Non-Blocking

- **Blocking:** Prevents further execution until the operation completes.
- **Non-Blocking:** Allows execution to continue while an operation is being processed.

### Callback

A callback is a function passed to another function and executed later, commonly after an asynchronous operation completes.

### Promise

A Promise represents the eventual success or failure of an asynchronous operation.

**Promise states:** Pending, Fulfilled, Rejected.

### Async/Await

Provides a cleaner way to work with Promises using `async` and `await`.

## 6. Events and Event Loop

### EventEmitter

The `events` module provides the `EventEmitter` class for creating and handling custom events.

Important methods:

- `on()` – Register an event listener
- `emit()` – Trigger an event
- `once()` – Execute a listener only once
- `removeListener()` – Remove an event listener

### Event-Driven Programming

A programming approach where actions are performed in response to events.

**Basic flow:**

```text
Event → Listener → Action
```

### DOM-like Events in Node.js

Browser-style event behavior can be simulated in Node.js using `EventEmitter`, such as a simulated button click.

### Event Loop

The Event Loop helps Node.js handle asynchronous operations without blocking the main JavaScript execution.

Important scheduling mechanisms:

| Method | Purpose |
|---|---|
| `process.nextTick()` | Schedules a callback after the current operation |
| `setTimeout()` | Schedules a callback after a minimum delay |
| `setImmediate()` | Schedules a callback in the check phase |

The execution order of timers and immediates can depend on the execution context.

## 7. HTTP Module and Server

The built-in `http` module allows Node.js to create web servers and handle client requests.

### HTTP Server

An HTTP server receives requests from clients and sends responses.

Important methods:

- `http.createServer()` – Create an HTTP server
- `listen()` – Start listening on a port

### Request and Response

- **Request:** Information sent from the client to the server.
- **Response:** Information returned from the server to the client.

### HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Internal Server Error |

### Routing

Routing determines how a server responds to different URLs.

Example:

```text
/        → Home
/about   → About
/contact → Contact
/other   → 404 Not Found
```

## 8. GraphQL

**GraphQL** is a query language for APIs that allows clients to request exactly the data they need.

### Important Concepts

- **Schema:** Defines the structure of available data.
- **Query:** Used to retrieve data.
- **Mutation:** Used to create, update, or delete data.
- **Resolver:** Function that handles a query or mutation and returns data.

GraphQL helps clients fetch specific fields instead of receiving unnecessary data.

## 9. Express.js

**Express.js** is a lightweight web framework for Node.js that simplifies server creation, routing, and request handling.

### Creating an Express Server

Express provides methods to create a server and define routes.

Important methods:

| Method | Purpose |
|---|---|
| `express()` | Create an Express application |
| `app.listen()` | Start the server |
| `app.get()` | Handle GET requests |
| `app.post()` | Handle POST requests |
| `app.use()` | Register middleware |

### Middleware

Middleware functions execute during the request-response cycle.

They can be used for:

- Processing requests
- Logging
- Parsing request bodies
- Authentication
- Error handling

### Serving HTML Pages

Express can serve different HTML files using routes and the Node.js `fs` module.

Example:

```text
/        → index.html
/about   → about.html
/contact → contact.html
```

## 10. HTTP Methods

HTTP methods define the action to be performed on a resource.

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create new data |
| PUT | Update existing data |
| DELETE | Remove data |

These methods are commonly used to implement CRUD operations in backend applications.

## 11. MongoDB

**MongoDB** is a NoSQL database that stores data in flexible, JSON-like documents called BSON documents.

### Important Concepts

| Term | Meaning |
|---|---|
| Database | Stores collections |
| Collection | Stores documents |
| Document | Stores individual records |
| `_id` | Unique identifier for a document |

### MongoDB Atlas

MongoDB Atlas is a cloud-based database service that allows users to create and manage MongoDB databases online.

Basic structure:

```text
MongoDB Atlas
      ↓
Database
      ↓
Collection
      ↓
Documents
```

## 12. MongoDB CRUD Operations

MongoDB supports CRUD operations to manage documents inside collections.

| Operation | Method | Purpose |
|---|---|---|
| Create | `insertOne()` | Insert one document |
| Read | `find()` | Retrieve documents |
| Update | `updateOne()` | Update a document |
| Delete | `deleteOne()` | Delete a document |

### Useful MongoDB Operators

- `$gt` – Greater than
- `$lt` – Less than
- `$set` – Update specific fields
- `$in` – Match values in an array

### MongoDB Shell

MongoDB Shell (`mongosh`) is a command-line interface used to interact with MongoDB databases.

Example:

```javascript
use studentDB

db.students.find()

db.students.updateOne(
  { name: "Anuj" },
  { $set: { age: 19 } }
)

db.students.deleteOne({ name: "Riya" })
```

## 13. REST API

**REST (Representational State Transfer)** is an architectural style used to design web APIs.

REST APIs allow clients and servers to communicate using HTTP.

### REST Principles

- Client-Server Architecture
- Stateless Communication
- Resource-Based URLs
- Standard HTTP Methods
- JSON Data Exchange

### Example REST Endpoints

```text
GET     /students       → Get all students
GET     /students/:id   → Get a student
POST    /students       → Add a student
PUT     /students/:id   → Update a student
DELETE  /students/:id   → Delete a student
```

REST APIs are commonly developed using Express.js and databases such as MongoDB.

---

# 🧪 Practical Lab Experiments

The following experiments demonstrate the practical application of the concepts learned in the course.

## Experiment 1 – Events and Event Loop

**Topics Covered:**

- Custom EventEmitter
- `greet` and `exit` events
- DOM-like event simulation
- `process.nextTick()`
- `setTimeout()` and `setImmediate()`

**Files:**

```text
02-experiment-1/
├── part1-events.js
├── part2-dom-events.js
└── part3-event-loop.js
```

## Experiment 2 – File CRUD Operations

**Topics Covered:**

- File creation and writing
- Reading file contents
- Updating and appending data
- File deletion using `fs`

**File:**

```text
03-experiment-2/
└── file-crud.js
```

## Experiment 3 – Basic HTTP Server

**Topics Covered:**

- `http.createServer()`
- Client-server communication
- Request and response
- Status codes
- Basic routing and 404 handling

**File:**

```text
04-experiment-3/
└── server.js
```

## Experiment 4 – GraphQL

**Topics Covered:**

- Introduction to GraphQL
- GraphQL schema
- Queries and mutations
- Basic GraphQL API implementation

**Implementation:** GraphQL API using Node.js.

## Experiment 5 – HTTP Methods and CRUD Operations

**Topics Covered:**

- Creating HTTP routes
- GET requests to retrieve students
- POST requests to add students
- PUT requests to update students
- DELETE requests to remove students
- Testing API endpoints using Thunder Client

**Files:**

```text
05-experiment-5/
├── server.js
├── get.js
├── post.js
├── put.js
└── delete.js
```

## Experiment 6 – Express.js Server

**Topics Covered:**

- Creating an Express.js server
- Serving HTML files using the `fs` module
- Creating routes for different pages
- Handling Home, About, and Contact pages

**Project Structure:**

```text
server.js
pages/
├── index.html
├── about.html
└── contact.html
```

## Experiment 7 – MongoDB Atlas Database Setup

**Topics Covered:**

- Creating a MongoDB Atlas account and cluster
- Creating the `studentDB` database
- Creating the `students` collection
- Adding student documents
- Viewing database records using Atlas

**Database Structure:**

```text
studentDB
└── students
    ├── Aarav
    ├── Riya
    ├── Sneha
    ├── Dev
    └── Anuj
```

## Experiment 8 – MongoDB CRUD Operations

**Topics Covered:**

- Connecting MongoDB Shell (`mongosh`) with Atlas
- Selecting the `studentDB` database
- Reading student records using `find()`
- Filtering records using `$gt`
- Updating records using `updateOne()` and `$set`
- Deleting records using `deleteOne()`
- Verifying changes in the collection

**Project Structure:**

```text
08-experiment-8/
├── README.md
└── Screenshots/
    ├── 01-five-students.png
    ├── 02-find.png
    ├── 03-update.png
    └── 04-delete.png
```

---

# 📁 Repository Structure

```text
# 📁 Repository Structure

```text
# 📁 Repository Structure

```text
FSD-15-248/
│
├── README.md
├── .gitignore
│
├── 01-node-basics/
│
├── 02-experiment-1/
│   ├── part1-custom-events.js
│   ├── part2-dom-events.js
│   └── part3-event-loop.js
│
├── 03-experiment-2/
│   └── file-crud.js
│
├── 04-experiment-3/
│   └── server.js
│
├── 05-experiment-4/
│   ├── exp-4.js
│   ├── express.js
│   └── page.js
│
├── 06-experiment-5/
│   ├── delete.js
│   ├── exp5.js
│   ├── get-method.js
│   ├── get-post-method.js
│   ├── get.js
│   ├── post.js
│   ├── put.js
│   └── server.js
│
├── 07-experiment-6/
│   ├── pages/
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
│
├── 08-experiment-7/
│   ├── Screenshots/
│   │   └── 01-database-collection.png
│   └── README.md
│
└── 09-experiment-8/
    ├── README.md
    └── Screenshots/
        ├── 01-five-students.png
        ├── 02-find.png
        ├── 03-update.png
        └── 04-delete.png
```

---

# 🚀 Upcoming Course Topics

- REST API Development using Express.js and MongoDB
- Advanced API Development
- API Testing using Postman
- Git and GitHub
- Docker and Containerization
- Student Management System

---

## 🛠️ Technologies

JavaScript · Node.js · Express.js · GraphQL · MongoDB · MongoDB Shell · Thunder Client · Git · GitHub · Docker

## 🎯 Learning Workflow

```text
Learn → Understand → Practice
       → Experiment → Test
       → Document → Commit → Push
```

Each experiment is documented with its implementation, relevant explanations, and practical results.

---

## 👨‍💻 Author

**Anuj Yadav**

B.Tech – Computer Science & Engineering  
ABES Engineering College

[GitHub](https://github.com/Anuj-yadav-5)