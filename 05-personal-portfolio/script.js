const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("main-nav");
const helloButton = document.getElementById("hello-button");
const helloMessage = document.getElementById("hello-message");
const year = document.getElementById("year");

// Keep the footer year up to date automatically.
year.textContent = new Date().getFullYear();

// Open and close the mobile navigation menu.
menuButton.addEventListener("click", () => {
  const menuIsOpen = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(menuIsOpen));
});

// Close the mobile menu after a navigation link is selected.
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Display a short message when the visitor clicks the button.
helloButton.addEventListener("click", () => {
  helloMessage.textContent = "Thanks for visiting my portfolio!";
});
