/* =========================================================
   ROSHNI — OUR LOVE STORY
   All interactivity: typewriter, stars, petals, cursor hearts,
   countdown, love meter, reasons cards, scroll reveals,
   gallery lightbox, music toggle, surprise letter + fireworks.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =======================================================
     1) TYPEWRITER HERO HEADLINE
     ======================================================= */
  const typewriterEl = document.getElementById('typewriter');
  const typewriterText = "Roshni, You Are the Most Beautiful Part of My Life ❤️";
  let twIndex = 0;

  function typeNextChar(){
    if (twIndex <= typewriterText.length){
      typewriterEl.textContent = typewriterText.slice(0, twIndex);
      twIndex++;
      setTimeout(typeNextChar, 55);
    }
  }
  setTimeout(typeNextChar, 900); // small delay so page settles first


  /* =======================================================
     2) STARFIELD CANVAS (ambient background)
     ======================================================= */
  const starsCanvas = document.getElementById('stars-canvas');
  const starsCtx = starsCanvas.getContext('2d');
  let stars = [];

  function resizeStarsCanvas(){
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
    const count = Math.floor((starsCanvas.width * starsCanvas.height) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * starsCanvas.width,
      y: Math.random() * starsCanvas.height,
      r: Math.random() * 1.4 + 0.3,
      baseAlpha: Math.random() * 0.6 + 0.2,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function drawStars(time){
    starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
    stars.forEach(s => {
      const alpha = s.baseAlpha + Math.sin(time * s.twinkleSpeed + s.phase) * 0.3;
      starsCtx.beginPath();
      starsCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      starsCtx.fillStyle = `rgba(255, 230, 240, ${Math.max(0, alpha)})`;
      starsCtx.fill();
    });
    requestAnimationFrame(drawStars);
  }

  resizeStarsCanvas();
  window.addEventListener('resize', resizeStarsCanvas);
  requestAnimationFrame(drawStars);


  /* =======================================================
     3) FALLING ROSE PETALS
     ======================================================= */
  const petalsCanvas = document.getElementById('petals-canvas');
  const petalsCtx = petalsCanvas.getContext('2d');
  let petals = [];
  const MAX_PETALS = 45;

  function resizePetalsCanvas(){
    petalsCanvas.width = window.innerWidth;
    petalsCanvas.height = window.innerHeight;
  }
  resizePetalsCanvas();
  window.addEventListener('resize', resizePetalsCanvas);

  function makePetal(){
    return {
      x: Math.random() * petalsCanvas.width,
      y: -20 - Math.random() * 200,
      size: Math.random() * 8 + 6,
      speedY: Math.random() * 0.6 + 0.4,
      speedX: Math.random() * 0.6 - 0.3,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.02 + 0.01,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      hue: Math.random() > 0.5 ? '#ff6b95' : '#e0294f'
    };
  }

  function drawPetal(p){
    petalsCtx.save();
    petalsCtx.translate(p.x, p.y);
    petalsCtx.rotate(p.rotation);
    petalsCtx.fillStyle = p.hue;
    petalsCtx.globalAlpha = 0.75;
    petalsCtx.beginPath();
    // simple petal shape: an ellipse tapered at one end
    petalsCtx.ellipse(0, 0, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
    petalsCtx.fill();
    petalsCtx.restore();
  }

  function updatePetals(){
    petalsCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);

    if (petals.length < MAX_PETALS && Math.random() < 0.06){
      petals.push(makePetal());
    }

    petals.forEach(p => {
      p.sway += p.swaySpeed;
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.sway) * 0.6;
      p.rotation += p.rotationSpeed;
      drawPetal(p);
    });

    petals = petals.filter(p => p.y < petalsCanvas.height + 40);
    requestAnimationFrame(updatePetals);
  }
  requestAnimationFrame(updatePetals);


  /* =======================================================
     4) FLOATING HEARTS FOLLOWING THE MOUSE
     ======================================================= */
  const heartsCanvas = document.getElementById('hearts-canvas');
  const heartsCtx = heartsCanvas.getContext('2d');
  let cursorHearts = [];
  let lastHeartTime = 0;

  function resizeHeartsCanvas(){
    heartsCanvas.width = window.innerWidth;
    heartsCanvas.height = window.innerHeight;
  }
  resizeHeartsCanvas();
  window.addEventListener('resize', resizeHeartsCanvas);

  function spawnCursorHeart(x, y){
    cursorHearts.push({
      x, y,
      size: Math.random() * 10 + 8,
      life: 1,
      vy: -(Math.random() * 0.8 + 0.6),
      vx: (Math.random() - 0.5) * 0.8
    });
    if (cursorHearts.length > 60) cursorHearts.shift();
  }

  function drawHeartShape(ctx, x, y, size, alpha){
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#ff6b95';
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(x, y + topCurveHeight);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.4, x, y + size);
    ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.4, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function updateCursorHearts(){
    heartsCtx.clearRect(0, 0, heartsCanvas.width, heartsCanvas.height);
    cursorHearts.forEach(h => {
      h.y += h.vy;
      h.x += h.vx;
      h.life -= 0.012;
      drawHeartShape(heartsCtx, h.x, h.y, h.size, Math.max(0, h.life));
    });
    cursorHearts = cursorHearts.filter(h => h.life > 0);
    requestAnimationFrame(updateCursorHearts);
  }
  requestAnimationFrame(updateCursorHearts);

  // throttle heart spawning so we don't flood on fast mouse movement
  window.addEventListener('mousemove', (e) => {
    const now = performance.now();
    if (now - lastHeartTime > 60){
      spawnCursorHeart(e.clientX, e.clientY);
      lastHeartTime = now;
    }
  });
  // light touch support for mobile
  window.addEventListener('touchmove', (e) => {
    const now = performance.now();
    if (now - lastHeartTime > 100 && e.touches[0]){
      spawnCursorHeart(e.touches[0].clientX, e.touches[0].clientY);
      lastHeartTime = now;
    }
  }, { passive: true });


  /* =======================================================
     7) 100 REASONS — generated from array below
     EDIT ME: change/add/remove strings in this array
     ======================================================= */
  const reasons = [
    "Your smile is the first thing I look forward to each day.",
    "The way you laugh at your own jokes before finishing them.",
    "You make ordinary days feel like an event.",
    "You remember the tiny things I mention once.",
    "The way your eyes soften when you're really listening.",
    "You say what you mean, kindly and clearly.",
    "You're the calmest person in a chaotic room.",
    "The way you hum without noticing you're doing it.",
    "You make me want to be a better person, quietly.",
    "You never make me feel small for asking questions.",
    "Your patience with people who don't deserve it.",
    "The way you get excited about small good news.",
    "You give the best, most honest advice.",
    "You dance a little when a good song plays.",
    "The way you say my name.",
    "You notice when I'm quiet and ask why.",
    "Your handwriting looks like it belongs in a letter.",
    "You never let an argument end in silence.",
    "The way you care for the people you love, fiercely.",
    "You make plans and actually follow through on them.",
    "Your laugh is unmistakable in a crowded room.",
    "You're brave about things that scare you.",
    "The way you fall asleep mid-sentence sometimes.",
    "You ask 'did you eat?' before anything else.",
    "You have opinions about everything and I love hearing them.",
    "The way you defend the people you care about.",
    "You make the ordinary parts of life feel warmer.",
    "Your curiosity about things that have nothing to do with you.",
    "You forgive easily but you don't forget the important things.",
    "The way you say 'I'm proud of you' and mean it.",
    "You keep your promises, even the small ones.",
    "Your taste in music that I secretly love now too.",
    "The way you get shy when you're complimented.",
    "You always know when I need space and when I need company.",
    "Your handwriting on little notes you leave.",
    "The way you say things without needing to be asked twice.",
    "You believe in people before they believe in themselves.",
    "The comfort of your voice on a bad day.",
    "You make me laugh at the worst possible moments.",
    "The way you plan surprises down to the smallest detail.",
    "Your loyalty, quiet and constant.",
    "The way you say 'come here' when I'm upset.",
    "You never let me feel alone in a hard moment.",
    "Your honesty, even when it's inconvenient.",
    "The way you get invested in shows we're not even watching together.",
    "You ask good questions instead of giving quick answers.",
    "Your hands, always finding mine without thinking.",
    "The way you remember anniversaries I forget.",
    "You make effort look effortless.",
    "The way you say goodnight like it matters.",
    "Your instinct to take care of people before yourself.",
    "The way a bad day disappears the moment I hear from you.",
    "You make future plans with me like they're already certain.",
    "Your stubbornness about the things that actually matter.",
    "The way you say 'we' instead of 'I' now.",
    "You make me feel like home, wherever we are.",
    "The way you hold onto hope even when it's hard.",
    "Your kindness to strangers when no one's watching.",
    "The way you say sorry first, even when it's not your fault.",
    "You make me want to write things like this.",
    "Simply put — you're Roshni, and that's reason enough."
  ];

  const reasonsGrid = document.getElementById('reasons-grid');
  reasons.forEach((text, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card glass-panel';
    card.innerHTML = `<span class="reason-num">${String(i + 1).padStart(2, '0')}</span><p>${text}</p>`;
    reasonsGrid.appendChild(card);
  });


  /* =======================================================
     8) SCROLL REVEAL — reasons, gallery items, timeline
     ======================================================= */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reason-card, .timeline-item')
    .forEach(el => revealObserver.observe(el));


  /* =======================================================
     10) MUSIC PLAY/PAUSE
     ======================================================= */
  const musicToggle = document.getElementById('music-toggle');
  const bgMusic = document.getElementById('bg-music');
  const musicLabel = musicToggle.querySelector('.music-label');

  musicToggle.addEventListener('click', () => {
    if (!bgMusic.src){
      musicLabel.textContent = 'Add a track first';
      return; // no audio source set — see comment in index.html
    }
    if (bgMusic.paused){
      bgMusic.play();
      musicToggle.classList.add('playing');
      musicLabel.textContent = 'Pause music';
    } else {
      bgMusic.pause();
      musicToggle.classList.remove('playing');
      musicLabel.textContent = 'Play music';
    }
  });


  /* =======================================================
     11) SURPRISE BUTTON — love letter modal + fireworks
     ======================================================= */
  const surpriseBtn = document.getElementById('surprise-btn');
  const letterModal = document.getElementById('letter-modal');
  const letterClose = document.getElementById('letter-close');
  const fireworksCanvas = document.getElementById('fireworks-canvas');
  const fireworksCtx = fireworksCanvas.getContext('2d');
  let fireworkParticles = [];
  let fireworksRunning = false;

  function resizeFireworksCanvas(){
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
  }
  resizeFireworksCanvas();
  window.addEventListener('resize', resizeFireworksCanvas);

  function burstFirework(x, y){
    const count = 40;
    for (let i = 0; i < count; i++){
      const angle = (Math.PI * 2 * i) / count;
      const speed = Math.random() * 3 + 2;
      fireworkParticles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: Math.random() > 0.5 ? '255, 107, 149' : '232, 195, 122',
        isHeart: Math.random() > 0.7
      });
    }
  }

  function animateFireworks(){
    if (!fireworksRunning) return;
    fireworksCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    fireworkParticles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.03; // gentle gravity
      p.life -= 0.015;

      if (p.isHeart){
        drawHeartShape(fireworksCtx, p.x, p.y, 10, Math.max(0, p.life));
      } else {
        fireworksCtx.save();
        fireworksCtx.globalAlpha = Math.max(0, p.life);
        fireworksCtx.fillStyle = `rgb(${p.color})`;
        fireworksCtx.beginPath();
        fireworksCtx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        fireworksCtx.fill();
        fireworksCtx.restore();
      }
    });

    fireworkParticles = fireworkParticles.filter(p => p.life > 0);
    requestAnimationFrame(animateFireworks);
  }

  function launchFireworksShow(){
    fireworksRunning = true;
    fireworkParticles = [];
    animateFireworks();

    // a few bursts across the screen for a celebratory feel
    const bursts = [0, 300, 600, 900];
    bursts.forEach(delay => {
      setTimeout(() => {
        const x = fireworksCanvas.width * (0.25 + Math.random() * 0.5);
        const y = fireworksCanvas.height * (0.25 + Math.random() * 0.35);
        burstFirework(x, y);
      }, delay);
    });

    // stop the loop after the show settles, to save performance
    setTimeout(() => { fireworksRunning = false; }, 4000);
  }

  surpriseBtn.addEventListener('click', () => {
    letterModal.classList.add('open');
    letterModal.setAttribute('aria-hidden', 'false');
    launchFireworksShow();
  });

  function closeLetterModal(){
    letterModal.classList.remove('open');
    letterModal.setAttribute('aria-hidden', 'true');
    fireworksRunning = false;
  }
  letterClose.addEventListener('click', closeLetterModal);
  letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) closeLetterModal();
  });


  /* =======================================================
     12) DOT NAV — active state on scroll + smooth scroll
     ======================================================= */
  const navDots = document.querySelectorAll('.dot-nav .dot');
  const sections = Array.from(navDots).map(dot =>
    document.querySelector(dot.getAttribute('href'))
  );

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = '#' + entry.target.id;
        navDots.forEach(dot => {
          dot.classList.toggle('active', dot.getAttribute('href') === id);
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(sec => { if (sec) navObserver.observe(sec); });


  /* =======================================================
     13) Close modals with the Escape key
     ======================================================= */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape'){
      closeLetterModal();
    }
  });

});
