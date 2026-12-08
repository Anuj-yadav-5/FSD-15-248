
// PUT operation - Update an existing student

// Define an asynchronous function to handle PUT requests
async function updateStudent(req, res, students) {

  // Extract student ID from URL
  const id = Number(req.url.split("/")[2]);

  let body = "";

  // Collect incoming request data
  for await (const chunk of req) {
    body += chunk;
  }

  // Convert JSON text into a JavaScript object
  const updatedData = JSON.parse(body);

  // Find the student using ID
  const student = students.find(student => student.id === id);

  // Check whether student exists
  if (!student) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ message: "Student not found" }));
  }

  // Update student details
  Object.assign(student, updatedData);

  // Send updated student
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(student));
}

// Export the function
module.exports = updateStudent;
