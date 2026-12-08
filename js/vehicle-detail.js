import {
  DEALER_CONFIG,
  INVENTORY,
  formatUSD,
  formatRD,
  calculateFinancing,
  buildWhatsAppUrl,
  getFavorites,
  toggleFavorite
} from './inventory.js';
import { initSilkBackground } from './silk-background.js';

const params = new URLSearchParams(window.location.search);
const vehicleId = params.get('id');
const vehicle = INVENTORY.find((v) => v.id === vehicleId) || INVENTORY[0];

const calcState = {
  currency: 'RD',
  downPct: 0.20,
  months: 60
};

function updateHeaderFavs() {
  const el = document.getElementById('navFavCount');
  if (el) el.textContent = String(getFavorites().size);
}

function initMobileMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('drawerCloseBtn');
  const toggle = (open) => {
    drawer?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  hamburger?.addEventListener('click', () => toggle(true));
  closeBtn?.addEventListener('click', () => toggle(false));
  drawer?.addEventListener('click', (e) => { if (e.target === drawer) toggle(false); });
}

function renderVehicle() {
  document.title = `${vehicle.name} ${vehicle.year} — ${DEALER_CONFIG.name}`;

  document.getElementById('crumbType').textContent = vehicle.type;
  document.getElementById('crumbName').textContent = `${vehicle.name} ${vehicle.year}`;
  document.getElementById('vdpKicker').textContent = `${vehicle.condition} Certificado · ${vehicle.type}`;
  document.getElementById('vdpTitle').textContent = vehicle.name;
  document.getElementById('vdpPrice').textContent = formatUSD(vehicle.priceUSD);
  document.getElementById('vdpSummary').textContent = vehicle.summary;

  // Gallery
  const mainImg = document.getElementById('vdpMainImg');
  const thumbsWrap = document.getElementById('vdpThumbs');
  mainImg.src = vehicle.gallery[0];
  mainImg.alt = `${vehicle.name} ${vehicle.year}`;

  thumbsWrap.innerHTML = vehicle.gallery.map((src, i) => `
    <button type="button" class="thumb-btn ${i === 0 ? 'active' : ''}" data-thumb="${src}" aria-label="Foto ${i + 1}">
      <img src="${src}" alt="${vehicle.name} vista ${i + 1}" />
    </button>
  `).join('');

  thumbsWrap.querySelectorAll('[data-thumb]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mainImg.src = btn.dataset.thumb;
      thumbsWrap.querySelectorAll('.thumb-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Key specs
  document.getElementById('specYear').textContent = String(vehicle.year);
  document.getElementById('specMileage').textContent = vehicle.mileage;
  document.getElementById('specTrans').textContent = vehicle.transmission;
  document.getElementById('specDrive').textContent = vehicle.drivetrain;

  // Equipment
  document.getElementById('vdpEquipment').innerHTML = vehicle.equipment.map((item) => `
    <div class="equip-item">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2.2"><path d="M20 6 9 17l-5-5"/></svg>
      <span>${item}</span>
    </div>
  `).join('');

  // WhatsApp & Phone CTAs
  const waBtn = document.getElementById('vdpWaBtn');
  waBtn.href = buildWhatsAppUrl(
    `Hola ${DEALER_CONFIG.name}, me interesa el ${vehicle.name} ${vehicle.year} (${formatUSD(vehicle.priceUSD)}). ¿Podemos coordinar una visita?`
  );

  // Favorite button on VDP
  const favBtn = document.getElementById('vdpFavBtn');
  const syncFavLabel = () => {
    const saved = getFavorites().has(vehicle.id);
    favBtn.textContent = saved ? 'Guardado en favoritos' : 'Guardar en favoritos';
    updateHeaderFavs();
  };
  favBtn.addEventListener('click', () => {
    toggleFavorite(vehicle.id);
    syncFavLabel();
  });
  syncFavLabel();

  // Related vehicles (3 others)
  const related = INVENTORY.filter((v) => v.id !== vehicle.id).slice(0, 3);
  document.getElementById('relatedGrid').innerHTML = related.map((v) => {
    const fin = calculateFinancing(v.priceUSD, { currency: 'RD', downPct: 0.20, months: 60 });
    return `
      <article class="vehicle-card">
        <div class="vc-media">
          <a href="vehiculo.html?id=${encodeURIComponent(v.id)}">
            <img src="${v.image}" alt="${v.name}" loading="lazy" />
          </a>
          <span class="cond-badge ${v.condition === 'Nuevo' ? 'is-new' : ''}">${v.condition}</span>
        </div>
        <div class="vc-body">
          <div class="vc-kicker">${v.type} · ${v.year}</div>
          <h3 class="vc-title"><a href="vehiculo.html?id=${encodeURIComponent(v.id)}">${v.name}</a></h3>
          <div class="vc-specs">
            <span class="spec-pill">${v.mileage}</span>
            <span class="spec-pill">${v.fuel}</span>
          </div>
          <div class="vc-price-row">
            <span class="vc-price">${formatUSD(v.priceUSD)}</span>
            <span class="vc-monthly">Desde ${formatRD(fin.monthly)}/mes</span>
          </div>
          <a href="vehiculo.html?id=${encodeURIComponent(v.id)}" class="btn btn-dark" style="width:100%; height:40px;">Ver Ficha Completa</a>
        </div>
      </article>
    `;
  }).join('');
}

function updateCalculator() {
  const res = calculateFinancing(vehicle.priceUSD, calcState);
  const fmt = (n) => (calcState.currency === 'RD' ? formatRD(n) : formatUSD(n));

  document.getElementById('calcDownText').textContent = `${Math.round(res.downPct * 100)}% (${fmt(res.downPayment)})`;
  document.getElementById('calcTermText').textContent = `${res.months} meses`;
  document.getElementById('calcMonthlyVal').textContent = `${fmt(res.monthly)} / mes`;
  document.getElementById('calcFinancedMeta').textContent = `Monto a financiar: ${fmt(res.principal)} · Recibimos tu vehículo`;
  document.getElementById('vdpTopMonthly').textContent = `o ${fmt(res.monthly)}/mes*`;

  const applyBtn = document.getElementById('calcApplyBtn');
  applyBtn.href = buildWhatsAppUrl(
    `Hola ${DEALER_CONFIG.name}, quiero solicitar pre-aprobación para el ${vehicle.name} ${vehicle.year} con ${Math.round(res.downPct * 100)}% de inicial (${fmt(res.downPayment)}) a ${res.months} meses (cuota aprox. ${fmt(res.monthly)}/mes).`
  );
}

function initCalculator() {
  document.querySelectorAll('[data-curr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      calcState.currency = btn.dataset.curr;
      document.querySelectorAll('[data-curr]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateCalculator();
    });
  });

  document.querySelectorAll('[data-down]').forEach((btn) => {
    btn.addEventListener('click', () => {
      calcState.downPct = Number(btn.dataset.down);
      document.querySelectorAll('[data-down]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateCalculator();
    });
  });

  document.querySelectorAll('[data-term]').forEach((btn) => {
    btn.addEventListener('click', () => {
      calcState.months = Number(btn.dataset.term);
      document.querySelectorAll('[data-term]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateCalculator();
    });
  });

  updateCalculator();
}

initSilkBackground();
initMobileMenu();
renderVehicle();
initCalculator();
updateHeaderFavs();
