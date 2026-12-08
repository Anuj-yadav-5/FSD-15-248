
// POST operation - Add a new student

// Define an asynchronous function to handle POST requests
async function addStudent(req, res, students) {

  let body = "";

  // Collect incoming request data
  for await (const chunk of req) {
    body += chunk;
  }

  // Convert JSON text into a JavaScript object
  const newStudent = JSON.parse(body);

  // Generate a new unique ID
  newStudent.id = students.length > 0
    ? Math.max(...students.map(student => student.id)) + 1
    : 1;

  // Add the student to the array
  students.push(newStudent);

  // Send created status and the new student
  res.writeHead(201, { "Content-Type": "application/json" });
  res.end(JSON.stringify(newStudent));
}

// Export the function
module.exports = addStudent;
