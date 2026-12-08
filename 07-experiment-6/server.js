// Experiment 6 - Express Server using fs module

const express = require("express");
const fs = require("fs");

// Import Path module
const path = require("path");

// Create Express application
const app = express();

// Define a function to serve HTML files
function serveHtml(fileName) {

    // Return a function to handle the request
    return (req, res) => {

        // Create the complete path of the HTML file
        const filePath = path.join(__dirname, "pages", fileName);

        // Read the HTML file using fs module
        fs.readFile(filePath, "utf8", (error, data) => {

            // Check if an error occurred
            if (error) {
                return res.status(500).send("Error loading HTML file");
            }

            // Send HTML content to the browser
            res.status(200).send(data);
        });
    };
}

// Home page route
app.get("/", serveHtml("index.html"));

// About page route
app.get("/about", serveHtml("about.html"));

// Contact page route
app.get("/contact", serveHtml("contact.html"));

// Handle invalid routes
app.use((req, res) => {
    res.status(404).send("404 - Page Not Found");
});

// Start server on port 8000
app.listen(8000, () => {
    console.log("Express server running at http://localhost:8000");
});
