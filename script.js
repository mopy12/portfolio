const marqueeSets = [
  ['Python', 'Random Forest', 'ECLO Forecast', 'R Language', 'NBA Analytics'],
  ['pandas', 'SVM', 'NCAA Probability', 'Excel', 'RMSE · MAE'],
];
const symbols = ['{ }', '01', '▥', 'Σ', '%'];
const tracks = [...document.querySelectorAll('.marquee-track')];

tracks.forEach((track, row) => {
  const repeated = [...marqueeSets[row], ...marqueeSets[row], ...marqueeSets[row]];
  track.innerHTML = repeated.map((name, index) => `
    <div class="marquee-tile">
      <div class="tile-grid"></div><div class="tile-symbol">${symbols[index % symbols.length]}</div>
      <small>DATA / 0${(index % 5) + 1}</small><strong>${name}</strong>
    </div>`).join('');
});

const marquee = document.querySelector('.marquee');
const projectCards = [...document.querySelectorAll('.project-card')];
const animatedText = document.querySelector('[data-animated-text]');
const originalText = animatedText.textContent;
animatedText.textContent = '';
[...originalText].forEach((letter) => {
  const span = document.createElement('span');
  span.textContent = letter === ' ' ? '\u00a0' : letter;
  animatedText.appendChild(span);
});

const updateScroll = () => {
  const offset = (window.scrollY - marquee.offsetTop + window.innerHeight) * 0.3;
  tracks[0].style.transform = `translate3d(${offset - 900}px,0,0)`;
  tracks[1].style.transform = `translate3d(${-offset - 400}px,0,0)`;

  projectCards.forEach((card, index) => {
    const stage = card.parentElement.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - stage.top) / (window.innerHeight + stage.height)));
    const targetScale = 1 - (projectCards.length - 1 - index) * 0.03;
    card.style.transform = `scale(${1 - (1 - targetScale) * progress})`;
    card.style.top = `calc(6rem + ${index * 28}px)`;
  });

  const textRect = animatedText.getBoundingClientRect();
  const textProgress = Math.max(0, Math.min(1, (window.innerHeight * .82 - textRect.top) / (window.innerHeight * .62)));
  [...animatedText.children].forEach((span, index, letters) => {
    span.style.opacity = Math.max(.16, Math.min(1, textProgress * letters.length - index + .16));
  });
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .08 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const magnet = document.querySelector('[data-magnet]');
window.addEventListener('mousemove', (event) => {
  if (window.innerWidth < 760) return;
  const rect = magnet.getBoundingClientRect();
  const padding = 140;
  const nearby = event.clientX > rect.left - padding && event.clientX < rect.right + padding && event.clientY > rect.top - padding && event.clientY < rect.bottom + padding;
  magnet.style.transition = nearby ? 'transform .3s ease-out' : 'transform .65s ease-in-out';
  magnet.style.transform = nearby
    ? `translate3d(calc(-50% + ${(event.clientX - rect.left - rect.width / 2) / 8}px), ${(event.clientY - rect.top - rect.height / 2) / 10}px, 0)`
    : 'translate3d(-50%,0,0)';
}, { passive: true });

window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();
