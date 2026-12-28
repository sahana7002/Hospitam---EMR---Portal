
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const appointmentRoutes = require("./routes/appointmentRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const reportsRoutes = require("./routes/reportsRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

// Student 3 routes
const visitRoutes = require("./routes/visitRoutes");
const diagnosisRoutes = require("./routes/diagnosisRoutes");
const prescriptionRoutes = require("./routes/prescriptionRoutes");
const labReportRoutes = require("./routes/labReportRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Student 1 authentication
app.use("/api/auth", authRoutes);

// Student 4 routes
app.use("/api/appointments", appointmentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportsRoutes);

// Student 3 routes
app.use("/api/visits", visitRoutes);
app.use("/api/diagnoses", diagnosisRoutes);
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/labreports", labReportRoutes);

// Student 1 User Management
app.use("/api/users", userRoutes);

console.log("Student 1 authentication routes loaded");
console.log("Student 1 User Management routes loaded");
console.log("Student 3 routes loaded");
console.log("Student 4 routes loaded");

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found",
        requestedUrl: req.originalUrl
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});
