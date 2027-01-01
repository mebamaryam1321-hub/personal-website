// ===== Scroll Progress Bar =====
const bar = document.createElement("div");
bar.id = "progress-bar";
document.body.appendChild(bar);

function updateBar() {
    const page = document.documentElement;
    const scrollable = page.scrollHeight - page.clientHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    bar.style.width = percent + "%";
}

window.addEventListener("scroll", updateBar);
window.addEventListener("resize", updateBar);
updateBar();

// ===== Dark / Light Mode =====
const button = document.createElement("button");
button.id = "theme-toggle";
button.type = "button";
document.body.appendChild(button);

function setTheme(theme) {
    const isLight = theme === "light";
    document.documentElement.classList.toggle("light", isLight);
    button.textContent = isLight ? "🌙 Dark" : "☀️ Light";
    localStorage.setItem("theme", theme);
}

setTheme(localStorage.getItem("theme") || "dark");

button.addEventListener("click", function () {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "dark" : "light");
});
// ===== Contact Form Validation =====
const form = document.getElementById("contact-form");

if (form) {
    const note = document.createElement("p");
    note.id = "form-note";
    form.appendChild(note);

    form.addEventListener("submit", function (event) {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let error = "";
        if (name === "") {
            error = "Please enter your name.";
        } else if (!emailPattern.test(email)) {
            error = "Please enter a valid email.";
        } else if (message.length < 10) {
            error = "Message must be at least 10 characters.";
        }

        if (error) {
            event.preventDefault(); // stop only if there is a mistake
        }

        note.className = error ? "error" : "success";
        note.textContent = error || "Sending...";
    });
}
}// ===== Back to Top Button =====
const topButton = document.createElement("button");
topButton.id = "back-to-top";
topButton.type = "button";
topButton.textContent = "↑";
topButton.setAttribute("aria-label", "Back to top");
document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    topButton.classList.toggle("show", window.scrollY > 300);
});

topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

