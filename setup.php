<?php
// 1. Connect to MySQL
$conn = mysqli_connect("localhost", "root", "");

// 2. Create the database
mysqli_query($conn, "CREATE DATABASE IF NOT EXISTS mysite");
mysqli_select_db($conn, "mysite");

// 3. Create the table
mysqli_query($conn, "CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)");

echo "Database and table are ready!";