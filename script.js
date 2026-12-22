// Small progressive enhancement: reveal content as it enters the viewport.
const revealTargets = document.querySelectorAll('.project-featured, .project-card, .about-layout, .skill-group, .contact-inner');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((target) => {
    target.classList.add('reveal');
    observer.observe(target);
  });
}
