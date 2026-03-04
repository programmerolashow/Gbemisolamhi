// ===== Scroll Animation =====
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".animate");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // Trigger once
        }
      });
    },
    { threshold: 0.2 } // 20% visible triggers animation
  );

  elements.forEach(el => observer.observe(el));
});

// ===== Smooth Scroll + Navigate for "View More" Button =====
document.addEventListener("DOMContentLoaded", () => {
  const viewMoreLink = document.querySelector(".view-more a");
  if (viewMoreLink) {
    viewMoreLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
      });

      // Wait 1 second for scroll animation, then navigate
      setTimeout(() => {
        window.location.href = "./gallery.html";
      }, 1000);
    });
  }
});

// ===== Optional: Animate Gallery Hover =====
const galleryImages = document.querySelectorAll(".gallery img");
galleryImages.forEach(img => {
  img.addEventListener("mouseenter", () => {
    img.style.transition = "transform 0.4s ease, box-shadow 0.4s ease";
    img.style.transform = "scale(1.05)";
    img.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
  });
  img.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
    img.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
  });
});
