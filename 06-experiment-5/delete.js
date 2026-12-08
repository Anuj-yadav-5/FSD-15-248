
// DELETE operation - Remove a student

// Define a function to handle DELETE requests
function deleteStudent(req, res, students) {

  // Extract student ID from URL
  const id = Number(req.url.split("/")[2]);

  // Find the index of the student
  const index = students.findIndex(student => student.id === id);

  // Check whether student exists
  if (index === -1) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ message: "Student not found" }));
  }

  // Remove the student from the array
  const deletedStudent = students.splice(index, 1);

  // Send successful deletion response
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({
    message: "Student deleted successfully",
    student: deletedStudent[0]
  }));
}

// Export the function
module.exports = deleteStudent;
