const text = "Frontend Web Development Student";
let i = 0;

function typeEffect() {
  if (i < text.length) {
    document.querySelector(".typing").textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 80);
  }
}
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("active");
}

typeEffect();
