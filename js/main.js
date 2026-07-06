// Gentle fade-in on scroll for elements marked .fade-in
(function () {
  var faders = document.querySelectorAll('.fade-in');
  if (!('IntersectionObserver' in window)) {
    faders.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  faders.forEach(function (el) { observer.observe(el); });
})();
