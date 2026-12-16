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