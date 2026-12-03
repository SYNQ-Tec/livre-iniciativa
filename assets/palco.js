
const motionSwitch = document.querySelector('#stage-motion');
const hero = document.querySelector('.hero');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused = false;

function setMotion() {
  const off = motionPaused || reducedMotion.matches;
  hero.classList.toggle('motion-off', off);
  motionSwitch.hidden = reducedMotion.matches;
  motionSwitch.setAttribute('aria-pressed', String(off));
  motionSwitch.textContent = off ? 'Retomar movimento' : 'Pausar movimento';
  if (off) {
    hero.style.removeProperty('--spot-x');
    hero.style.removeProperty('--spot-y');
  }
}

hero.classList.add('motion-ready');
setMotion();
motionSwitch.addEventListener('click', () => {
  motionPaused = !motionPaused;
  setMotion();
});
reducedMotion.addEventListener('change', setMotion);
hero.addEventListener('pointermove', event => {
  if (motionPaused || reducedMotion.matches || event.pointerType !== 'mouse') return;
  const rect = hero.getBoundingClientRect();
  hero.style.setProperty('--spot-x', (event.clientX - rect.left) / rect.width * 100 + '%');
  hero.style.setProperty('--spot-y', (event.clientY - rect.top) / rect.height * 100 + '%');
});

const search = document.querySelector('#score-search');
const status = document.querySelector('#score-status');
const rows = [...document.querySelectorAll('.score-row')];

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
}

const scoreNames = rows.map(row => normalize(row.querySelector('h3').textContent));
search.closest('.score-filter').hidden = false;
search.addEventListener('input', () => {
  const query = normalize(search.value);
  let count = 0;
  rows.forEach((row, index) => {
    const matches = query === '' || scoreNames[index].includes(query);
    row.hidden = !matches;
    if (matches) count += 1;
  });
  status.textContent = count === 0 ? 'Nenhuma partitura encontrada.' :
    count === 1 ? '1 partitura encontrada.' : count + ' partituras encontradas.';
});

const player = document.querySelector('#album-player');
player.addEventListener('toggle', () => {
  if (!player.open || player.querySelector('iframe')) return;
  const frame = document.createElement('iframe');
  frame.title = 'Player do álbum Livre Iniciativa no Bandcamp';
  frame.src = player.dataset.source;
  player.append(frame);
});
