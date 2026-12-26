const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');

    menuBtn.textContent = nav.classList.contains('open')
        ? '✕'
        : '☰';
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuBtn.textContent = '☰';
    });
});

document.getElementById('year').textContent =
    new Date().getFullYear();

// Анімація появи елементів під час прокручування
const revealElements = document.querySelectorAll(
  '.section, .history-card, .gallery a'
);

revealElements.forEach(element => {
  element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});
