/* Sahil Sharma — progressive enhancement, no dependencies.
   Project details remain readable when JavaScript is unavailable. */
(() => {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pageIntro = document.getElementById('page-pixel-intro');
  function runPagePixelIntro() {
    if (!pageIntro || reducedMotion.matches) {
      pageIntro?.remove();
      document.body.classList.remove('page-intro-active');
      return;
    }
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const cellSize = Math.max(48, Math.ceil(Math.sqrt((viewportWidth * viewportHeight) / 260)));
    const columns = Math.ceil(viewportWidth / cellSize);
    const rows = Math.ceil(viewportHeight / cellSize);
    const pixels = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const pixel = document.createElement('span');
        pixel.className = 'page-pixel-intro__pixel';
        pixel.style.left = `${column * cellSize}px`;
        pixel.style.top = `${row * cellSize}px`;
        pixel.style.width = `${cellSize + 1}px`;
        pixel.style.height = `${cellSize + 1}px`;
        pixels.push({ pixel, distance: Math.hypot(column - (columns - 1) / 2, row - (rows - 1) / 2) });
      }
    }
    pixels.sort((first, second) => first.distance - second.distance);
    pixels.forEach(({ pixel }, index) => {
      pixel.style.transitionDelay = `${Math.min(720, index * 8)}ms`;
      pageIntro.append(pixel);
    });
    document.body.classList.add('page-intro-active');
    requestAnimationFrame(() => pageIntro.classList.add('is-revealing'));
    window.setTimeout(() => {
      pageIntro.remove();
      document.body.classList.remove('page-intro-active');
    }, 1380);
  }
  runPagePixelIntro();
  const gallery = document.querySelector('.project-gallery');
  const cards = Array.from(document.querySelectorAll('.project-postcard'));
  const selectors = Array.from(document.querySelectorAll('[data-project]'));
  const pickerButtons = Array.from(document.querySelectorAll('.project-picker button'));
  const panels = Array.from(document.querySelectorAll('.project-info'));
  const projectStatus = document.getElementById('project-status');
  const dialog = document.getElementById('artwork-dialog');
  const enlargeButton = document.getElementById('enlarge-artwork');
  let selectedProject = 0;
  let lastDialogFocus = null;
  let suppressCardClick = false;

  const projects = cards.map((card, index) => ({
    name: card.querySelector('.postcard-caption strong').textContent,
    image: card.querySelector('img').getAttribute('src'),
    width: Number(card.querySelector('img').getAttribute('width')),
    height: Number(card.querySelector('img').getAttribute('height')),
    alt: card.querySelector('img').alt,
    href: panels[index].querySelector('.case-link').href
  }));
  const pad = (value) => String(value).padStart(2, '0');

  function updateArtwork() {
    if (!dialog || !projects.length) return;
    const project = projects[selectedProject];
    document.getElementById('artwork-title').textContent = project.name;
    const image = document.getElementById('artwork-image');
    image.src = project.image;
    image.alt = project.alt;
    image.width = project.width;
    image.height = project.height;
    const link = document.getElementById('artwork-case-link');
    link.href = project.href;
    link.setAttribute('aria-label', 'View ' + project.name + ' case study on Behance, opens in a new tab');
    dialog.querySelector('.dialog-counter').textContent = pad(selectedProject + 1) + ' / ' + pad(projects.length);
  }

  function chooseProject(index, announce = true) {
    if (!cards.length || !Number.isFinite(index)) return;
    selectedProject = ((index % cards.length) + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const offset = (i - selectedProject + cards.length) % cards.length;
      if (offset === 0) {
        card.dataset.position = 'front';
        card.querySelector('.card-cue').textContent = '✓';
      } else if (offset === 1 || offset === 2) {
        card.dataset.position = 'right';
        card.querySelector('.card-cue').textContent = '+';
      } else {
        card.dataset.position = 'left';
        card.querySelector('.card-cue').textContent = '+';
      }
    });
    selectors.forEach((button) => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.project) === selectedProject));
    });
    panels.forEach((panel, i) => { panel.hidden = i !== selectedProject; });
    const counter = document.querySelector('.deck-counter b');
    if (counter) counter.textContent = pad(selectedProject + 1);
    if (dialog && dialog.open) updateArtwork();
    if (announce && projectStatus) {
      projectStatus.textContent = projects[selectedProject].name + ' selected. Project ' +
        (selectedProject + 1) + ' of ' + projects.length + '.';
    }
  }

  selectors.forEach((button) => {
    button.addEventListener('click', (event) => {
      if (suppressCardClick && button.classList.contains('project-postcard')) {
        event.preventDefault();
        return;
      }
      chooseProject(Number(button.dataset.project));
    });
    button.addEventListener('keydown', (event) => {
      const index = Number(button.dataset.project);
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % cards.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + cards.length) % cards.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = cards.length - 1;
      else return;
      event.preventDefault();
      chooseProject(next);
      const controls = button.classList.contains('project-postcard') ? cards : pickerButtons;
      controls[next].focus({ preventScroll: true });
    });
  });
  document.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => chooseProject(selectedProject + Number(button.dataset.step)));
  });
  if (gallery && cards.length && cards.length === panels.length) {
    cards.forEach((card) => { card.disabled = false; });
    chooseProject(0, false);
    gallery.classList.add('gallery-ready');
    const deckControls = document.querySelector('.deck-controls');
    if (deckControls) deckControls.hidden = false;
  }

  /* Horizontal swipes complement visible buttons; vertical scrolling stays native. */
  const deck = document.querySelector('.card-deck');
  let pointerStart = null;
  let suppressTimer;
  if (deck) {
    deck.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' || !event.isPrimary) return;
      pointerStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
    }, { passive: true });
    deck.addEventListener('pointerup', (event) => {
      if (!pointerStart || pointerStart.id !== event.pointerId) return;
      const dx = event.clientX - pointerStart.x;
      const dy = event.clientY - pointerStart.y;
      pointerStart = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;
      chooseProject(selectedProject + (dx < 0 ? 1 : -1));
      suppressCardClick = true;
      clearTimeout(suppressTimer);
      suppressTimer = setTimeout(() => { suppressCardClick = false; }, 350);
    }, { passive: true });
    deck.addEventListener('pointercancel', () => { pointerStart = null; });
    deck.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse') pointerStart = null;
    });
  }

  /* Native dialog provides focus containment and Escape support. */
  if (dialog && typeof dialog.showModal === 'function' && enlargeButton) {
    enlargeButton.addEventListener('click', () => {
      if (dialog.open) return;
      updateArtwork();
      lastDialogFocus = document.activeElement;
      dialog.showModal();
      document.body.classList.add('modal-open');
      dialog.querySelector('.dialog-close').focus();
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      chooseProject(selectedProject + (event.key === 'ArrowRight' ? 1 : -1));
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('modal-open');
      if (lastDialogFocus && lastDialogFocus.isConnected) lastDialogFocus.focus({ preventScroll: true });
    });
  } else if (enlargeButton) {
    enlargeButton.hidden = true;
  }

  /* Local motion preference only; no analytics, accounts, or remote data. */
  let userPaused = false;
  try { userPaused = localStorage.getItem('sahil-motion') === 'paused'; } catch (_) { /* Storage can be unavailable in file previews. */ }
  let toolsPaused = false;
  const toolbox = document.querySelector('.toolbox');
  const toolsMotion = document.getElementById('tools-motion');
  const ambientMotion = document.getElementById('ambient-motion');
  const motionIsPaused = () => userPaused || reducedMotion.matches || document.hidden;

  function syncMotion() {
    const paused = motionIsPaused();
    root.dataset.motion = paused ? 'paused' : 'running';
    if (ambientMotion) {
      ambientMotion.hidden = false;
      ambientMotion.disabled = reducedMotion.matches;
      ambientMotion.setAttribute('aria-pressed', String(userPaused || reducedMotion.matches));
      ambientMotion.textContent = reducedMotion.matches ? 'Reduced motion' : userPaused ? 'Resume motion' : 'Pause motion';
    }
    if (toolbox) toolbox.classList.toggle('is-paused', paused || toolsPaused);
    if (toolsMotion) {
      toolsMotion.hidden = false;
      toolsMotion.disabled = userPaused || reducedMotion.matches;
      toolsMotion.setAttribute('aria-pressed', String(paused || toolsPaused));
      toolsMotion.querySelector('.motion-label').textContent = reducedMotion.matches
        ? 'Reduced motion is on' : userPaused ? 'Motion is paused' : toolsPaused ? 'Resume tools' : 'Pause tools';
      toolsMotion.querySelector('.motion-icon').textContent = paused || toolsPaused ? '▷' : 'Ⅱ';
    }
  }

  if (toolbox) {
    toolbox.querySelectorAll('.tool-list').forEach((list) => {
      const copy = list.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.removeAttribute('aria-label');
      copy.inert = true;
      list.parentElement.append(copy);
    });
    toolbox.classList.add('marquee-ready');
    toolsMotion.addEventListener('click', () => { toolsPaused = !toolsPaused; syncMotion(); });
    if ('IntersectionObserver' in window) {
      const toolsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => toolbox.classList.toggle('is-offscreen', !entry.isIntersecting));
      }, { rootMargin: '100px' });
      toolsObserver.observe(toolbox);
    }
  }
  if (ambientMotion) ambientMotion.addEventListener('click', () => {
    userPaused = !userPaused;
    try { localStorage.setItem('sahil-motion', userPaused ? 'paused' : 'running'); } catch (_) { /* Optional local preference. */ }
    syncMotion();
  });
  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  syncMotion();

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const hero = document.querySelector('.hero');

  /* Lightweight DotGrid background for the static HTML build. */
  const dotGrid = document.getElementById('hero-dot-grid');
  const dotCanvas = dotGrid?.querySelector('canvas');
  if (dotGrid && dotCanvas && window.matchMedia('(pointer: fine)').matches) {
    const dotContext = dotCanvas.getContext('2d');
    const dotSettings = { size: 5, gap: 25, proximity: 145, shockRadius: 230, shockStrength: 4.5, resistance: 0.88 };
    const dotPointer = { x: -999, y: -999, vx: 0, vy: 0, lastX: 0, lastY: 0, lastTime: 0 };
    let dots = [];
    let dotFrame = 0;
    let dotWidth = 0;
    let dotHeight = 0;

    function buildDotGrid() {
      const bounds = dotGrid.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      dotWidth = bounds.width;
      dotHeight = bounds.height;
      dotCanvas.width = Math.round(dotWidth * dpr);
      dotCanvas.height = Math.round(dotHeight * dpr);
      dotContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cell = dotSettings.size + dotSettings.gap;
      const columns = Math.floor((dotWidth + dotSettings.gap) / cell);
      const rows = Math.floor((dotHeight + dotSettings.gap) / cell);
      const startX = (dotWidth - (columns * cell - dotSettings.gap)) / 2 + dotSettings.size / 2;
      const startY = (dotHeight - (rows * cell - dotSettings.gap)) / 2 + dotSettings.size / 2;
      dots = [];
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          dots.push({ x: startX + column * cell, y: startY + row * cell, ox: 0, oy: 0, vx: 0, vy: 0 });
        }
      }
    }

    function animateDotGrid() {
      dotFrame = 0;
      dotContext.clearRect(0, 0, dotWidth, dotHeight);
      const paused = motionIsPaused();
      const radiusSquared = dotSettings.proximity * dotSettings.proximity;
      dots.forEach((dot) => {
        if (!paused) {
          dot.vx *= dotSettings.resistance;
          dot.vy *= dotSettings.resistance;
          dot.ox += dot.vx;
          dot.oy += dot.vy;
          dot.ox *= .93;
          dot.oy *= .93;
        } else {
          dot.ox = 0;
          dot.oy = 0;
          dot.vx = 0;
          dot.vy = 0;
        }
        const distanceX = dot.x - dotPointer.x;
        const distanceY = dot.y - dotPointer.y;
        const distanceSquared = distanceX * distanceX + distanceY * distanceY;
        const influence = !paused && distanceSquared < radiusSquared ? 1 - Math.sqrt(distanceSquared) / dotSettings.proximity : 0;
        const red = Math.round(222 + (49 - 222) * influence);
        const green = Math.round(223 + (93 - 223) * influence);
        const blue = Math.round(229 + (244 - 229) * influence);
        dotContext.beginPath();
        dotContext.fillStyle = `rgb(${red},${green},${blue})`;
        dotContext.arc(dot.x + dot.ox, dot.y + dot.oy, dotSettings.size / 2 + influence * 1.2, 0, Math.PI * 2);
        dotContext.fill();
      });
      if (!paused || dots.some((dot) => Math.abs(dot.ox) > .1 || Math.abs(dot.oy) > .1)) dotFrame = requestAnimationFrame(animateDotGrid);
    }

    function kickDots(centerX, centerY) {
      if (motionIsPaused()) return;
      dots.forEach((dot) => {
        const distance = Math.hypot(dot.x - centerX, dot.y - centerY);
        if (distance >= dotSettings.shockRadius) return;
        const falloff = 1 - distance / dotSettings.shockRadius;
        const angle = Math.atan2(dot.y - centerY, dot.x - centerX);
        dot.vx += Math.cos(angle) * falloff * dotSettings.shockStrength;
        dot.vy += Math.sin(angle) * falloff * dotSettings.shockStrength;
      });
      if (!dotFrame) dotFrame = requestAnimationFrame(animateDotGrid);
    }

    buildDotGrid();
    animateDotGrid();
    const dotResizeObserver = new ResizeObserver(buildDotGrid);
    dotResizeObserver.observe(dotGrid);
    hero.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' || motionIsPaused()) return;
      const bounds = dotCanvas.getBoundingClientRect();
      const now = performance.now();
      const elapsed = Math.max(16, now - dotPointer.lastTime);
      dotPointer.x = event.clientX - bounds.left;
      dotPointer.y = event.clientY - bounds.top;
      dotPointer.vx = (dotPointer.x - dotPointer.lastX) / elapsed * 16;
      dotPointer.vy = (dotPointer.y - dotPointer.lastY) / elapsed * 16;
      dotPointer.lastX = dotPointer.x;
      dotPointer.lastY = dotPointer.y;
      dotPointer.lastTime = now;
      dots.forEach((dot) => {
        if (Math.hypot(dot.x - dotPointer.x, dot.y - dotPointer.y) < dotSettings.proximity && Math.hypot(dotPointer.vx, dotPointer.vy) > 2) {
          dot.vx += (dot.x - dotPointer.x) * .012 + dotPointer.vx * .08;
          dot.vy += (dot.y - dotPointer.y) * .012 + dotPointer.vy * .08;
        }
      });
      if (!dotFrame) dotFrame = requestAnimationFrame(animateDotGrid);
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { dotPointer.x = -999; dotPointer.y = -999; });
    hero.addEventListener('click', (event) => {
      const bounds = dotCanvas.getBoundingClientRect();
      kickDots(event.clientX - bounds.left, event.clientY - bounds.top);
    });
  }

  /* Content is visible by default. An observer adds a brief entrance only once. */
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (motionIsPaused()) return;
        entry.target.classList.add('is-entering');
        entry.target.addEventListener('animationend', () => entry.target.classList.remove('is-entering'), { once: true });
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.section-heading, .about-grid, .principles, .story').forEach((element) => revealObserver.observe(element));
  }

  /* Navigation state and reading progress use the normal page scroll position. */
  const header = document.querySelector('.header');
  const progress = document.querySelector('.reading-progress span');
  const navigation = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
  let scrollPending = false;
  function updateScrollState() {
    const headerHeight = header ? header.offsetHeight : 0;
    let current = '';
    navigation.forEach((link) => {
      const section = document.querySelector(link.hash);
      if (section && section.getBoundingClientRect().top <= headerHeight + 150) current = link.hash;
    });
    navigation.forEach((link) => {
      if (link.hash === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
      const contactSection = document.querySelector('#contact');
      if (contactSection) {
        const contactTop = contactSection.getBoundingClientRect().top;
        header.classList.toggle('is-dark-section', contactTop <= headerHeight + 10);
      }
    }
    const available = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = 'scaleX(' + (available > 0 ? Math.max(0, Math.min(1, window.scrollY / available)) : 0) + ')';
    scrollPending = false;
  }
  function requestScrollUpdate() {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(updateScrollState);
  }
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  window.addEventListener('load', requestScrollUpdate, { once: true });
  updateScrollState();


  /* Add only real fieldwork photos. No section appears until photos are supplied.
     Item: { src: 'assets/research-01.jpg', alt: 'What the photograph shows',
             caption: 'A factual activity description', detail: 'Location · Month Year',
             position: '50% 50%' }
     Generated decorative illustrations must never be presented as research evidence. */
  const fieldworkPhotos = [];
  const mount = document.getElementById('research-mount');
  const template = document.getElementById('research-template');
  if (mount && template && fieldworkPhotos.length) {
    const fragment = template.content.cloneNode(true);
    const grid = fragment.querySelector('.research-photos');
    fieldworkPhotos.forEach((photo, index) => {
      if (!photo.src || !photo.alt || !photo.caption) return;
      const figure = document.createElement('figure');
      figure.className = 'research-photo';
      const image = document.createElement('img');
      image.src = photo.src;
      image.alt = photo.alt;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.width = 700;
      image.height = 850;
      if (photo.position) image.style.objectPosition = photo.position;
      const caption = document.createElement('figcaption');
      const number = document.createElement('span');
      number.setAttribute('aria-hidden', 'true');
      number.textContent = pad(index + 1);
      const description = document.createElement('p');
      description.textContent = photo.caption;
      if (photo.detail) {
        const detail = document.createElement('small');
        detail.textContent = photo.detail;
        description.append(detail);
      }
      caption.append(number, description);
      figure.append(image, caption);
      grid.append(figure);
    });
    if (grid.children.length) mount.append(fragment);
  }
  /* Direct Email Copy & Mailto Trigger for Contact Buttons */
  const contactButtons = document.querySelectorAll('.nav-contact, #open-contact-form, .email-address, #copy-email');
  const copyStatus = document.getElementById('copy-status');
  const copyEmailBtn = document.getElementById('copy-email');
  let copyStatusTimer;

  async function handleEmailClick(e) {
    const btn = e.currentTarget;
    const email = 'sahilsharma80598@gmail.com';
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch (_) {
      copied = false;
    }

    if (copyStatus) {
      clearTimeout(copyStatusTimer);
      /* Subtle off-white / light silver-grey color (#e2e4ec) for gentle, premium visual feedback */
      copyStatus.style.color = copied ? '#e2e4ec' : '#b8bac6';
      copyStatus.textContent = copied
        ? 'Email copied to clipboard (sahilsharma80598@gmail.com) ✓'
        : 'Opening mail app (sahilsharma80598@gmail.com)...';
      copyStatusTimer = setTimeout(() => {
        copyStatus.textContent = '';
      }, 4500);
    }

    if (copyEmailBtn && btn === copyEmailBtn) {
      e.preventDefault();
      const orig = copyEmailBtn.innerHTML;
      copyEmailBtn.textContent = 'Copied ✓';
      setTimeout(() => { copyEmailBtn.innerHTML = orig; }, 3000);
    }

    if (btn && btn.classList && btn.classList.contains('nav-contact')) {
      e.preventDefault();
      const contactSec = document.querySelector('#contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  contactButtons.forEach(btn => {
    btn.addEventListener('click', handleEmailClick);
  });
})();
;
(function() {
  /* OGL Minimal WebGL Engine for WarpText */
  class Renderer {
    constructor({ webgl = 2, alpha = true, premultipliedAlpha = false, antialias = true, dpr = 1 } = {}) {
      const canvas = document.createElement('canvas');
      this.gl = canvas.getContext('webgl2', { alpha, premultipliedAlpha, antialias }) ||
                canvas.getContext('webgl', { alpha, premultipliedAlpha, antialias });
      if (!this.gl) throw new Error('WebGL not supported');
      this.dpr = dpr;
    }
    setSize(w, h) {
      this.width = w;
      this.height = h;
      this.gl.canvas.width = Math.floor(w * this.dpr);
      this.gl.canvas.height = Math.floor(h * this.dpr);
      this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    }
    render({ scene }) {
      scene.draw(this.gl);
    }
  }

  class Triangle {
    constructor(gl) {
      this.gl = gl;
      const position = new Float32Array([-1, -1, 3, -1, -1, 3]);
      const uv = new Float32Array([0, 0, 2, 0, 0, 2]);

      this.posBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, position, gl.STATIC_DRAW);

      this.uvBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.uvBuf);
      gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
    }
  }

  class Texture {
    constructor(gl, { generateMipmaps = false, minFilter = 9729, magFilter = 9729, wrapS = 33071, wrapT = 33071 } = {}) {
      this.gl = gl;
      this.texture = gl.createTexture();
      this.minFilter = minFilter;
      this.magFilter = magFilter;
      this.wrapS = wrapS;
      this.wrapT = wrapT;
      this.generateMipmaps = generateMipmaps;
      this.image = null;
      this.needsUpdate = false;
    }
    update() {
      if (!this.image) return;
      const gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, this.minFilter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, this.magFilter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, this.wrapS);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, this.wrapT);
      this.needsUpdate = false;
    }
  }

  class Program {
    constructor(gl, { vertex, fragment, uniforms = {} }) {
      this.gl = gl;
      this.uniforms = uniforms;

      const createShader = (type, source) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, source);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          console.error(gl.getShaderInfoLog(s));
          gl.deleteShader(s);
          return null;
        }
        return s;
      };

      const vert = createShader(gl.VERTEX_SHADER, vertex);
      const frag = createShader(gl.FRAGMENT_SHADER, fragment);
      this.program = gl.createProgram();
      gl.attachShader(this.program, vert);
      gl.attachShader(this.program, frag);
      gl.linkProgram(this.program);
    }
    use() {
      this.gl.useProgram(this.program);
    }
  }

  class Mesh {
    constructor(gl, { geometry, program }) {
      this.gl = gl;
      this.geometry = geometry;
      this.program = program;
    }
    draw() {
      const gl = this.gl;
      this.program.use();

      const posLoc = gl.getAttribLocation(this.program.program, 'position');
      if (posLoc !== -1) {
        gl.bindBuffer(gl.ARRAY_BUFFER, this.geometry.posBuf);
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      }

      const uvLoc = gl.getAttribLocation(this.program.program, 'uv');
      if (uvLoc !== -1) {
        gl.bindBuffer(gl.ARRAY_BUFFER, this.geometry.uvBuf);
        gl.enableVertexAttribArray(uvLoc);
        gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 0, 0);
      }

      let texUnit = 0;
      for (const [name, u] of Object.entries(this.program.uniforms)) {
        const loc = gl.getUniformLocation(this.program.program, name);
        if (loc === null || loc === undefined) continue;
        const val = u.value;
        if (val instanceof Texture) {
          if (val.needsUpdate) val.update();
          gl.activeTexture(gl.TEXTURE0 + texUnit);
          gl.bindTexture(gl.TEXTURE_2D, val.texture);
          gl.uniform1i(loc, texUnit);
          texUnit++;
        } else if (val instanceof Float32Array || Array.isArray(val)) {
          if (val.length === 2) gl.uniform2fv(loc, val);
          else if (val.length === 3) gl.uniform3fv(loc, val);
          else if (val.length === 4) gl.uniform4fv(loc, val);
        } else if (typeof val === 'number') {
          gl.uniform1f(loc, val);
        }
      }

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }

  /* WarpText Shaders */
  const vertex = `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

  const fragment = `#version 300 es
precision highp float;

uniform sampler2D uTextTexture;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTime;
uniform float uWarpStrength;
uniform float uWarpScale;
uniform float uSpeed;
uniform float uPointerInfluence;
uniform float uPointerStrength;
uniform float uRefraction;
uniform float uRipple;
uniform float uMotion;

in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}

vec4 sampleText(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return vec4(0.0);
  }
  return texture(uTextTexture, uv);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float time = uTime * uSpeed;
  float scale = max(uWarpScale, 0.001);

  vec2 drift = vec2(time * 0.055, -time * 0.045);
  float n1 = fbm(uv * scale * 3.1 + drift);
  float n2 = fbm((uv + 19.17) * scale * 3.4 - drift.yx);
  vec2 ambient = (vec2(n1, n2) - 0.5) * uWarpStrength * 0.045 * uMotion;

  vec2 pointerDelta = uv - uPointer;
  vec2 aspectDelta = vec2(pointerDelta.x * aspect, pointerDelta.y);
  float dist = length(aspectDelta);
  float radius = max(uPointerInfluence, 0.001);
  float t = clamp(dist / radius, 0.0, 1.0);
  float lens = smoothstep(radius, 0.0, dist) * uPointerActive;
  float bulge = t * (1.0 - t) * (1.0 - t) * 6.75 * uPointerActive;
  vec2 dir = dist > 0.0001 ? vec2(aspectDelta.x / aspect, aspectDelta.y) / dist : vec2(0.0);

  float rippleWave = sin(dist * 28.0 - time * 4.2) * 0.5 + 0.5;
  float rippleRing = (rippleWave - 0.5) * uRipple;
  vec2 pointerWarp = -dir * bulge * uPointerStrength * 0.045;
  pointerWarp += dir * rippleRing * bulge * uPointerStrength * 0.016;

  vec2 displaced = uv + ambient + pointerWarp;
  vec2 splitDir = ambient + pointerWarp;
  float splitLen = length(splitDir);
  splitDir = splitLen > 0.00001 ? splitDir / splitLen : vec2(0.7071, 0.7071);
  vec2 split = splitDir * uRefraction * 0.16 * (0.35 + lens * 1.65);

  vec4 base = sampleText(displaced);
  float r = sampleText(displaced + split).r;
  float g = base.g;
  float b = sampleText(displaced - split).b;
  float a = max(max(sampleText(displaced + split).a, base.a), sampleText(displaced - split).a);

  vec3 color = vec3(r, g, b) + lens * base.a * 0.055;
  fragColor = vec4(color, a);
}
`;

  const getFontValue = value => (typeof value === 'number' ? `${value}px` : value);

  const measureLine = (ctx, line, letterSpacing) => {
    const chars = Array.from(line);
    const textWidth = chars.reduce((width, char) => width + ctx.measureText(char).width, 0);
    return textWidth + Math.max(0, chars.length - 1) * letterSpacing;
  };

  const drawLine = (ctx, line, x, y, letterSpacing, textColor, dotColor) => {
    const chars = Array.from(line);
    let cursor = x - measureLine(ctx, line, letterSpacing) / 2;

    chars.forEach((char, index) => {
      ctx.fillStyle = (char === '.' && dotColor) ? dotColor : textColor;
      ctx.fillText(char, cursor, y);
      cursor += ctx.measureText(char).width + (index === chars.length - 1 ? 0 : letterSpacing);
    });
  };

  const buildTextCanvas = ({ container, width, height, dpr, props }) => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));

    const ctx = canvas.getContext('2d');
    if (!ctx) return canvas;

    const probe = document.createElement('span');
    probe.textContent = props.text;
    Object.assign(probe.style, {
      position: 'absolute',
      visibility: 'hidden',
      pointerEvents: 'none',
      whiteSpace: 'pre',
      inset: '0 auto auto 0',
      fontFamily: props.fontFamily,
      fontSize: getFontValue(props.fontSize),
      fontWeight: String(props.fontWeight),
      letterSpacing: getFontValue(props.letterSpacing),
      lineHeight: typeof props.lineHeight === 'number' ? String(props.lineHeight) : props.lineHeight
    });
    container.appendChild(probe);
    const computed = window.getComputedStyle(probe);
    let fontSizePx = parseFloat(computed.fontSize) || 96;
    const fontFamily = computed.fontFamily || 'sans-serif';
    const fontWeight = computed.fontWeight || String(props.fontWeight);
    let letterSpacing = computed.letterSpacing === 'normal' ? 0 : parseFloat(computed.letterSpacing) || 0;
    let lineHeight = parseFloat(computed.lineHeight);
    if (!Number.isFinite(lineHeight)) {
      lineHeight = fontSizePx * (typeof props.lineHeight === 'number' ? props.lineHeight : 0.92);
    }
    probe.remove();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = props.color;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const lines = String(props.text || '').split('\n');
    const applyFont = () => {
      ctx.font = `${fontWeight} ${fontSizePx}px ${fontFamily}`;
    };
    applyFont();

    const maxWidth = width * 0.96;
    const maxHeight = height * 0.92;
    const widest = Math.max(...lines.map(line => measureLine(ctx, line, letterSpacing)), 1);
    const blockHeight = Math.max(lineHeight * lines.length, 1);
    const fit = Math.min(1, maxWidth / widest, maxHeight / blockHeight);

    if (fit < 1) {
      fontSizePx *= fit;
      letterSpacing *= fit;
      lineHeight *= fit;
      applyFont();
    }

    const startY = height / 2 - (lineHeight * (lines.length - 1)) / 2;
    lines.forEach((line, index) => drawLine(ctx, line, width / 2, startY + index * lineHeight, letterSpacing, props.color, props.dotColor));

    return canvas;
  };

  function initWarpText(container, options = {}) {
    if (!container || typeof window === 'undefined') return;

    const props = {
      text: options.text || 'sahil sharma.',
      color: options.color || '#82858f',
      dotColor: options.dotColor || '#6989ff',
      warpStrength: options.warpStrength ?? 0.08,
      warpScale: options.warpScale ?? 1.7,
      speed: options.speed ?? 0.55,
      pointerInfluence: options.pointerInfluence ?? 0.42,
      pointerStrength: options.pointerStrength ?? 0.38,
      refraction: options.refraction ?? 0.018,
      ripple: options.ripple ?? true,
      fontSize: options.fontSize || 'clamp(3.2rem, 14.5vw, 13rem)',
      fontWeight: options.fontWeight || 600,
      fontFamily: options.fontFamily || 'inherit',
      letterSpacing: options.letterSpacing || '-0.078em',
      lineHeight: options.lineHeight || 1.1
    };

    let renderer, gl, program, geometry, mesh, texture;
    let resizeObserver, intersectionObserver;
    let raf = 0;
    let disposed = false;
    let contextLost = false;
    let visible = true;
    let pageVisible = !document.hidden;
    let reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let rasterVersion = 0;

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, activeTarget: 0 };
    const startTime = performance.now();

    try {
      renderer = new Renderer({
        webgl: 2,
        alpha: true,
        premultipliedAlpha: false,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2)
      });
      gl = renderer.gl;
    } catch (error) {
      console.warn('WarpText: WebGL context could not be initialized.', error);
      return;
    }

    gl.clearColor(0, 0, 0, 0);
    const canvas = gl.canvas;
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);
    container.classList.add('warp-text-active');

    texture = new Texture(gl, {
      generateMipmaps: false,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
      wrapS: gl.CLAMP_TO_EDGE,
      wrapT: gl.CLAMP_TO_EDGE
    });

    geometry = new Triangle(gl);
    program = new Program(gl, {
      vertex,
      fragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTextTexture: { value: texture },
        uResolution: { value: new Float32Array([1, 1]) },
        uPointer: { value: new Float32Array([0.5, 0.5]) },
        uPointerActive: { value: 0 },
        uTime: { value: 0 },
        uWarpStrength: { value: props.warpStrength },
        uWarpScale: { value: props.warpScale },
        uSpeed: { value: props.speed },
        uPointerInfluence: { value: props.pointerInfluence },
        uPointerStrength: { value: props.pointerStrength },
        uRefraction: { value: props.refraction },
        uRipple: { value: props.ripple ? 1 : 0 },
        uMotion: { value: reduceMotion ? 0 : 1 }
      }
    });
    mesh = new Mesh(gl, { geometry, program });

    const renderOnce = () => {
      if (disposed || contextLost) return;
      renderer.render({ scene: mesh });
    };

    const rasterize = async () => {
      const version = ++rasterVersion;
      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch (error) {
          void error;
        }
      }
      if (disposed || contextLost || version !== rasterVersion) return;

      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const textCanvas = buildTextCanvas({
        container,
        width: rect.width,
        height: rect.height,
        dpr,
        props
      });
      texture.image = textCanvas;
      texture.needsUpdate = true;
      renderOnce();
    };

    const resize = () => {
      if (disposed || contextLost) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      renderer.dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setSize(rect.width, rect.height);
      program.uniforms.uResolution.value[0] = gl.drawingBufferWidth;
      program.uniforms.uResolution.value[1] = gl.drawingBufferHeight;
      rasterize();
    };

    const onPointerMove = event => {
      if (event.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.tx = (event.clientX - rect.left) / rect.width;
      pointer.ty = 1 - (event.clientY - rect.top) / rect.height;
      pointer.activeTarget = 1;
    };

    const onPointerLeave = () => {
      pointer.activeTarget = 0;
    };

    const onContextLost = event => {
      event.preventDefault();
      contextLost = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      container.classList.remove('warp-text-active');
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible && visible && !raf) raf = requestAnimationFrame(loop);
      if (!pageVisible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onReducedMotion = event => {
      reduceMotion = event.matches;
      program.uniforms.uMotion.value = reduceMotion ? 0 : 1;
      renderOnce();
    };

    const loop = now => {
      if (disposed || contextLost) return;

      const elapsed = (now - startTime) * 0.001;
      const idleX = 0.5 + Math.sin(elapsed * 0.33) * 0.12;
      const idleY = 0.5 + Math.cos(elapsed * 0.27) * 0.1;
      const targetX = pointer.activeTarget > 0 ? pointer.tx : idleX;
      const targetY = pointer.activeTarget > 0 ? pointer.ty : idleY;
      const damping = pointer.activeTarget > 0 ? 0.12 : 0.035;

      pointer.x += (targetX - pointer.x) * damping;
      pointer.y += (targetY - pointer.y) * damping;
      pointer.active += ((pointer.activeTarget > 0 ? 1 : 0.18) - pointer.active) * 0.06;

      program.uniforms.uPointer.value[0] = pointer.x;
      program.uniforms.uPointer.value[1] = pointer.y;
      program.uniforms.uPointerActive.value = reduceMotion ? pointer.active * 0.35 : pointer.active;
      program.uniforms.uTime.value = reduceMotion ? 0 : elapsed;

      renderOnce();
      raf = requestAnimationFrame(loop);
    };

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && pageVisible && !raf) raf = requestAnimationFrame(loop);
        if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(container);

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('webglcontextlost', onContextLost, false);
    document.addEventListener('visibilitychange', onVisibility);
    mediaQuery?.addEventListener('change', onReducedMotion);

    resize();
    raf = requestAnimationFrame(loop);
  }

  // Mobile Nav Toggle
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (mobileNavToggle && mainNav) {
    mobileNavToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('mobile-nav-open');
      mobileNavToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.classList.toggle('mobile-menu-active', isOpen);
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('mobile-nav-open');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('mobile-menu-active');
      });
    });
  }

  const targetEl = document.getElementById('footer-warp-text');
  if (targetEl) {
    initWarpText(targetEl, {
      text: 'sahil sharma.',
      color: '#82858f',
      dotColor: '#6989ff',
      warpStrength: 0.08,
      warpScale: 1.7,
      speed: 0.55,
      pointerInfluence: 0.42,
      pointerStrength: 0.38,
      refraction: 0.018,
      ripple: true,
      fontSize: 'clamp(3.2rem, 14.5vw, 13rem)',
      fontWeight: 600,
      letterSpacing: '-0.078em',
      lineHeight: 1.1
    });
  }
})();
;
(function () {
  /* ── Config ── */
  var SPARK_COLOR   = '#6989ff';   /* matches portfolio accent */
  var SPARK_SIZE    = 12;          /* initial line length */
  var SPARK_RADIUS  = 22;          /* travel distance */
  var SPARK_COUNT   = 10;          /* lines per click */
  var DURATION      = 500;         /* ms */
  var EXTRA_SCALE   = 1.2;

  /* ease-out: t*(2-t) */
  function easeOut(t) { return t * (2 - t); }

  var canvas = document.getElementById('click-spark-canvas');
  var ctx    = canvas.getContext('2d');
  var sparks = [];

  /* Resize canvas to viewport */
  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  /* Animation loop */
  var animId;
  function draw(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    sparks = sparks.filter(function (s) {
      var elapsed  = now - s.t;
      if (elapsed >= DURATION) return false;

      var progress = elapsed / DURATION;
      var eased    = easeOut(progress);
      var dist     = eased * SPARK_RADIUS * EXTRA_SCALE;
      var len      = SPARK_SIZE * (1 - eased);

      var x1 = s.x + dist * Math.cos(s.angle);
      var y1 = s.y + dist * Math.sin(s.angle);
      var x2 = s.x + (dist + len) * Math.cos(s.angle);
      var y2 = s.y + (dist + len) * Math.sin(s.angle);

      /* Fade out as alpha = 1 - eased */
      ctx.globalAlpha = Math.max(0, 1 - eased);
      ctx.strokeStyle = SPARK_COLOR;
      ctx.lineWidth   = 2.5;
      ctx.lineCap     = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      return true;
    });

    ctx.globalAlpha = 1;
    animId = requestAnimationFrame(draw);
  }
  animId = requestAnimationFrame(draw);

  /* Spawn sparks on every click */
  document.addEventListener('click', function (e) {
    var now = performance.now();
    for (var i = 0; i < SPARK_COUNT; i++) {
      sparks.push({
        x:     e.clientX,
        y:     e.clientY,
        angle: (2 * Math.PI * i) / SPARK_COUNT,
        t:     now
      });
    }
  });
})();
