/* ============================================
   GRAND BIRTHDAY — ANA PAULA
   script.js — Full Interactive Experience
   ============================================ */

'use strict';

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  initHeartRain();
  initGlobalParticles();
  initStars();
  initNavbar();
  initTyped();
  initFloatingHeroHearts();
  initArvore();
  initCounter();
  initPetals();
  initGalaxia();
  initMensagemCards();
  initReveal();
  initScrollSpy();
  initFireworks(); // just setup canvas
  initAgeLine();
  initTouchCards();
});

/* ============================================
   1. CHUVA DE CORAÇÕES
   ============================================ */
function initHeartRain() {
  const container = document.getElementById('heartRain');
  const symbols = ['❤', '💕', '💖', '💗', '💓', '💝'];
  const count = window.innerWidth < 600 ? 10 : 22;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.classList.add('heart-drop');
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    const size = 0.8 + Math.random() * 1.2;
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${size}rem;
      animation-duration: ${5 + Math.random() * 8}s;
      animation-delay: ${Math.random() * 8}s;
      color: ${Math.random() > 0.5 ? '#e0001a' : '#1a5cff'};
      opacity: ${0.3 + Math.random() * 0.4};
    `;
    container.appendChild(el);
  }
}

/* ============================================
   2. PARTÍCULAS GLOBAIS (Canvas)
   ============================================ */
function initGlobalParticles() {
  const canvas = document.getElementById('globalCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < (window.innerWidth < 600 ? 50 : 90); i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.5 + Math.random() * 2,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      color: Math.random() > 0.5 ? '#e0001a' : '#003fff',
      alpha: 0.2 + Math.random() * 0.5
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.shadowColor = p.color;
      ctx.shadowBlur  = 6;
      ctx.fill();
      ctx.globalAlpha = 1;
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ============================================
   3. ESTRELAS NO HERO
   ============================================ */
function initStars() {
  const layer = document.getElementById('starsLayer');
  for (let i = 0; i < (window.innerWidth < 600 ? 70 : 130); i++) {
    const s = document.createElement('div');
    s.classList.add('star');
    const sz = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      width:${sz}px; height:${sz}px;
      top:${Math.random()*100}%; left:${Math.random()*100}%;
      --dur:${2+Math.random()*4}s; --delay:${Math.random()*5}s;
    `;
    layer.appendChild(s);
  }
}

/* ============================================
   4. NAVBAR — INDICADOR + SCROLL + HAMBURGER
   ============================================ */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const links     = document.querySelectorAll('.nav-link');
  const indicator = document.getElementById('navIndicator');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  function moveIndicator(el) {
    const li      = el.closest('li');
    const navRect = navLinks.getBoundingClientRect();
    const rect    = li.getBoundingClientRect();
    indicator.style.left   = (rect.left  - navRect.left)  + 'px';
    indicator.style.width  = rect.width  + 'px';
    indicator.style.top    = (rect.top   - navRect.top)   + 'px';
    indicator.style.height = rect.height + 'px';
  }

  links.forEach(link => {
    link.addEventListener('click', () => {
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      moveIndicator(link);
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
    link.addEventListener('mouseenter', () => moveIndicator(link));
  });

  // Move to active on load
  const active = document.querySelector('.nav-link.active');
  if (active) setTimeout(() => moveIndicator(active), 100);

  // Navbar scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Hamburger
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
}

/* ============================================
   5. EFEITO DE DIGITAÇÃO NO HERO
   ============================================ */
function initTyped() {
  const el = document.getElementById('heroTyped');
  const text = `Mamãe, hoje não comemoramos apenas mais um ano da sua vida.

Celebramos cada sorriso que você nos deu.

Cada abraço.

Cada conselho.

Cada sacrifício.

Cada demonstração de amor.

Hoje celebramos você.`;

  let i = 0;
  let skip = false;

  function type() {
    if (i < text.length) {
      if (text[i] === '\n') {
        el.innerHTML += '<br>';
        skip = true;
      } else {
        el.innerHTML += text[i];
      }
      i++;
      setTimeout(type, skip ? 280 : 24);
      skip = false;
    }
  }
  setTimeout(type, 900);
}

/* ============================================
   6. CORAÇÕES FLUTUANTES NO HERO
   ============================================ */
function initFloatingHeroHearts() {
  const container = document.getElementById('floatingHeartsHero');
  const symbols   = ['❤', '💕', '💗', '💖'];

  for (let i = 0; i < 14; i++) {
    const el = document.createElement('div');
    el.classList.add('fheart');
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.cssText = `
      left: ${10 + Math.random() * 80}%;
      bottom: ${Math.random() * 40}%;
      --sz: ${0.8 + Math.random() * 1.4}rem;
      --dur: ${4 + Math.random() * 5}s;
      --del: ${Math.random() * 6}s;
      color: ${Math.random() > 0.5 ? '#e0001a' : '#1a5cff'};
    `;
    container.appendChild(el);
  }
}

/* ============================================
   7. ÁRVORE DO AMOR (Canvas 2D)
   ============================================ */
function initArvore() {
  const canvas = document.getElementById('arvoreCanvas');
  if (!canvas) return;
  const ctx    = canvas.getContext('2d');
  let W, H;
  let time = 0;
  const flowers = [];
  const petals  = [];

  function resize() {
    const wrap = canvas.parentElement;
    W = canvas.width  = wrap.clientWidth  || 480;
    H = canvas.height = wrap.clientHeight || 480;
    generateFlowers();
  }

  // Heart path helper
  function heartPath(cx, cy, size) {
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 2; a += 0.02) {
      const x = size * 16 * Math.pow(Math.sin(a), 3);
      const y = -size * (13 * Math.cos(a) - 5 * Math.cos(2*a) - 2 * Math.cos(3*a) - Math.cos(4*a));
      if (a === 0) ctx.moveTo(cx + x, cy + y);
      else ctx.lineTo(cx + x, cy + y);
    }
    ctx.closePath();
  }

  // Check if a point is inside the heart
  function insideHeart(x, y, cx, cy, size) {
    const dx = (x - cx) / (size * 16);
    const dy = -(y - cy) / (size * 13);
    return (dx*dx + dy*dy - 1) < 0.1 || (Math.pow(dx*dx + dy*dy, 3) - dx*dx * dy*dy*dy) < 0;
  }

  function generateFlowers() {
    flowers.length = 0;
    const cx   = W / 2;
    const cy   = H * 0.38;
    const size = Math.min(W, H) * 0.016;

    let attempts = 0;
    while (flowers.length < 160 && attempts < 3000) {
      attempts++;
      const angle  = Math.random() * Math.PI * 2;
      const radius = Math.random() * size * 13;
      const fx = cx + radius * Math.cos(angle);
      const fy = cy + radius * Math.sin(angle) * 0.85;

      // heart parametric check
      const ndx = (fx - cx) / (size * 14.5);
      const ndy = -(fy - cy) / (size * 11.5);
      const val = Math.pow(ndx*ndx + ndy*ndy - 1, 3) - ndx*ndx * ndy*ndy*ndy;
      if (val <= 0.08) {
        const palette = ['#e0001a','#ff1a35','#ff4d6d','#003fff','#1a5cff','#66b3ff','#ffb3c1','#ff6b6b'];
        flowers.push({
          x: fx, y: fy,
          r: 3 + Math.random() * 5,
          color: palette[Math.floor(Math.random() * palette.length)],
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 1.5,
          petals: 5 + Math.floor(Math.random() * 3)
        });
      }
    }
  }

  function drawTrunk(cx, baseY, topY) {
    const grad = ctx.createLinearGradient(cx - 18, baseY, cx + 18, topY);
    grad.addColorStop(0, '#3d2007');
    grad.addColorStop(0.5, '#6b3a10');
    grad.addColorStop(1, '#4a2a0a');

    ctx.beginPath();
    ctx.moveTo(cx - 18, baseY);
    ctx.quadraticCurveTo(cx - 22, (baseY+topY)/2, cx - 8, topY);
    ctx.lineTo(cx + 8, topY);
    ctx.quadraticCurveTo(cx + 22, (baseY+topY)/2, cx + 18, baseY);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // bark lines
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const y = baseY - (baseY - topY) * (0.15 + i * 0.15);
      ctx.beginPath();
      ctx.moveTo(cx - 15 + i, y);
      ctx.quadraticCurveTo(cx, y - 8, cx + 15 - i, y);
      ctx.stroke();
    }
  }

  function drawFlower(f, t) {
    const bob   = Math.sin(t * f.speed + f.phase) * 1.5;
    const glow  = 0.7 + 0.3 * Math.sin(t * f.speed * 1.3 + f.phase);
    const x = f.x;
    const y = f.y + bob;

    ctx.save();
    ctx.shadowColor = f.color;
    ctx.shadowBlur  = 6 * glow;

    // petals
    for (let p = 0; p < f.petals; p++) {
      const angle = (p / f.petals) * Math.PI * 2 + t * 0.3;
      const px = x + Math.cos(angle) * f.r * 0.8;
      const py = y + Math.sin(angle) * f.r * 0.8;
      ctx.beginPath();
      ctx.ellipse(px, py, f.r * 0.7, f.r * 0.45, angle, 0, Math.PI * 2);
      ctx.fillStyle = f.color;
      ctx.globalAlpha = 0.8 * glow;
      ctx.fill();
    }

    // center
    ctx.beginPath();
    ctx.arc(x, y, f.r * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd700';
    ctx.globalAlpha = 1;
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    time += 0.018;

    const cx   = W / 2;
    const baseY = H * 0.95;
    const topY  = H * 0.42;

    // Ground subtle shadow
    const groundGrad = ctx.createRadialGradient(cx, baseY, 0, cx, baseY, 80);
    groundGrad.addColorStop(0, 'rgba(224,0,26,0.15)');
    groundGrad.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.ellipse(cx, baseY, 80, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = groundGrad;
    ctx.fill();

    // Trunk
    drawTrunk(cx, baseY, topY);

    // Flowers
    flowers.forEach(f => drawFlower(f, time));

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

/* ============================================
   8. CONTADOR REGRESSIVO/PROGRESSIVO
   ============================================ */
function initCounter() {
  const start = new Date('2007-03-08T00:00:00');

  function update() {
    const now   = new Date();
    const diff  = now - start;
    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000)  / 60000);
    const secs  = Math.floor((diff % 60000)    / 1000);

    document.getElementById('cDias').textContent = days.toLocaleString('pt-BR');
    document.getElementById('cHoras').textContent = String(hours).padStart(2,'0');
    document.getElementById('cMin').textContent   = String(mins).padStart(2,'0');
    document.getElementById('cSeg').textContent   = String(secs).padStart(2,'0');
  }
  update();
  setInterval(update, 1000);
}

/* ============================================
   9. PÉTALAS CAINDO
   ============================================ */
function initPetals() {
  const container = document.getElementById('petalsContainer');
  const symbols   = ['🌸','🌹','🌺','🌷','💮'];

  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.classList.add('petal');
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      --sz: ${0.8 + Math.random() * 0.8}rem;
      --dur: ${7 + Math.random() * 10}s;
      --del: ${Math.random() * 12}s;
    `;
    container.appendChild(el);
  }
}

/* ============================================
   10. GALÁXIA THREE.JS
   ============================================ */
function initGalaxia() {
  const canvas = document.getElementById('galaxiaCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  function getSize() {
    const wrap = canvas.parentElement;
    return { w: wrap.clientWidth, h: wrap.clientHeight || 600 };
  }
  let { w, h } = getSize();
  renderer.setSize(w, h);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
  camera.position.set(0, 0, 4);

  // Stars background
  const starsGeo = new THREE.BufferGeometry();
  const starsPos = new Float32Array(3000 * 3);
  for (let i = 0; i < starsPos.length; i++) starsPos[i] = (Math.random() - 0.5) * 40;
  starsGeo.setAttribute('position', new THREE.BufferAttribute(starsPos, 3));
  const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.04, transparent: true, opacity: 0.7 });
  scene.add(new THREE.Points(starsGeo, starsMat));

  // Galaxy particles
  const count  = 2500;
  const galGeo = new THREE.BufferGeometry();
  const galPos = new Float32Array(count * 3);
  const galCol = new Float32Array(count * 3);
  const palette = [
    new THREE.Color('#e0001a'),
    new THREE.Color('#ff4466'),
    new THREE.Color('#003fff'),
    new THREE.Color('#1a5cff'),
    new THREE.Color('#ffb3c1'),
    new THREE.Color('#ffffff'),
  ];

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const angle  = Math.random() * Math.PI * 2;
    const radius = 1 + Math.random() * 3.5;
    const spread = (Math.random() - 0.5) * 0.6;
    galPos[i3]   = Math.cos(angle + radius * 1.5) * radius;
    galPos[i3+1] = spread;
    galPos[i3+2] = Math.sin(angle + radius * 1.5) * radius;

    const c = palette[Math.floor(Math.random() * palette.length)];
    galCol[i3]   = c.r;
    galCol[i3+1] = c.g;
    galCol[i3+2] = c.b;
  }
  galGeo.setAttribute('position', new THREE.BufferAttribute(galPos, 3));
  galGeo.setAttribute('color',    new THREE.BufferAttribute(galCol, 3));
  const galMat = new THREE.PointsMaterial({
    size: 0.06, vertexColors: true,
    transparent: true, opacity: 0.85,
    sizeAttenuation: true
  });
  const galaxy = new THREE.Points(galGeo, galMat);
  scene.add(galaxy);

  // Central heart (custom heart shape)
  const heartShape = new THREE.Shape();
  const s = 0.5;
  heartShape.moveTo(0, s * 0.25);
  heartShape.bezierCurveTo(0, s * 0.5, -s * 0.5, s * 0.5, -s * 0.5, s * 0.25);
  heartShape.bezierCurveTo(-s * 0.5, 0, -s * 0.25, -s * 0.25, 0, -s * 0.5);
  heartShape.bezierCurveTo(s * 0.25, -s * 0.25, s * 0.5, 0, s * 0.5, s * 0.25);
  heartShape.bezierCurveTo(s * 0.5, s * 0.5, 0, s * 0.5, 0, s * 0.25);

  const heartGeo  = new THREE.ShapeGeometry(heartShape, 64);
  const heartMat  = new THREE.MeshBasicMaterial({
    color: 0xe0001a, side: THREE.DoubleSide,
    transparent: true, opacity: 0.9
  });
  const heartMesh = new THREE.Mesh(heartGeo, heartMat);
  heartMesh.rotation.x = Math.PI;
  scene.add(heartMesh);

  // Glow ring around heart
  const ringGeo = new THREE.RingGeometry(0.55, 0.58, 128);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xff1a35, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
  const ring    = new THREE.Mesh(ringGeo, ringMat);
  scene.add(ring);

  // Orbiting text labels (as small sprites / particles)
  const phrases = [
    'Eu te amo ❤️',
    'Amor infinito',
    'Melhor mãe do mundo',
    'Minha rainha',
    'Minha inspiração',
    'Meu orgulho',
    'Gratidão eterna',
    'Feliz aniversário mamãe 🎂'
  ];

  const orbitGroup = new THREE.Group();
  scene.add(orbitGroup);

  const orbitParticles = [];
  phrases.forEach((phrase, i) => {
    const angle  = (i / phrases.length) * Math.PI * 2;
    const radius = 2.2 + (i % 2) * 0.5;
    const geo    = new THREE.BufferGeometry();
    const pos    = new Float32Array([
      Math.cos(angle) * radius,
      (Math.random() - 0.5) * 1.2,
      Math.sin(angle) * radius
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: i % 2 === 0 ? 0xe0001a : 0x1a5cff,
      size: 0.18,
      transparent: true,
      opacity: 0.9
    });
    const point = new THREE.Points(geo, mat);
    orbitGroup.add(point);
    orbitParticles.push({ point, angle, radius, speed: 0.003 + i * 0.0002 });
  });

  let animFrame;
  const clock = new THREE.Clock();

  function animate() {
    animFrame = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    galaxy.rotation.y = t * 0.06;
    orbitGroup.rotation.y = t * 0.15;
    heartMesh.scale.setScalar(1 + 0.05 * Math.sin(t * 2));
    ring.scale.setScalar(1 + 0.08 * Math.sin(t * 2.5));
    ring.rotation.z = t * 0.5;

    renderer.render(scene, camera);
  }

  // Intersection observer to only animate when visible
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) animate();
      else cancelAnimationFrame(animFrame);
    });
  }, { threshold: 0.1 });
  obs.observe(canvas);

  window.addEventListener('resize', () => {
    const { w: nw, h: nh } = getSize();
    renderer.setSize(nw, nh);
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
  });
}

/* ============================================
   11. CARTA — ABRIR / FECHAR
   ============================================ */
function abrirCarta() {
  const envelope  = document.getElementById('envelope');
  const cartaOpen = document.getElementById('cartaAberta');
  const flap      = document.getElementById('envFlap');

  flap.style.transform   = 'rotateX(180deg)';
  envelope.style.opacity = '0';
  envelope.style.transform = 'scale(0.8) translateY(-20px)';

  setTimeout(() => {
    envelope.style.display = 'none';
    cartaOpen.classList.add('visible');
  }, 400);
}

function fecharCarta() {
  const envelope  = document.getElementById('envelope');
  const cartaOpen = document.getElementById('cartaAberta');

  cartaOpen.classList.remove('visible');
  envelope.style.display  = '';
  setTimeout(() => {
    envelope.style.opacity   = '1';
    envelope.style.transform = 'scale(1) translateY(0)';
    document.getElementById('envFlap').style.transform = '';
  }, 100);
}

/* ============================================
   12. CARDS DE MENSAGEM
   ============================================ */
function initMensagemCards() {
  const grid = document.getElementById('cardsGrid');
  if (!grid) return;

  const mensagens = [
    { icon: '❤️', front: 'Eu te amo.',              back: 'Eu te amo de um jeito que nenhuma palavra consegue descrever.' },
    { icon: '🏠', front: 'Você é meu porto seguro.', back: 'Em cada tempestade da vida, você é onde eu corro para me refugiar.' },
    { icon: '💫', front: 'Você é minha inspiração.', back: 'Tudo o que eu quero ser, eu aprendi observando você.' },
    { icon: '🙏', front: 'Obrigada por tudo.',       back: 'Por cada sacrifício silencioso, por cada noite em claro, por cada oração.' },
    { icon: '👑', front: 'Você é a melhor mãe do mundo.', back: 'Não existe ranking, não existe prêmio grande o suficiente para o que você merece.' },
    { icon: '🌍', front: 'Você merece o mundo.',     back: 'E se eu pudesse te dar, te daria. Mas por enquanto, te dou o meu amor inteiro.' },
    { icon: '✨', front: 'Seu amor mudou minha vida.', back: 'Antes de qualquer coisa, foi seu amor que me ensinou o que é amor de verdade.' },
    { icon: '🤗', front: 'Seu abraço é meu lar.',    back: 'Quando tudo no mundo parece incerto, o seu abraço é a única certeza que preciso.' },
    { icon: '⭐', front: 'Você é meu maior exemplo.', back: 'De força, de bondade, de fé. Você é tudo que eu aspiro ser.' },
    { icon: '🎂', front: 'Feliz aniversário mamãe!', back: '42 anos de um ser humano extraordinário. Que Deus te abençoe sempre.' },
    { icon: '💪', front: 'Você é a mais forte.',     back: 'Já vi você superar coisas que derrubariam qualquer pessoa. Você é incrível.' },
    { icon: '🌸', front: 'Você é linda por dentro e por fora.', back: 'Sua beleza é reflexo da bondade do seu coração.' },
    { icon: '🌟', front: 'Você brilha.',             back: 'Onde você vai, leva luz. As pessoas ao seu redor são mais felizes por isso.' },
    { icon: '💝', front: 'Minha heroína.',            back: 'Não preciso de super-heróis nos filmes. Já tenho um em casa.' },
    { icon: '🕊️', front: 'Paz e amor.',              back: 'Você me ensinou que com amor tudo se resolve. E eu acredito nisso por causa de você.' },
    { icon: '🌹', front: 'Para sempre com você.',    back: 'Em cada fase da minha vida, quero que você esteja ao meu lado.' },
  ];

  mensagens.forEach(m => {
    const card = document.createElement('div');
    card.classList.add('msg-card');
    card.innerHTML = `
      <div class="msg-card-inner">
        <div class="msg-front">
          <div>
            <span class="msg-front-emoji">${m.icon}</span>
            <p>${m.front}</p>
          </div>
        </div>
        <div class="msg-back">
          <p>${m.back}</p>
        </div>
      </div>
    `;
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
      if (card.classList.contains('flipped')) {
        card.querySelector('.msg-front').style.boxShadow = '0 0 30px rgba(224,0,26,0.4)';
      }
    });
    grid.appendChild(card);
  });
}

/* ============================================
   13. FOGOS DE ARTIFÍCIO
   ============================================ */
let fireworksActive = false;
let fwCtx, fwW, fwH;
let fwParticles = [];
let fwInterval;

function initFireworks() {
  const canvas = document.getElementById('fireworksCanvas');
  if (!canvas) return;
  fwCtx = canvas.getContext('2d');

  function resize() {
    fwW = canvas.width  = canvas.parentElement.offsetWidth;
    fwH = canvas.height = canvas.parentElement.offsetHeight || 500;
  }
  resize();
  window.addEventListener('resize', resize);
}

function lancarSurpresa() {
  if (fireworksActive) return;
  fireworksActive = true;

  const btn = document.getElementById('btnSurpresaFinal');
  btn.style.display = 'none';

  fwParticles = [];
  startFireworks();

  setTimeout(() => {
    const bhc = document.getElementById('bigHeartContainer');
    bhc.classList.add('show');
  }, 1200);

  setTimeout(() => {
    stopFireworks();
    // show btn again after experience
    setTimeout(() => {
      btn.style.display = '';
      fireworksActive = false;
    }, 3000);
  }, 6000);
}

function createFirework(x, y) {
  const colors = ['#e0001a','#ff1a35','#003fff','#1a5cff','#ffd700','#ff6b6b','#ffb3c1','#ffffff'];
  const count  = 50 + Math.floor(Math.random() * 30);
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const speed = 1.5 + Math.random() * 3;
    fwParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      r: 2 + Math.random() * 3,
      decay: 0.012 + Math.random() * 0.018,
      gravity: 0.06
    });
  }

  // Confeti rect particles
  for (let i = 0; i < 20; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 4;
    fwParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      r: 0,
      w: 6, h: 3,
      decay: 0.01,
      gravity: 0.05,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2
    });
  }
}

function startFireworks() {
  fwInterval = setInterval(() => {
    createFirework(
      fwW * (0.2 + Math.random() * 0.6),
      fwH * (0.1 + Math.random() * 0.5)
    );
  }, 280);
  drawFireworks();
}

function stopFireworks() {
  clearInterval(fwInterval);
}

function drawFireworks() {
  if (!fwCtx) return;
  requestAnimationFrame(() => {
    if (!fireworksActive && fwParticles.length === 0) return;
    fwCtx.fillStyle = 'rgba(0,0,0,0.18)';
    fwCtx.fillRect(0, 0, fwW, fwH);

    fwParticles = fwParticles.filter(p => p.alpha > 0.01);
    fwParticles.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.98;
      p.alpha -= p.decay;

      fwCtx.save();
      fwCtx.globalAlpha = Math.max(0, p.alpha);
      fwCtx.fillStyle   = p.color;
      fwCtx.shadowColor = p.color;
      fwCtx.shadowBlur  = 6;

      if (p.r > 0) {
        fwCtx.beginPath();
        fwCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        fwCtx.fill();
      } else {
        fwCtx.translate(p.x, p.y);
        fwCtx.rotate(p.rotation);
        p.rotation += p.rotSpeed;
        fwCtx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      }
      fwCtx.restore();
    });
    drawFireworks();
  });
}

/* ============================================
   BONUS: AGE LINE ANIMATION
   ============================================ */
function initAgeLine() {
  const age = document.querySelector('.hero-age-line');
  if (!age) return;
  const words = age.textContent;
  age.textContent = '';
  age.style.opacity = '1';
  let i = 0;
  function typeAge() {
    if (i < words.length) {
      age.textContent += words[i++];
      setTimeout(typeAge, 38);
    }
  }
  setTimeout(typeAge, 3200);
}

/* ============================================
   BONUS: TOUCH SWIPE ON CARDS
   ============================================ */
function initTouchCards() {
  document.addEventListener('touchstart', () => {}, { passive: true });
  // Cards already handle click; this adds visual touch feedback
  document.addEventListener('touchstart', (e) => {
    const card = e.target.closest('.msg-card');
    if (card) {
      card.style.transform = 'scale(0.97)';
      card.style.transition = 'transform 0.15s';
    }
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const card = e.target.closest('.msg-card');
    if (card) {
      card.style.transform = '';
    }
  }, { passive: true });
}

/* ============================================
   14. SCROLL REVEAL
   ============================================ */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ============================================
   15. SCROLL SPY
   ============================================ */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  const indicator = document.getElementById('navIndicator');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => {
          l.classList.remove('active');
          if (l.dataset.section === id || l.getAttribute('href') === '#' + id) {
            l.classList.add('active');
            // move indicator
            const li = l.closest('li');
            if (li) {
              const navLinks = document.getElementById('navLinks');
              const navRect  = navLinks.getBoundingClientRect();
              const rect     = li.getBoundingClientRect();
              indicator.style.left   = (rect.left  - navRect.left)  + 'px';
              indicator.style.width  = rect.width  + 'px';
              indicator.style.top    = (rect.top   - navRect.top)   + 'px';
              indicator.style.height = rect.height + 'px';
            }
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}
