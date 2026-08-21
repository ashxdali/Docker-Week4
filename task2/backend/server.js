const express = require("express");
const mysql = require("mysql2");

const app = express();
const PORT = 3000;

const db = mysql.createPool({
    host: "database",
    user: "appuser",
    password: "apppassword",
    database: "appdb",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

app.get("/", (req, res) => {
    res.json({
        message: "Backend is running successfully"
    });
});

app.get("/api/status", (req, res) => {
    db.query("SELECT 1", (err) => {
        if (err) {
            console.error("Database error:", err);

            return res.status(500).json({
                backend: "running",
                database: "not connected"
            });
        }

        res.json({
            backend: "running",
            database: "connected"
        });
    });
});

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});
