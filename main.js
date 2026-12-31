
document.addEventListener("DOMContentLoaded", function () {

  // Smooth navigation
  const navLinks = document.querySelectorAll('nav a, .nav-button, .button');

  navLinks.forEach(link => {
    link.addEventListener("click", function (event) {
      const target = this.getAttribute("href");

      if (target && target.startsWith("#")) {
        const section = document.querySelector(target);

        if (section) {
          event.preventDefault();
          section.scrollIntoView({
            behavior: "smooth"
          });
        }
      }
    });
  });

  // Reveal sections when scrolling
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {
    threshold: 0.12
  });

  sections.forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
  });

  // WhatsApp booking
  const bookingButtons = document.querySelectorAll(
    '.button[href*="wa.me"]'
  );

  bookingButtons.forEach(button => {
    button.addEventListener("click", function () {
      console.log("Opening Maximum Decoration Service WhatsApp booking.");
    });
  });

  // Current year in footer
  const footer = document.querySelector("footer");

  if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = footer.innerHTML.replace("© 2026", "© " + year);
  }

});

