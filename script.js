const barIcon = document.querySelector("#bars");
const navLinks = document.querySelector(".navLinks");

barIcon.addEventListener("click", () => {
  navLinks.classList.toggle("hide");
  const flag = navLinks.classList.contains("hide");
  barIcon.innerHTML = "";
  if (flag) {
    barIcon.innerHTML = '<i class="fa-solid fa-bars"></i>';
  } else {
    barIcon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  }
});

window.addEventListener("resize", function () {
  const pageWidth = window.innerWidth;
  if (pageWidth > 1024) {
    navLinks.classList.add("hide");
    barIcon.innerHTML = "";
    barIcon.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }
});
