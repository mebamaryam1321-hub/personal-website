<?php
require "db.php";

// Get all messages, newest first
$result = mysqli_query($conn, "SELECT * FROM messages ORDER BY id DESC");

echo "<h2>Saved Messages</h2>";

// Show them one by one
while ($row = mysqli_fetch_assoc($result)) {
    echo "<p>";
    echo "<b>" . htmlspecialchars($row["name"]) . "</b> (" . htmlspecialchars($row["email"]) . ")<br>";
    echo htmlspecialchars($row["message"]) . "<br>";
    echo "<small>" . $row["created_at"] . "</small>";
    echo "</p><hr>";
}