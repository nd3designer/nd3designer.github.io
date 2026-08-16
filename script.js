// --- HUD : coordonnées qui suivent la souris dans le hero ---
const coords = document.getElementById('coords');
const coordsFooter = document.getElementById('coords-footer');
const viewport = document.getElementById('viewport');

if (viewport && coords) {
  viewport.addEventListener('mousemove', (e) => {
    const rect = viewport.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -4;
    const z = (x * y).toFixed(2);
    const text = `X ${x.toFixed(2)}  Y ${y.toFixed(2)}  Z ${z}`;
    coords.textContent = text;
    if (coordsFooter) coordsFooter.textContent = text.replace(/ {2}/g, ' · ');
  });
}

// --- HUD : compteur de "temps de rendu" façon viewport 3D ---
const clock = document.getElementById('clock');
if (clock) {
  const start = Date.now();
  setInterval(() => {
    const elapsed = Math.floor((Date.now() - start) / 1000);
    const h = String(Math.floor(elapsed / 3600)).padStart(2, '0');
    const m = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
    const s = String(elapsed % 60).padStart(2, '0');
    clock.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

// --- Filtres du portfolio ---
const filters = document.querySelectorAll('.filter');
const frames = document.querySelectorAll('.frame');

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const target = btn.dataset.filter;

    frames.forEach((frame) => {
      const show = target === 'all' || frame.dataset.cat === target;
      frame.hidden = !show;
    });
  });
});

// --- Lightbox : agrandir une image du portfolio au clic ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const vizBlocks = document.querySelectorAll('.frame__viz');

function openLightbox(bg) {
  lightboxImg.style.background = bg;
  lightboxImg.classList.remove('is-zoomed');
  lightbox.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightboxImg.classList.remove('is-zoomed');
  document.body.style.overflow = '';
}

vizBlocks.forEach((el) => {
  el.addEventListener('click', () => {
    const computed = window.getComputedStyle(el);
    const bg = el.style.backgroundImage
      ? `${el.style.backgroundImage} center / cover no-repeat`
      : `${computed.backgroundImage} center / cover no-repeat, ${computed.backgroundColor}`;
    openLightbox(bg);
  });
});

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// --- Zoom : clic sur l'image agrandie pour zoomer, la souris déplace le cadrage ---
if (lightboxImg) {
  lightboxImg.addEventListener('click', (e) => {
    e.stopPropagation();
    lightboxImg.classList.toggle('is-zoomed');
  });

  lightboxImg.addEventListener('mousemove', (e) => {
    if (!lightboxImg.classList.contains('is-zoomed')) return;
    const rect = lightboxImg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    lightboxImg.style.backgroundPosition = `${x}% ${y}%`;
  });

  lightboxImg.addEventListener('mouseleave', () => {
    lightboxImg.style.backgroundPosition = 'center';
  });
}
