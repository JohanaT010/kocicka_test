const holes = Array.from(document.querySelectorAll('.hole'));
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const highEl = document.getElementById('highscore');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const difficultySelect = document.getElementById('difficulty');

let lastHole = null;
let timeUp = false;
let score = 0;
let timerId = null;
let spawnInterval = 900;
let countdown = 30;
const colorClasses = ['lightgreen','yellow','orange','lightblue','purple','violet','pink','red'];

function randomTime(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}

function randomHole() {
  const idx = Math.floor(Math.random() * holes.length);
  const hole = holes[idx];
  if (hole === lastHole) return randomHole();
  lastHole = hole;
  return hole;
}

function peep() {
  const time = randomTime(spawnInterval / 2, spawnInterval);
  const hole = randomHole();
  if (!hole) return;
  const mole = hole.querySelector('.mole');
  // don't spawn in holes already smashed
  if (hole.dataset.smashed === 'true') {
    if (!timeUp) peep();
    return;
  }
  // pick random color class
  // remove previous color classes
  colorClasses.forEach(c => mole.classList.remove(c));
  const col = colorClasses[Math.floor(Math.random() * colorClasses.length)];
  mole.classList.add(col);
  mole.classList.add('show');
  mole.dataset.active = 'true';
  setTimeout(() => {
    // if mole was smashed while visible, keep it shown permanently
    if (mole.dataset.smashed === 'true') {
      mole.dataset.active = 'false';
      // leave .smashed and visible
    } else {
      mole.classList.remove('show');
      mole.dataset.active = 'false';
    }
    if (!timeUp) peep();
  }, time);
}

function hit(e) {
  const mole = e.currentTarget;
  if (mole.dataset.active !== 'true') return;
  score += 1;
  scoreEl.textContent = score;
  const hole = mole.closest('.hole');
  // mark smashed: stay visible and prevent future spawns here
  mole.classList.add('smashed');
  mole.classList.remove('show');
  mole.dataset.smashed = 'true';
  mole.dataset.active = 'false';
  hole.dataset.smashed = 'true';
  // small hit animation
  mole.classList.add('hit');
  setTimeout(() => mole.classList.remove('hit'), 300);
}

function startGame() {
  score = 0;
  scoreEl.textContent = 0;
  countdown = 30;
  timeEl.textContent = countdown;
  spawnInterval = parseInt(difficultySelect.value, 10);
  timeUp = false;
  // clear smashed state from previous runs
  holes.forEach(h => {
    const m = h.querySelector('.mole');
    m.classList.remove('smashed');
    // remove color classes so new colors will be applied when spawning
    colorClasses.forEach(c => m.classList.remove(c));
    m.dataset.smashed = 'false';
    h.dataset.smashed = 'false';
    m.classList.remove('show');
  });
  peep();
  timerId = setInterval(() => {
    countdown -= 1;
    timeEl.textContent = countdown;
    if (countdown <= 0) endGame();
  }, 1000);
}

function endGame() {
  timeUp = true;
  clearInterval(timerId);
  // hide any visible moles
  holes.forEach(h => {
    const m = h.querySelector('.mole');
    m.classList.remove('show');
    m.dataset.active = 'false';
  });
  const high = parseInt(localStorage.getItem('whac_high') || '0', 10);
  if (score > high) {
    localStorage.setItem('whac_high', score);
    highEl.textContent = score;
  }
}

function resetGame() {
  clearInterval(timerId);
  timeUp = true;
  score = 0;
  scoreEl.textContent = 0;
  countdown = 30;
  timeEl.textContent = countdown;
  // clear smashed and visible states
  holes.forEach(h => {
    const m = h.querySelector('.mole');
    m.classList.remove('smashed');
    m.classList.remove('show');
    m.dataset.smashed = 'false';
    m.dataset.active = 'false';
    h.dataset.smashed = 'false';
  });
}

// attach handlers
holes.forEach(h => {
  const mole = h.querySelector('.mole');
  mole.dataset.active = 'false';
  mole.addEventListener('click', hit);
  // add simple face
  const face = document.createElement('div');
  face.className = 'mole-face';
  face.innerHTML = '<span class="eye left"></span><span class="eye right"></span><span class="mole-nose"></span>';
  mole.appendChild(face);
});

startBtn.addEventListener('click', () => {
  if (!timeUp && timerId) return; // already running
  startGame();
});

resetBtn.addEventListener('click', () => {
  resetGame();
});

// init highscore
highEl.textContent = localStorage.getItem('whac_high') || '0';
