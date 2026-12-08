 // Experiment 5 - HTTP Routing using Node.js
// Import the built-in HTTP module
const http = require("http");

// Import all operation functions
const getStudents = require("./get");
const addStudent = require("./post");
const updateStudent = require("./put");
const deleteStudent = require("./delete");

// Create sample student records
let students = [
  { id: 1, name: "Anuj", age: 20 },
  { id: 2, name: "Rahul", age: 21 }
];

// Create HTTP server
const server = http.createServer((req, res) => {

  // Handle GET request
  if (req.method === "GET" && req.url === "/students") {
    return getStudents(req, res, students);
  }

  // Handle POST request
  if (req.method === "POST" && req.url === "/students") {
    return addStudent(req, res, students);
  }

  // Handle PUT request
  if (req.method === "PUT" && req.url.startsWith("/students/")) {
    return updateStudent(req, res, students);
  }

  // Handle DELETE request
  if (req.method === "DELETE" && req.url.startsWith("/students/")) {
    return deleteStudent(req, res, students);
  }

  // Handle invalid routes
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found" }));
});

// Start server on port 8000
server.listen(8000, () => {
  console.log("Server running at http://localhost:8000");
});
