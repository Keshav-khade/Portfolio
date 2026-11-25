// af19a424-e3a1-411c-a9fd-4c55936dda99

const sideMenu = document.querySelector("#sidemenu");
const navBar = document.querySelector("nav");
const navLinks = document.querySelector("nav ul");

function openMenu() {
  sideMenu.style.transform = "translateX(-16rem)";
}

function closeMenu() {
  sideMenu.style.transform = "translateX(0)";
}

// ---------- navbar scroll effect ----------
const scrolledNav = ["bg-white/50", "backdrop-blur-lg", "shadow-sm", "dark:bg-darkTheme/70", "dark:shadow-white/20"];
const linksBox = ["bg-white/50", "shadow-sm", "dark:border", "dark:border-white/50", "dark:bg-transparent"];

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navBar.classList.add(...scrolledNav);
    navLinks.classList.remove(...linksBox);
  } else {
    navBar.classList.remove(...scrolledNav);
    navLinks.classList.add(...linksBox);
  }
});

// ---------- light / dark mode ----------
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.theme = isDark ? "dark" : "light";
}