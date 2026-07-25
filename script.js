(() => {
  'use strict';

  // ---------- Elements ----------

  const screens = Array.from(document.querySelectorAll('.screen'));
  const btnStart = document.getElementById('btn-start');
  const btnYes = document.getElementById('btn-yes');
  const btnNo = document.getElementById('btn-no');
  const typewriterEl = document.getElementById('typewriter-text');
  const messageScreen = document.getElementById('screen-message');
  const fxLayer = document.getElementById('fx-layer');
  const musicBtn = document.getElementById('btn-music');
  const bgMusic = document.getElementById('bg-music');

  // ---------- Screen navigation ----------

  function showScreen(id) {
    screens.forEach((screen) => {
      const isActive = screen.id === id;
      screen.classList.toggle('is-active', isActive);
      screen.setAttribute('aria-hidden', String(!isActive));
    });
  }

  // ---------- Typewriter effect ----------

  const MESSAGE = [
    'Oi, Leticia!',
    '',
    'Queria te contar uma coisa boba, mas que pra mim é bem importante.',
    '',
    'Esses últimos tempos do seu lado deixaram tudo mais leve. Toda conversa boba, toda risada sem motivo, todo "bom dia" viraram a melhor parte do meu dia.',
    '',
    'Já perdi a conta de quantas vezes pensei em te chamar pra namorar, mas esperava uma certeza sua, enfim, resolvi parar de enrolar e perguntar de um jeito diferente...',
  ].join('\n');

  const TYPE_SPEED_NORMAL = 32;
  const TYPE_SPEED_FAST = 6;
  const PUNCTUATION_PAUSE = 160;

  let charIndex = 0;
  let isFast = false;
  let typeTimeoutId = null;
  let typingStarted = false;
  let typingDone = false;

  function typeNextChar() {
    if (charIndex >= MESSAGE.length) {
      finishTyping();
      return;
    }

    const char = MESSAGE[charIndex];
    typewriterEl.textContent += char;
    charIndex += 1;

    let delay = isFast ? TYPE_SPEED_FAST : TYPE_SPEED_NORMAL;
    if (!isFast && /[.,!?]/.test(char)) delay += PUNCTUATION_PAUSE;

    typeTimeoutId = setTimeout(typeNextChar, delay);
  }

  function startTyping() {
    if (typingStarted) return;
    typingStarted = true;
    typewriterEl.textContent = '';
    typeTimeoutId = setTimeout(typeNextChar, TYPE_SPEED_NORMAL);
  }

  function completeTypingInstantly() {
    clearTimeout(typeTimeoutId);
    typewriterEl.textContent = MESSAGE;
    charIndex = MESSAGE.length;
    finishTyping();
  }

  function finishTyping() {
    if (typingDone) return;
    typingDone = true;
    setTimeout(() => showScreen('screen-question'), 900);
  }

  function handleAccelerate() {
    if (typingDone) return;
    if (!isFast) {
      isFast = true;
      return;
    }
    completeTypingInstantly();
  }

  messageScreen.addEventListener('click', handleAccelerate);
  messageScreen.addEventListener('touchstart', handleAccelerate, { passive: true });

  // ---------- "Não" button flees ----------

  const FLEE_MARGIN = 16;

  function randomPositionAwayFrom(width, height, avoidRect) {
    const maxX = Math.max(FLEE_MARGIN, window.innerWidth - width - FLEE_MARGIN);
    const maxY = Math.max(FLEE_MARGIN, window.innerHeight - height - FLEE_MARGIN);

    let x = FLEE_MARGIN;
    let y = FLEE_MARGIN;

    for (let attempt = 0; attempt < 6; attempt += 1) {
      x = FLEE_MARGIN + Math.random() * (maxX - FLEE_MARGIN);
      y = FLEE_MARGIN + Math.random() * (maxY - FLEE_MARGIN);

      if (!avoidRect) break;

      const overlapsX = x < avoidRect.right + 24 && x + width > avoidRect.left - 24;
      const overlapsY = y < avoidRect.bottom + 24 && y + height > avoidRect.top - 24;
      if (!(overlapsX && overlapsY)) break;
    }

    return { x, y };
  }

  function moveNoButton() {
    const rect = btnNo.getBoundingClientRect();

    if (!btnNo.classList.contains('is-fleeing')) {
      btnNo.style.setProperty('--fleeing-x', `${rect.left}px`);
      btnNo.style.setProperty('--fleeing-y', `${rect.top}px`);
      btnNo.classList.add('is-fleeing');
      // Force reflow so the next property change animates from the current spot.
      void btnNo.offsetWidth;
    }

    const yesRect = btnYes.getBoundingClientRect();
    const { x, y } = randomPositionAwayFrom(rect.width, rect.height, yesRect);

    btnNo.style.setProperty('--fleeing-x', `${x}px`);
    btnNo.style.setProperty('--fleeing-y', `${y}px`);
  }

  function clampFleeingButton() {
    if (!btnNo.classList.contains('is-fleeing')) return;
    const rect = btnNo.getBoundingClientRect();
    const maxX = Math.max(FLEE_MARGIN, window.innerWidth - rect.width - FLEE_MARGIN);
    const maxY = Math.max(FLEE_MARGIN, window.innerHeight - rect.height - FLEE_MARGIN);
    const x = Math.min(Math.max(rect.left, FLEE_MARGIN), maxX);
    const y = Math.min(Math.max(rect.top, FLEE_MARGIN), maxY);
    btnNo.style.setProperty('--fleeing-x', `${x}px`);
    btnNo.style.setProperty('--fleeing-y', `${y}px`);
  }

  btnNo.addEventListener('mouseenter', moveNoButton);
  btnNo.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch') return; // touchstart handles mobile
    moveNoButton();
  });
  btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });
  btnNo.addEventListener('click', (e) => {
    // Safety net: should rarely fire since the button flees before a click lands.
    e.preventDefault();
    moveNoButton();
  });
  window.addEventListener('resize', clampFleeingButton);

  // ---------- "Sim" button ----------

  btnYes.addEventListener('click', () => {
    showScreen('screen-success');
    celebrate();
  });

  btnStart.addEventListener('click', () => {
    showScreen('screen-message');
    startTyping();
  });

  // ---------- Celebration effects ----------

  const HEART_EMOJIS = ['❤️', '💖', '💕', '💗', '💘'];
  const CONFETTI_COLORS = ['#ff4f81', '#6a11cb', '#ffffff', '#ff8fb3'];

  function createFxPiece({ type }) {
    const piece = document.createElement('span');
    piece.className = `fx-piece ${type === 'heart' ? 'fx-heart' : 'fx-confetti'}`;

    const size = type === 'heart' ? 14 + Math.random() * 16 : 6 + Math.random() * 8;
    const duration = 3.2 + Math.random() * 2.4;
    const delay = Math.random() * 1.4;
    const drift = Math.random() * 160 - 80;
    const rotate = 180 + Math.random() * 360;

    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty('--fx-size', `${size}px`);
    piece.style.setProperty('--fx-drift', `${drift}px`);
    piece.style.setProperty('--fx-rotate', `${rotate}deg`);
    piece.style.animationDuration = `${duration}s`;
    piece.style.animationDelay = `${delay}s`;

    if (type === 'heart') {
      piece.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
    } else {
      piece.style.setProperty('--fx-color', CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]);
    }

    piece.addEventListener('animationend', () => piece.remove());
    return piece;
  }

  function spawnBurst(heartCount, confettiCount) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < heartCount; i += 1) fragment.appendChild(createFxPiece({ type: 'heart' }));
    for (let i = 0; i < confettiCount; i += 1) fragment.appendChild(createFxPiece({ type: 'confetti' }));
    fxLayer.appendChild(fragment);
  }

  let celebrationInterval = null;

  function celebrate() {
    spawnBurst(24, 36);
    if (celebrationInterval) return;
    celebrationInterval = setInterval(() => spawnBurst(3, 4), 2200);
  }

  // ---------- Background music (optional) ----------

  let isPlaying = false;

  musicBtn.addEventListener('click', () => {
    if (!isPlaying) {
      bgMusic.play()
        .then(() => {
          isPlaying = true;
          musicBtn.classList.add('is-playing');
          musicBtn.textContent = '🎵 Pausar música';
        })
        .catch(() => {
          musicBtn.textContent = '🎵 Adicione a música em assets/music';
        });
    } else {
      bgMusic.pause();
      isPlaying = false;
      musicBtn.classList.remove('is-playing');
      musicBtn.textContent = '🎵 Tocar nossa música';
    }
  });
})();
