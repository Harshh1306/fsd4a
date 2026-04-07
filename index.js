import express from "express";
import morgan from "morgan";
import { dirname } from "path";
import { fileURLToPath } from "url";

// Setup for __dirname in ES Modules [cite: 745, 931, 1077]
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

// 1. Middleware
// Log HTTP requests in the terminal [cite: 649, 799, 1297]
app.use(morgan("combined")); 

// Parse incoming request bodies (form data) [cite: 642, 753, 959, 1317]
app.use(express.urlencoded({ extended: true })); 

// Set EJS as the templating engine [cite: 1175, 1328]
app.set("view engine", "ejs");

// 2. Routes

// Root Route [cite: 336, 457, 1296]
app.get("/", (req, res) => {
    res.send("<h1>Welcome to the Student Information Server</h1>");
});

// About Route: Returns Student Info [cite: 1296, 1303-1306]
app.get("/about", (req, res) => {
    res.send({
        name: "Joshua", // Replace with your name
        rollNo: "23",
        course: "Computer Engineering"
    });
});

// Contact Route [cite: 391, 1296]
app.get("/contact", (req, res) => {
    res.send("<h1>Contact Me</h1><p>Email: joshua.michael@fragnel.edu.in</p>");
});

// Register Route (POST): Returns status 201 [cite: 469, 1296]
app.post("/register", (req, res) => {
    res.sendStatus(201); 
});

// Update Route (PUT): Returns status 200 [cite: 475, 1296]
app.put("/update", (req, res) => {
    res.status(200).send("Student Record Updated");
});

// Post-Lab 1: Form Submission Route [cite: 761, 968, 1318-1319]
app.post("/submit", (req, res) => {
    const { studentName, branch, year } = req.body;
    res.send(`
        <h1>Submitted Information</h1>
        <p>Student Name: ${studentName}</p>
        <p>Branch: ${branch}</p>
        <p>Year: ${year}</p>
    `);
});

// Post-Lab 2: Dynamic EJS Rendering [cite: 1333-1340]
app.get("/profile", (req, res) => {
    res.render("profile", {
        name: "Joshua",
        branch: "Computer Engineering",
        year: "SE"
    });
});

// 3. Start Server [cite: 320, 494, 1275, 1294]
app.listen(port, () => {
    console.log(`Server running on port ${port}.`);
});