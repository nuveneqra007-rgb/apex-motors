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

const state = {
  brand: '',
  fuel: '',
  minYear: 0,
  maxPrice: 0,
  bodyType: '',
  quickFuel: '',
  onlyFavorites: false,
  sort: 'featured'
};

const els = {
  header: document.getElementById('siteHeader'),
  hamburger: document.getElementById('hamburgerBtn'),
  drawer: document.getElementById('mobileDrawer'),
  drawerClose: document.getElementById('drawerCloseBtn'),
  navFavBtn: document.getElementById('navFavBtn'),
  navFavCount: document.getElementById('navFavCount'),
  orbitRingOuter: document.getElementById('orbitRingOuter'),
  orbitRingInner: document.getElementById('orbitRingInner'),
  brandSelect: document.getElementById('filterBrand'),
  fuelSelect: document.getElementById('filterFuel'),
  yearSelect: document.getElementById('filterYear'),
  priceSelect: document.getElementById('filterPrice'),
  searchBtnCount: document.getElementById('searchBtnCount'),
  bodyTypesGrid: document.getElementById('bodyTypesGrid'),
  catalogCount: document.getElementById('catalogCount'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  sortSelect: document.getElementById('sortSelect'),
  inventoryGrid: document.getElementById('inventoryGrid'),
  testDriveForm: document.getElementById('testDriveForm'),
  testDriveSelect: document.getElementById('tdVehicle'),
  testDriveFeedback: document.getElementById('tdFeedback')
};

function heartSVG() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
}

function waSVG() {
  return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>`;
}

/* Sticky Navbar Scroll */
function initHeader() {
  const onScroll = () => {
    if (!els.header) return;
    els.header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggleDrawer = (open) => {
    if (!els.drawer) return;
    els.drawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  els.hamburger?.addEventListener('click', () => toggleDrawer(true));
  els.drawerClose?.addEventListener('click', () => toggleDrawer(false));
  els.drawer?.addEventListener('click', (e) => {
    if (e.target === els.drawer) toggleDrawer(false);
  });
  els.drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });
}

/* Populate Brands in Hero & Filter Select */
function initDynamicOptions() {
  const brandCounts = new Map();
  INVENTORY.forEach((v) => brandCounts.set(v.brand, (brandCounts.get(v.brand) || 0) + 1));

  // Populate select
  if (els.brandSelect) {
    [...brandCounts.keys()].sort().forEach((brand) => {
      const opt = document.createElement('option');
      opt.value = brand;
      opt.textContent = brand;
      els.brandSelect.appendChild(opt);
    });
  }

  // Populate Dual Counter-Rotating Orbital Hero (1A)
  if (els.orbitRingOuter && els.orbitRingInner) {
    const outerCars = INVENTORY.slice(0, 5);
    const innerCars = INVENTORY.slice(5, 9);

    els.orbitRingOuter.innerHTML = outerCars.map((v, i) => {
      const rad = ((i * 360) / outerCars.length) * (Math.PI / 180);
      const x = Math.round(Math.cos(rad) * 585);
      const y = Math.round(Math.sin(rad) * 355);
      return `
        <div class="orbit-slot" style="transform:translate(-50%,-50%) translate(${x}px,${y}px)">
          <div class="orbit-counter">
            <a href="vehiculo.html?id=${encodeURIComponent(v.id)}" class="orbit-car-card" title="${v.name} ${v.year}">
              <img src="${v.image}" alt="${v.name}" draggable="false" />
            </a>
          </div>
        </div>
      `;
    }).join('');

    els.orbitRingInner.innerHTML = innerCars.map((v, i) => {
      const rad = (((i * 360) / innerCars.length) + 45) * (Math.PI / 180);
      const x = Math.round(Math.cos(rad) * 435);
      const y = Math.round(Math.sin(rad) * 265);
      return `
        <div class="orbit-slot" style="transform:translate(-50%,-50%) translate(${x}px,${y}px)">
          <div class="orbit-counter">
            <a href="vehiculo.html?id=${encodeURIComponent(v.id)}" class="orbit-car-card" title="${v.name} ${v.year}">
              <img src="${v.image}" alt="${v.name}" draggable="false" />
            </a>
          </div>
        </div>
      `;
    }).join('');
  }

  // Populate Test Drive select
  if (els.testDriveSelect) {
    INVENTORY.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = `${v.name} ${v.year}`;
      opt.textContent = `${v.name} (${v.year})`;
      els.testDriveSelect.appendChild(opt);
    });
  }
}

function updateBodyTypeCounts() {
  if (!els.bodyTypesGrid) return;
  const counts = {
    all: INVENTORY.length,
    Jeepeta: INVENTORY.filter((v) => v.type === 'Jeepeta').length,
    Sedán: INVENTORY.filter((v) => v.type === 'Sedán').length,
    Coupé: INVENTORY.filter((v) => v.type === 'Coupé').length,
    Camioneta: INVENTORY.filter((v) => v.type === 'Camioneta').length,
    Eléctrico: INVENTORY.filter((v) => v.fuel === 'Eléctrico').length
  };
  els.bodyTypesGrid.querySelectorAll('[data-bt-count]').forEach((el) => {
    const key = el.dataset.btCount;
    if (key in counts) el.textContent = String(counts[key]);
  });
}

function updateFavoritesBadge() {
  const favs = getFavorites();
  if (els.navFavCount) els.navFavCount.textContent = String(favs.size);
  if (els.navFavBtn) {
    els.navFavBtn.classList.toggle('is-active', state.onlyFavorites);
  }
}

function getFilteredVehicles() {
  const favs = getFavorites();
  const list = INVENTORY.filter((v) => {
    if (state.onlyFavorites && !favs.has(v.id)) return false;
    if (state.brand && v.brand !== state.brand) return false;
    const fuelFilter = state.quickFuel || state.fuel;
    if (fuelFilter && v.fuel !== fuelFilter) return false;
    if (state.minYear && v.year < state.minYear) return false;
    if (state.maxPrice && v.priceUSD > state.maxPrice) return false;
    if (state.bodyType && v.type !== state.bodyType) return false;
    return true;
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.priceUSD - b.priceUSD);
  else if (state.sort === 'price-desc') list.sort((a, b) => b.priceUSD - a.priceUSD);
  else if (state.sort === 'year-desc') list.sort((a, b) => b.year - a.year);

  return list;
}

function renderCatalog() {
  if (!els.inventoryGrid) return;
  const favs = getFavorites();
  const list = getFilteredVehicles();

  if (els.searchBtnCount) {
    els.searchBtnCount.textContent = `Ver ${list.length} ${list.length === 1 ? 'vehículo' : 'vehículos'}`;
  }
  if (els.catalogCount) {
    const suffix = state.onlyFavorites ? ' guardados en favoritos' : ' disponibles en inventario';
    els.catalogCount.textContent = `${list.length} ${list.length === 1 ? 'vehículo' : 'vehículos'}${suffix}`;
  }

  const hasActiveFilter = Boolean(
    state.brand || state.fuel || state.minYear || state.maxPrice || state.bodyType || state.quickFuel || state.onlyFavorites
  );
  if (els.resetFiltersBtn) {
    els.resetFiltersBtn.hidden = !hasActiveFilter;
  }

  if (!list.length) {
    els.inventoryGrid.innerHTML = `
      <div class="empty-state">
        <h3 style="font-family:var(--font-display); font-size:20px; margin-bottom:8px;">
          ${state.onlyFavorites ? 'Aún no tienes vehículos guardados' : 'No encontramos unidades con esos filtros'}
        </h3>
        <p style="font-size:14px; color:var(--ink-secondary); margin-bottom:18px;">
          ${state.onlyFavorites ? 'Pulsa el ícono de corazón en cualquier vehículo para guardarlo aquí.' : 'Prueba ampliando el presupuesto o limpiando los filtros activos.'}
        </p>
        <button type="button" class="btn btn-dark" id="emptyResetBtn">Ver todo el inventario</button>
      </div>
    `;
    document.getElementById('emptyResetBtn')?.addEventListener('click', () => resetFilters(true));
    return;
  }

  els.inventoryGrid.innerHTML = list.map((v) => {
    const fin = calculateFinancing(v.priceUSD, { currency: 'RD', downPct: 0.20, months: 60 });
    const waUrl = buildWhatsAppUrl(`Hola Apex Motors, me interesa el ${v.name} ${v.year} (${formatUSD(v.priceUSD)}). ¿Sigue disponible?`);
    const isSaved = favs.has(v.id);

    return `
      <article class="vehicle-card">
        <div class="vc-media">
          <a href="vehiculo.html?id=${encodeURIComponent(v.id)}" aria-label="Ver ficha de ${v.name}">
            <img src="${v.image}" alt="${v.name} ${v.year}" loading="lazy" />
          </a>
          <span class="cond-badge ${v.condition === 'Nuevo' ? 'is-new' : ''}">${v.condition}</span>
          <button type="button" class="fav-card-btn ${isSaved ? 'saved' : ''}" data-fav-id="${v.id}" aria-label="Guardar ${v.name}">
            ${heartSVG()}
          </button>
        </div>
        <div class="vc-body">
          <div class="vc-kicker">${v.type} · ${v.year}</div>
          <h3 class="vc-title"><a href="vehiculo.html?id=${encodeURIComponent(v.id)}">${v.name}</a></h3>
          <div class="vc-specs">
            <span class="spec-pill">${v.mileage}</span>
            <span class="spec-pill">${v.transmission}</span>
            <span class="spec-pill">${v.fuel}</span>
          </div>
          <div class="vc-price-row">
            <span class="vc-price">${formatUSD(v.priceUSD)}</span>
            <span class="vc-monthly">Desde ${formatRD(fin.monthly)}/mes</span>
          </div>
          <div class="vc-actions">
            <a href="vehiculo.html?id=${encodeURIComponent(v.id)}" class="btn btn-dark">Ver Ficha Completa</a>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-wa-icon" aria-label="Consultar ${v.name} por WhatsApp" title="Consultar por WhatsApp">
              ${waSVG()}
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  els.inventoryGrid.querySelectorAll('[data-fav-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.favId;
      const updated = toggleFavorite(id);
      btn.classList.toggle('saved', updated.has(id));
      updateFavoritesBadge();
      if (state.onlyFavorites) renderCatalog();
    });
  });
}

function resetFilters(shouldRender = true) {
  state.brand = '';
  state.fuel = '';
  state.minYear = 0;
  state.maxPrice = 0;
  state.bodyType = '';
  state.quickFuel = '';
  state.onlyFavorites = false;

  if (els.brandSelect) els.brandSelect.value = '';
  if (els.fuelSelect) els.fuelSelect.value = '';
  if (els.yearSelect) els.yearSelect.value = '';
  if (els.priceSelect) els.priceSelect.value = '';

  els.bodyTypesGrid?.querySelectorAll('.body-type-btn').forEach((b, i) => {
    b.classList.toggle('active', i === 0);
  });

  updateFavoritesBadge();
  if (shouldRender) renderCatalog();
}

function initFilters() {
  els.brandSelect?.addEventListener('change', (e) => {
    state.brand = e.target.value;
    state.onlyFavorites = false;
    renderCatalog();
  });

  els.fuelSelect?.addEventListener('change', (e) => {
    state.fuel = e.target.value;
    state.quickFuel = '';
    state.onlyFavorites = false;
    renderCatalog();
  });

  els.yearSelect?.addEventListener('change', (e) => {
    state.minYear = Number(e.target.value || 0);
    state.onlyFavorites = false;
    renderCatalog();
  });

  els.priceSelect?.addEventListener('change', (e) => {
    state.maxPrice = Number(e.target.value || 0);
    state.onlyFavorites = false;
    renderCatalog();
  });

  els.sortSelect?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  els.resetFiltersBtn?.addEventListener('click', () => resetFilters(true));

  els.bodyTypesGrid?.querySelectorAll('.body-type-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      els.bodyTypesGrid.querySelectorAll('.body-type-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.onlyFavorites = false;
      state.bodyType = btn.dataset.bodyType || '';
      state.quickFuel = btn.dataset.quickFuel || '';
      renderCatalog();
    });
  });

  els.navFavBtn?.addEventListener('click', () => {
    state.onlyFavorites = !state.onlyFavorites;
    updateFavoritesBadge();
    renderCatalog();
    document.getElementById('inventario')?.scrollIntoView({ behavior: 'smooth' });
  });
}

function initTestDriveForm() {
  els.testDriveForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('tdName')?.value.trim() || '';
    const phone = document.getElementById('tdPhone')?.value.trim() || '';
    const vehicle = els.testDriveSelect?.value || 'Asesoría general';
    const date = document.getElementById('tdDate')?.value || 'Lo antes posible';

    if (els.testDriveFeedback) {
      const waUrl = buildWhatsAppUrl(
        `Hola ${DEALER_CONFIG.name}, soy ${name} (${phone}). Quiero agendar un Test Drive para: ${vehicle}. Fecha preferida: ${date}.`
      );
      els.testDriveFeedback.innerHTML = `
        Solicitud registrada para <strong>${vehicle}</strong>.
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; margin-left:6px; font-weight:700;">Confirmar ahora por WhatsApp →</a>
      `;
      els.testDriveFeedback.classList.add('show');
    }
    els.testDriveForm.reset();
  });
}

initSilkBackground();
initHeader();
initDynamicOptions();
updateBodyTypeCounts();
updateFavoritesBadge();
initFilters();
initTestDriveForm();
renderCatalog();
