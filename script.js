/* -------------------------------------------------------------
   ROMANTIC INDEPENDENCE DAY WEBSITE - JAVASCRIPT LOGIC
   Personalized for Mistu 💖
   Event Date: 15/08/2026
   Featuring Song: "Special Tune" ✨💖
   ------------------------------------------------------------- */

// --- FIREBASE CONFIGURATION ---
const firebaseConfig = {
  apiKey: "AIzaSyBdaDnEceHaIWtwHbI711Euby6ew1mgSrU",
  authDomain: "mistu-special-wish.firebaseapp.com",
  projectId: "mistu-special-wish",
  storageBucket: "mistu-special-wish.firebasestorage.app",
  messagingSenderId: "398921833263",
  appId: "1:398921833263:web:c0f47bbaa6f090a9cddfda"
};

// Initialize Firebase
if (typeof firebase !== 'undefined' && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = (typeof firebase !== 'undefined') ? firebase.firestore() : undefined;
// ------------------------------

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initCursorTrail();
  initCountdown();
  initFlagHoisting();
  initWishlistForm();
  initQuiz();
  initScrollReveals();
  initWishGenerator();
  initLightbox();
  initLoveLetterModal();
});

/* -------------------------------------------------------------
   1. FLOATING PARTICLES CANVAS (Tricolor)
   ------------------------------------------------------------- */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = 45;
  const colors = ['#FF9933', '#FFFFFF', '#138808', '#ff7eb3'];

  class FloatingParticle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 50;
      this.size = Math.random() * 12 + 8;
      this.speedY = Math.random() * 1.5 + 0.5;
      this.speedX = Math.sin(Math.random() * Math.PI) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.3;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.02;
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.y -= this.speedY;
      this.x += Math.sin(this.y * 0.01) * 0.4;
      this.rotation += this.rotSpeed;

      if (this.y < -30) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.opacity;
      
      // Draw Heart
      ctx.fillStyle = this.color;
      ctx.beginPath();
      const topCurveHeight = this.size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
      ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
      ctx.bezierCurveTo(0, this.size, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
      ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new FloatingParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* -------------------------------------------------------------
   2. CURSOR TRAIL SPARKLES EFFECT
   ------------------------------------------------------------- */
function initCursorTrail() {
  const canvas = document.getElementById('cursor-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const sparkles = [];
  const trailColors = ['#FF9933', '#FFFFFF', '#138808', '#000080'];

  window.addEventListener('mousemove', (e) => {
    for (let i = 0; i < 2; i++) {
      sparkles.push({
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 4 + 2,
        color: trailColors[Math.floor(Math.random() * trailColors.length)],
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2 - 0.5,
        alpha: 1
      });
    }
  });

  function drawSparkles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= 0.03;

      if (s.alpha <= 0) {
        sparkles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(drawSparkles);
  }

  drawSparkles();
}

/* -------------------------------------------------------------
   3. COUNTDOWN TIMER ENGINE (Target: August 15, 2026)
   ------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const heroTitle = document.getElementById('hero-title');

  let targetDate = new Date(`August 15, 2026 00:00:00`).getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      if (heroTitle) {
        heroTitle.innerHTML = "🎉 Happy Independence Day,<br>Mistu! ✨💖";
      }
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* -------------------------------------------------------------
   4. FLAG HOISTING LOGIC
   ------------------------------------------------------------- */
function initFlagHoisting() {
  const hoistBtn = document.getElementById('hoist-flag-btn');
  const flagStatus = document.getElementById('flag-status');
  const flag = document.getElementById('national-flag');

  let isHoisted = false;

  if (hoistBtn && flag) {
    hoistBtn.addEventListener('click', () => {
      if (isHoisted) return;
      isHoisted = true;

      playHarpArpeggioSound();
      
      // Add the hoisted class to animate the flag going up and unfurling
      flag.classList.add('hoisted');

      setTimeout(() => {
        flagStatus.textContent = "✨ The Tricolor flies high! Make a secret wish, Mistu! 💖✨";
        hoistBtn.textContent = "✨ Happy Independence Day! ✨";
        hoistBtn.style.background = "linear-gradient(135deg, #138808, #2e7d32)";
        triggerFireworks(['#FF9933', '#FFFFFF', '#138808', '#000080']);
      }, 2500); // 2.5s is the transition duration
    });
  }
}

/* -------------------------------------------------------------
   5. MISTU'S FREEDOM WISHLIST FORM LOGIC (FIREBASE)
   ------------------------------------------------------------- */
function initWishlistForm() {
  const giftInput = document.getElementById('wishlist-gift');
  const locationInput = document.getElementById('wishlist-location');
  const foodInput = document.getElementById('wishlist-food');
  const saveBtn = document.getElementById('save-wishlist-btn');
  const successMsg = document.getElementById('wishlist-success-msg');

  // Load existing wishes from Firebase
  if (typeof db !== 'undefined') {
    db.collection('wishes').doc('mistu_wish').get().then((doc) => {
      if (doc.exists) {
        const data = doc.data();
        if (giftInput) giftInput.value = data.gift || '';
        if (locationInput) locationInput.value = data.location || '';
        if (foodInput) foodInput.value = data.food || '';
      }
    }).catch(err => console.log("Error loading wishes: ", err));
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const gift = giftInput ? giftInput.value.trim() : '';
      const location = locationInput ? locationInput.value.trim() : '';
      const food = foodInput ? foodInput.value.trim() : '';
      
      const originalBtnText = saveBtn.innerHTML;
      saveBtn.innerHTML = "⏳ Sending Magic... ✨";
      saveBtn.disabled = true;

      if (!gift && !location && !food) {
        if (typeof db !== 'undefined') {
          db.collection('wishes').doc('mistu_wish').delete().then(() => {
            if (successMsg) {
              successMsg.innerHTML = "✨ Your wishes have been cleared! But don't hesitate, I'll always be ready whenever you decide! 💖";
              successMsg.style.display = 'block';
              successMsg.scrollIntoView({ behavior: 'smooth' });
            }
            playChimeSound();
            saveBtn.innerHTML = originalBtnText;
            saveBtn.disabled = false;
          });
        }
        return;
      }

      const wishData = {
        gift,
        location,
        food,
        timestamp: new Date().toLocaleString()
      };

      if (typeof db !== 'undefined') {
        db.collection('wishes').doc('mistu_wish').set(wishData, { merge: true }).then(() => {
          playHarpArpeggioSound();
          triggerFireworks(['#FF9933', '#FFFFFF', '#138808']);

          if (successMsg) {
            successMsg.innerHTML = "💌 Your wishes have been securely sent! I'll do my best to make them come true! 👑✨";
            successMsg.style.display = 'block';
            successMsg.scrollIntoView({ behavior: 'smooth' });
          }
          saveBtn.innerHTML = "💖 Sent Successfully! ✨";
          setTimeout(() => {
            saveBtn.innerHTML = originalBtnText;
            saveBtn.disabled = false;
          }, 3000);
        }).catch((error) => {
          console.error("Firebase Error: ", error);
          alert("Oops! Database connection blocked. Please check your Firebase Security Rules (Test Mode). Error: " + error.message);
          saveBtn.innerHTML = originalBtnText;
          saveBtn.disabled = false;
        });
      } else {
         alert("Firebase is not connected properly! Please check your internet connection and refresh.");
         saveBtn.innerHTML = originalBtnText;
         saveBtn.disabled = false;
      }
    });
  }
}

/* -------------------------------------------------------------
   6. ROMANTIC QUIZ TRIVIA LOGIC
   ------------------------------------------------------------- */
function initQuiz() {
  const quizBtns = document.querySelectorAll('.quiz-opt-btn');
  const scoreBadge = document.getElementById('quiz-score-badge');

  quizBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isCorrect = btn.dataset.correct === "true";
      const siblings = btn.parentElement.querySelectorAll('.quiz-opt-btn');
      
      siblings.forEach(s => s.disabled = true);

      if (isCorrect) {
        btn.classList.add('correct');
        playHarpArpeggioSound();
        triggerFireworks(['#FF9933', '#FFFFFF', '#138808']);
        if (scoreBadge) {
          scoreBadge.style.display = 'block';
          scoreBadge.textContent = "🎉 Correct! You are truly the most special person! 💖👑";
        }
      } else {
        btn.classList.add('wrong');
        playChimeSound();
      }
    });
  });
}

/* -------------------------------------------------------------
   7. SMOOTH SCROLL REVEAL ANIMATIONS
   ------------------------------------------------------------- */
function initScrollReveals() {
  const reveals = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    reveals.forEach(r => observer.observe(r));
  } else {
    reveals.forEach(r => r.classList.add('visible'));
  }
}

/* -------------------------------------------------------------
   8. RANDOM WISH GENERATOR FOR MISTU
   ------------------------------------------------------------- */
function initWishGenerator() {
  const display = document.getElementById('wish-display');
  const btn = document.getElementById('generate-wish-btn');

  const wishes = [
    "💖 Mistu, seeing you smile gives my heart the ultimate joy!",
    "✨ Happy Independence Day to the girl who rules the free nation of my heart!",
    "👑 Subhadeep promises to protect your smile just as a soldier protects the nation! ✨",
    "🌹 With every flutter of the Tricolor, my heart flutters for you, Mistu.",
    "🥂 Here’s to a beautiful future and endless happiness together!",
    "⭐ Mistu, you are the saffron of my courage, the white of my peace, and the green of my prosperity!"
  ];

  if (btn && display) {
    btn.addEventListener('click', () => {
      playChimeSound();
      const randomIndex = Math.floor(Math.random() * wishes.length);
      display.style.opacity = 0;
      setTimeout(() => {
        display.textContent = wishes[randomIndex];
        display.style.opacity = 1;
      }, 200);
      triggerFireworks(['#FF9933', '#FFFFFF', '#138808']);
    });
  }
}

/* -------------------------------------------------------------
   9. PHOTO LIGHTBOX MODAL
   ------------------------------------------------------------- */
function initLightbox() {
  const polaroids = document.querySelectorAll('.polaroid-card');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('close-lightbox-btn');

  polaroids.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const caption = card.querySelector('.polaroid-caption');
      if (img && caption && lightbox) {
        lightboxImg.src = img.src;
        lightboxCap.textContent = caption.textContent;
        lightbox.classList.add('active');
        playChimeSound();
      }
    });
  });

  if (closeBtn && lightbox) {
    closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('active');
    });
  }
}

/* -------------------------------------------------------------
   10. CELEBRATION FIREWORKS & CONFETTI
   ------------------------------------------------------------- */
function triggerFireworks(customColors) {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confetti = [];
  const colors = customColors || ['#FF9933', '#FFFFFF', '#138808', '#000080'];

  for (let i = 0; i < 140; i++) {
    confetti.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.5) * 16 - 4,
      size: Math.random() * 9 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * 360
    });
  }

  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;

    confetti.forEach(p => {
      if (p.alpha > 0) {
        active = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18;
        p.alpha -= 0.012;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(p.alpha, 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    });

    if (active) {
      requestAnimationFrame(drawConfetti);
    } else {
      canvas.remove();
    }
  }

  drawConfetti();
}

/* -------------------------------------------------------------
   11. SECRET LOVE LETTER MODAL LOGIC
   ------------------------------------------------------------- */
function initLoveLetterModal() {
  const openBtn = document.getElementById('open-letter-btn');
  const closeBtn = document.getElementById('close-letter-btn');
  const modal = document.getElementById('letter-modal');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('active');
      playHarpArpeggioSound();
      triggerFireworks(['#FF9933', '#FFFFFF', '#138808']);
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }
}

/* -------------------------------------------------------------
   12. AUDIO PLAYER & EQUALIZER VISUALIZER
   ------------------------------------------------------------- */
let audioCtx = null;
let isSynthPlaying = false;
let synthTimerId = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playChimeSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const freqs = [523.25, 659.25, 783.99, 1046.50];
  freqs.forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = f;
    gain.gain.setValueAtTime(0.05, ctx.currentTime + i * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + i * 0.08);
    osc.stop(ctx.currentTime + i * 0.08 + 0.6);
  });
}

function playHarpArpeggioSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51];
  notes.forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = f;
    gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.06 + 0.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + i * 0.06);
    osc.stop(ctx.currentTime + i * 0.06 + 0.8);
  });
}

function initAudioPlayer() {
  const musicBtn = document.getElementById('music-toggle-btn');
  const audioEl = document.getElementById('birthday-song');
  const eqBars = document.getElementById('eq-bars');

  let isPlaying = false;

  const synthNotes = [
    261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
    261.63, 261.63, 293.66, 261.63, 392.00, 349.23,
    261.63, 261.63, 523.25, 440.00, 349.23, 329.63, 293.66,
    466.16, 466.16, 440.00, 349.23, 392.00, 349.23
  ];

  function startSynthMelody() {
    getAudioContext();
    isSynthPlaying = true;
    let step = 0;
    synthTimerId = setInterval(() => {
      if (!isSynthPlaying) return;
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = synthNotes[step % synthNotes.length];
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
      step++;
    }, 450);
  }

  function stopSynthMelody() {
    isSynthPlaying = false;
    if (synthTimerId) clearInterval(synthTimerId);
  }

  function toggleMusic() {
    if (!isPlaying) {
      isPlaying = true;
      musicBtn.innerHTML = `<span class="music-icon">🎵</span> Playing: Our Song ✨💖`;
      if (eqBars) eqBars.classList.add('active');

      if (audioEl) {
        audioEl.play().then(() => {}).catch(() => {
          startSynthMelody();
        });
      } else {
        startSynthMelody();
      }
    } else {
      isPlaying = false;
      musicBtn.innerHTML = `<span class="music-icon">🎵</span> Play: Our Song ✨💖`;
      if (eqBars) eqBars.classList.remove('active');
      if (audioEl) {
        audioEl.pause();
      }
      stopSynthMelody();
    }
  }

  if (musicBtn) {
    musicBtn.addEventListener('click', toggleMusic);
  }
}
