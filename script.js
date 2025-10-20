// let menuicon = document.getElementById("menu-icon");
// let closeicon = document.getElementById("close-icon");
// let nav = document.getElementById("nav");

// menuicon.addEventListener("click", () => {
//   nav.classList.toggle("active");
// });

let menuicon = document.getElementById("menuicon");
// let crossicon = document.getElementById("crossicon")
let navlist = document.getElementById("nav-list");

menuicon.addEventListener("click", () => {
  navlist.classList.toggle("active");
});
