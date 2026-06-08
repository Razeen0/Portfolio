// Fade-in entire page on load
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// Animate cards in when scrolled into view
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.card').forEach(card => {
  observer.observe(card);
});
