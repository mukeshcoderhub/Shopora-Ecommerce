import { getUserDetails } from "./user.js";

const goToCart = document.querySelector("#goToCart");

const user = await getUserDetails();
goToCart.addEventListener("click", () => {
  if (user) {
    return (window.location.href = "cart.html");
  }

  alert("Login first");
  window.location.href = "index.html";
});

//mobile menu

const header = document.querySelector("header");
const MobileSidebar = document.querySelector(".mobile-sidebar");

header.addEventListener("click", (e) => {
  const btn = e.target.closest("#MobileNavbarToggle");

  if (btn) {
    btn.addEventListener("click", () => {
      MobileSidebar.classList.toggle("remove");
    });
  }
});
