const toggleBtn = document.getElementById("themeToggle");
const icon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

toggleBtn.addEventListener("click", () => {
  const currentTheme = document.body.classList.contains("dark")
    ? "light"
    : "dark";

  setTheme(currentTheme);
  localStorage.setItem("theme", currentTheme);
});

function setTheme(theme) {
  document.body.classList.remove("light", "dark");
  document.body.classList.add(theme);

  if (theme === "dark") {
    icon.className = "bi bi-moon-fill";
  } else {
    icon.className = "bi bi-sun-fill";
  }
}
