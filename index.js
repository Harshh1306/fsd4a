import express from "express";
import morgan from "morgan";
import { dirname } from "path";
import { fileURLToPath } from "url";

// Setup for __dirname in ES Modules [cite: 745, 931, 1077]
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

// --- 1. Middleware ---

// Log HTTP requests in the terminal [cite: 649, 799, 1297]
app.use(morgan("combined")); 

// Parse incoming request bodies (form data) [cite: 642, 753, 959, 1317]
app.use(express.urlencoded({ extended: true })); 

// Set EJS as the templating engine [cite: 1175, 1328]
app.set("view engine", "ejs");


// --- 2. Routes ---

// Root Route: Displays the Student Form directly [cite: 1309-1314]
app.get("/", (req, res) => {
    res.send(`
        <h1>Student Information Form</h1>
        <form action="/submit" method="POST">
            <label for="studentName">Student Name:</label><br>
            <input type="text" id="studentName" name="studentName" required><br><br>
            
            <label for="branch">Branch:</label><br>
            <input type="text" id="branch" name="branch" required><br><br>
            
            <label for="year">Year:</label><br>
            <input type="text" id="year" name="year" required><br><br>
            
            <input type="submit" value="Submit Information">
        </form>
    `);
});

// Post-Lab 1: Process Form Submission [cite: 761, 968, 1318-1319]
app.post("/submit", (req, res) => {
    const { studentName, branch, year } = req.body;
    res.send(`
        <h1>Submitted Information</h1>
        <p><strong>Student Name:</strong> ${studentName}</p>
        <p><strong>Branch:</strong> ${branch}</p>
        <p><strong>Year:</strong> ${year}</p>
        <br>
        <a href="/">Go Back to Form</a>
    `);
});

// About Route: Returns Student Info as JSON [cite: 1296, 1303-1306]
app.get("/about", (req, res) => {
    res.send({
        name: "Harsh", // Updated to your name
        rollNo: "23",
        course: "Computer Engineering"
    });
});

// Contact Route [cite: 391, 1296]
app.get("/contact", (req, res) => {
    res.send("<h1>Contact Me</h1><p>Email: harsh@fragnel.edu.in</p>");
});

// Register Route: POST method testing [cite: 469, 1296]
app.post("/register", (req, res) => {
    res.sendStatus(201); 
});

// Update Route: PUT method testing [cite: 475, 1296]
app.put("/update", (req, res) => {
    res.status(200).send("Student Record Updated");
});

// Post-Lab 2: Dynamic EJS Rendering [cite: 1333-1340]
app.get("/profile", (req, res) => {
    res.render("profile", {
        name: "Harsh",
        branch: "Computer Engineering",
        year: "SE"
    });
});


// --- 3. Start Server --- [cite: 320, 494, 1275, 1294]
app.listen(port, () => {
    console.log(`Server running on port ${port}.`);
});