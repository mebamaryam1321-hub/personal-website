<?php
use PHPMailer\PHPMailer\PHPMailer;

require "PHPMailer/src/Exception.php";
require "PHPMailer/src/PHPMailer.php";
require "PHPMailer/src/SMTP.php";
require "config.php";
require "db.php";

// Only allow form submissions
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: contact.html");
    exit;
}

// Get the data
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$message = trim($_POST["message"] ?? "");

// Check it
$error = "";
if ($name === "") {
    $error = "Please enter your name.";
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $error = "Please enter a valid email.";
} elseif (strlen($message) < 10) {
    $error = "Message must be at least 10 characters.";
}

if ($error !== "") {
    echo $error;
} else {
    // Save the message in the database
    $stmt = mysqli_prepare($conn, "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "sss", $name, $email, $message);
    mysqli_stmt_execute($stmt);

    // Send the email
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host = "smtp.gmail.com";
        $mail->SMTPAuth = true;
        $mail->Username = $gmailUser;
        $mail->Password = $gmailPass;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;
        $mail->CharSet = "UTF-8";

        $mail->setFrom($gmailUser, "My Website");
        $mail->addAddress($gmailUser);
        $mail->addReplyTo($email);
        $mail->Subject = "Website message";
        $mail->Body = "Name: $name\nEmail: $email\n\n$message";

        $mail->send();
        echo "Thank you, " . htmlspecialchars($name) . "! Your message was sent.";
    } catch (Exception $e) {
        echo "Sorry, not sent: " . htmlspecialchars($mail->ErrorInfo);
    }
}

echo "<br><a href='contact.html'>Go back</a>";