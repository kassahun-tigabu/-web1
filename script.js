// Smooth scroll animation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Contact form alert (you can replace with backend later)
const form = document.querySelector("form");
form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent successfully! We'll contact you soon.");
  form.reset();
});
