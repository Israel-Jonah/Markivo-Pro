// Smooth scroll to section
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

// Toggle mobile menu
function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
}

// Header background on scroll
window.addEventListener("scroll", () => {
  document.getElementById("nav").classList.toggle("scrolled", window.scrollY > 50);
});

// Image modal
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");

function openImage(src) {
  modalImg.src = src;
  modal.classList.add("active");
}

function closeImage() {
  modal.classList.remove("active");
}

// Event delegation for better performance
document.addEventListener("click", (e) => {
  // Smooth scroll buttons
  if (e.target.dataset.scroll) {
    scrollToSection(e.target.dataset.scroll);
  }
  
  // Service cards
  if (e.target.closest(".card[data-service]")) {
    const service = e.target.closest(".card").dataset.service;
    alert(`${service} Service Clicked`);
  }
  
  // Gallery images
  if (e.target.closest(".gallery img")) {
    openImage(e.target.src);
  }
  
  // Close modal on background click
  if (e.target === modal) {
    closeImage();
  }
  
  // Mobile menu toggle
  if (e.target.id === "menuToggle") {
    toggleMenu();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeImage();
  }
});