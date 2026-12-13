const cards = document.querySelectorAll(
  '.destination, .food, .contact-us'
);

cards.forEach(card => {
  const video = card.querySelector('video');

  if (!video) return;

  card.addEventListener('mouseenter', async () => {
    video.style.opacity = '1';

    try {
      await video.play();
    } catch (error) {
      console.log('Video playback error:', error);
    }
  });

  card.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
    video.style.opacity = '0';
  });
});

// Back to Top Button
const backToTop = document.getElementById("backToTop");

// Show button when scrolling down
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

// Scroll back to top when clicked
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});