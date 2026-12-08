
 // GET operation - Retrieve all students

// Define a function to handle GET requests
function getStudents(req, res, students) {

  // Send successful status and JSON response header
  res.writeHead(200, { "Content-Type": "application/json" });

  // Return all students in JSON format
  res.end(JSON.stringify(students));
}

// Export the function
module.exports = getStudents;
