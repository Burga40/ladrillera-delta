/**
 * ============================================================================
 * CONFIGURACIÓN COMERCIAL (PERSONALIZA ESTOS DATOS EN SEGUNDOS)
 * ============================================================================
 */
const CONFIG = {
  companyName: 'Industria Ladrillera Delta S.A.C.',
  brandShortName: 'LADRILLERA DELTA',
  brandSubtitle: 'S.A.C.',
  whatsappGreetingName: 'Ladrillera Delta',
  location: 'Rioja, San Martín',
  whatsappNumber: '51999999999', // Código de país (51 Perú) + número sin "+" ni espacios
  phoneTel: '+51999999999',
  phoneDisplay: '+51 999 999 999',
  landlineDisplay: '(042) 555-0190',
  address: 'Jr. Miguel Grau Nro. S/N, Cas. Las Delicias, Rioja - Rioja, San Martín',
  scheduleWeekdays: 'Lunes a Viernes: 7:00 a.m. – 5:30 p.m.',
  scheduleSaturday: 'Sábados: 7:00 a.m. – 1:30 p.m.',
  wasteFactor: 0.05, // 5% de desperdicio técnico por cortes y roturas en obra
  mapEmbedUrl:
    'https://www.google.com/maps?q=Las+Delicias,+Rioja,+San+Martin,+Peru&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Jr.+Miguel+Grau,+Las+Delicias,+Rioja,+San+Martin,+Peru',
};

/**
 * ============================================================================
 * CATÁLOGO DE PRODUCTOS (MERCADO PERUANO)
 * Para usar fotos reales tomadas en planta, simplemente reemplaza los archivos
 * dentro de assets/img/ manteniendo el mismo nombre (el CSS usa object-fit: cover).
 * ============================================================================
 */
const PRODUCTS = [
  {
    id: 'king-kong-18',
    name: 'King Kong 18 Huecos',
    category: 'muros-portantes',
    categoryLabel: 'Muros Portantes',
    dimensions: '24 × 13 × 9 cm',
    weight: '3.0 kg',
    unitsPerM2: 39,
    unitsPerM2Label: '39 und/m²',
    usage:
      'Muros portantes estructurales, edificaciones antisísmicas y cercos perimétricos de alta resistencia.',
    image: 'assets/img/king-kong-18.png',
  },
  {
    id: 'pandereta',
    name: 'Pandereta Lisa / Acanalada',
    category: 'tabiqueria',
    categoryLabel: 'Tabiquería',
    dimensions: '23 × 11 × 9 cm',
    weight: '2.1 kg',
    unitsPerM2: 40,
    unitsPerM2Label: '40 und/m²',
    usage:
      'Muros divisorios livianos, tabiquería interior no portante y excelente adherencia de tarrajeo.',
    image: 'assets/img/pandereta.png',
  },
  {
    id: 'techo-15',
    name: 'Ladrillo de Techo 15 (8 Huecos)',
    category: 'techos',
    categoryLabel: 'Techos',
    dimensions: '30 × 30 × 15 cm',
    weight: '7.8 kg',
    unitsPerM2: 8.33,
    unitsPerM2Label: '8.33 und/m²',
    usage:
      'Losas aligeradas de 20 cm de espesor para viviendas multifamiliares y proyectos comerciales.',
    image: 'assets/img/techo-15.png',
  },
  {
    id: 'techo-12',
    name: 'Ladrillo de Techo 12 (8 Huecos)',
    category: 'techos',
    categoryLabel: 'Techos',
    dimensions: '30 × 30 × 12 cm',
    weight: '6.8 kg',
    unitsPerM2: 8.33,
    unitsPerM2Label: '8.33 und/m²',
    usage:
      'Losas aligeradas de 17 cm de espesor en viviendas unifamiliares y techos de luces moderadas.',
    image: 'assets/img/techo-12.png',
  },
  {
    id: 'caravista-pastelero',
    name: 'Caravista / Pasteleros',
    category: 'acabados',
    categoryLabel: 'Acabados',
    dimensions: '24 × 12 × 6 / 24 × 24 × 3 cm',
    weight: '2.2 kg',
    unitsPerM2: 16,
    unitsPerM2Label: '16 – 52 und/m²',
    usage:
      'Acabados arquitectónicos expuestos en fachadas (Caravista) y aislamiento térmico en azoteas (Pastelero).',
    image: 'assets/img/caravista.png',
  },
];

/**
 * Opciones específicas para la calculadora (permite elegir Pastelero o Caravista con precisión)
 */
const CALCULATOR_OPTIONS = [
  {
    id: 'king-kong-18',
    label: 'King Kong 18 Huecos (Muro portante)',
    usageTag: 'Muro portante',
    unitsPerM2: 39,
    note: 'Rendimiento referencial en soga: 39 und/m² (junta 1.5 cm).',
  },
  {
    id: 'pandereta',
    label: 'Pandereta Lisa / Acanalada (Tabiquería)',
    usageTag: 'Tabiquería',
    unitsPerM2: 40,
    note: 'Rendimiento referencial en soga: 40 und/m².',
  },
  {
    id: 'techo-15',
    label: 'Ladrillo de Techo 15 — 8 Huecos (Losa 20 cm)',
    usageTag: 'Losa aligerada',
    unitsPerM2: 8.33,
    note: 'Rendimiento estándar en losa aligerada: 8.33 und/m².',
  },
  {
    id: 'techo-12',
    label: 'Ladrillo de Techo 12 — 8 Huecos (Losa 17 cm)',
    usageTag: 'Losa aligerada',
    unitsPerM2: 8.33,
    note: 'Rendimiento estándar en losa aligerada: 8.33 und/m².',
  },
  {
    id: 'pastelero',
    label: 'Ladrillo Pastelero (Azoteas y techos)',
    usageTag: 'Azoteas',
    unitsPerM2: 16,
    note: 'Rendimiento referencial en cobertura de azotea: 16 und/m².',
  },
  {
    id: 'caravista',
    label: 'Ladrillo Caravista (Fachadas y acabados)',
    usageTag: 'Acabados',
    unitsPerM2: 52,
    note: 'Rendimiento referencial en muro caravista: 52 und/m².',
  },
];

/**
 * ============================================================================
 * UTILIDADES
 * ============================================================================
 */
function buildWhatsAppUrl(message) {
  const cleanNumber = CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

function formatNumberPE(value, decimals = 0) {
  return new Intl.NumberFormat('es-PE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Genera un SVG industrial de respaldo elegante si una imagen externa no carga
 */
function createBrickFallbackSvg(title = 'Arcilla Cocida') {
  const safeTitle = String(title).replace(/[<>&"]/g, '');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <pattern id="bricks" width="120" height="60" patternUnits="userSpaceOnUse">
          <rect width="120" height="60" fill="#1E293B"/>
          <rect x="2" y="2" width="56" height="26" rx="2" fill="#9A3412"/>
          <rect x="62" y="2" width="56" height="26" rx="2" fill="#C2410C"/>
          <rect x="-28" y="32" width="56" height="26" rx="2" fill="#C2410C"/>
          <rect x="32" y="32" width="56" height="26" rx="2" fill="#B45309"/>
          <rect x="92" y="32" width="56" height="26" rx="2" fill="#9A3412"/>
        </pattern>
      </defs>
      <rect width="800" height="500" fill="url(#bricks)"/>
      <rect width="800" height="500" fill="rgba(15, 23, 42, 0.58)"/>
      <text x="400" y="255" text-anchor="middle" fill="#F8FAFC"
            font-family="Montserrat, Arial, sans-serif" font-size="30" font-weight="800">
        ${safeTitle}
      </text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function attachImageFallbacks(scope = document) {
  scope.querySelectorAll('img').forEach((img) => {
    img.addEventListener(
      'error',
      () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = 'true';
        const label = img.alt || CONFIG.companyName;
        img.src = createBrickFallbackSvg(label);
      },
      { once: true }
    );
  });
}

/**
 * ============================================================================
 * INICIALIZACIÓN DE CONFIGURACIÓN EN EL DOM
 * ============================================================================
 */
function applyBusinessConfig() {
  // Actualizar textos editables
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.dataset.config;
    if (CONFIG[key]) {
      el.textContent = CONFIG[key];
    }
  });

  // Título de pestaña
  document.title = `${CONFIG.companyName} | Venta de Ladrillos Directo de Planta en ${CONFIG.location}`;

  // Enlaces telefónicos
  document.querySelectorAll('[data-tel-link]').forEach((link) => {
    link.setAttribute('href', `tel:${CONFIG.phoneTel}`);
  });

  // Enlaces generales de WhatsApp
  document.querySelectorAll('[data-wa-general]').forEach((link) => {
    const baseMsg =
      link.dataset.waGeneral ||
      `Hola ${CONFIG.whatsappGreetingName}, quiero consultar precio y stock del día para ladrillos por millar.`;
    link.setAttribute('href', buildWhatsAppUrl(baseMsg));
  });

  // Mapa de planta
  const mapIframe = document.getElementById('plantMapIframe');
  const mapLink = document.getElementById('plantMapExternalLink');
  if (mapIframe && CONFIG.mapEmbedUrl) mapIframe.src = CONFIG.mapEmbedUrl;
  if (mapLink && CONFIG.mapExternalUrl) mapLink.href = CONFIG.mapExternalUrl;

  // Año actual en footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/**
 * ============================================================================
 * CATÁLOGO DE PRODUCTOS Y FILTROS
 * ============================================================================
 */
function renderCatalog(filter = 'todos') {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  const filtered =
    filter === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === filter);

  grid.innerHTML = filtered
    .map((product) => {
      const waMessage = `Hola ${CONFIG.whatsappGreetingName}, quiero consultar precio y stock del día para: *${product.name}* (${product.dimensions}).`;
      const waUrl = buildWhatsAppUrl(waMessage);

      return `
        <article class="product-card" data-category="${product.category}">
          <div class="product-card__media">
            <img
              src="${product.image}"
              alt="${product.name}"
              class="product-card__img"
              loading="lazy"
            />
            <span class="product-card__category">${product.categoryLabel}</span>
            <span class="product-card__stock">Consultar stock del día</span>
          </div>

          <div class="product-card__body">
            <h3 class="product-card__title">${product.name}</h3>
            <p class="product-card__use">${product.usage}</p>

            <div class="specs-grid" aria-label="Ficha técnica">
              <div class="spec-item">
                <span class="spec-item__label">Medidas</span>
                <span class="spec-item__value">${product.dimensions}</span>
              </div>
              <div class="spec-item">
                <span class="spec-item__label">Peso aprox.</span>
                <span class="spec-item__value">${product.weight}</span>
              </div>
              <div class="spec-item">
                <span class="spec-item__label">Rendimiento</span>
                <span class="spec-item__value">${product.unitsPerM2Label}</span>
              </div>
            </div>

            <div class="product-card__footer">
              <a
                href="${waUrl}"
                class="btn btn--whatsapp btn--md btn--block"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i data-lucide="message-circle"></i>
                <span>Cotizar por WhatsApp</span>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  attachImageFallbacks(grid);
  refreshIcons();
}

function initCatalogFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderCatalog(btn.dataset.filter);
    });
  });
}

/**
 * ============================================================================
 * CALCULADORA RÁPIDA DE LADRILLOS
 * ============================================================================
 */
function initCalculator() {
  const selectEl = document.getElementById('calcBrickType');
  const areaInput = document.getElementById('calcArea');
  const hintEl = document.getElementById('calcBrickHint');
  const usageTagEl = document.getElementById('calcUsageTag');
  const resTotalEl = document.getElementById('resTotalUnits');
  const resMillaresEl = document.getElementById('resMillares');
  const resBaseEl = document.getElementById('resBaseUnits');
  const resWasteEl = document.getElementById('resWasteUnits');
  const waBtn = document.getElementById('calcWhatsappBtn');
  const presetChips = document.querySelectorAll('.preset-chip');

  if (!selectEl || !areaInput) return;

  // Poblar opciones del selector
  selectEl.innerHTML = CALCULATOR_OPTIONS.map(
    (opt) => `<option value="${opt.id}">${opt.label}</option>`
  ).join('');

  function updateCalculation() {
    const selected =
      CALCULATOR_OPTIONS.find((opt) => opt.id === selectEl.value) ||
      CALCULATOR_OPTIONS[0];
    const rawArea = parseFloat(areaInput.value);
    const area = Number.isFinite(rawArea) && rawArea > 0 ? rawArea : 0;

    const baseUnits = Math.ceil(area * selected.unitsPerM2);
    const wasteUnits = Math.ceil(baseUnits * CONFIG.wasteFactor);
    const totalUnits = baseUnits + wasteUnits;
    const millares = totalUnits / 1000;

    hintEl.textContent = selected.note;
    usageTagEl.textContent = selected.usageTag;

    resTotalEl.textContent = formatNumberPE(totalUnits, 0);
    resMillaresEl.textContent = formatNumberPE(millares, 2);
    resBaseEl.textContent = formatNumberPE(baseUnits, 0);
    resWasteEl.textContent = formatNumberPE(wasteUnits, 0);

    // Sincronizar estado visual de chips rápidos
    presetChips.forEach((chip) => {
      chip.classList.toggle('is-selected', Number(chip.dataset.area) === area);
    });

    // Construir mensaje exacto para WhatsApp
    const waText =
      area > 0
        ? [
          `Hola ${CONFIG.whatsappGreetingName}, realicé este cálculo en su web y quiero consultar precio y stock del día para:`,
          `• Producto: *${selected.label}*`,
          `• Área estimada: *${formatNumberPE(area, area % 1 === 0 ? 0 : 1)} m²*`,
          `• Cantidad total (inc. 5% desperdicio): *${formatNumberPE(totalUnits)} ladrillos*`,
          `• Equivalente aprox.: *${formatNumberPE(millares, 2)} millares*`,
          `¿Podrían confirmarme disponibilidad de lote y precio directo de planta en ${CONFIG.location}?`,
        ].join('\n')
        : `Hola ${CONFIG.whatsappGreetingName}, quiero consultar precio y stock del día para ${selected.label} por millar.`;

    waBtn.href = buildWhatsAppUrl(waText);
  }

  selectEl.addEventListener('change', updateCalculation);
  areaInput.addEventListener('input', updateCalculation);

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      areaInput.value = chip.dataset.area;
      updateCalculation();
    });
  });

  // Cálculo inicial
  updateCalculation();
}

/**
 * ============================================================================
 * NAVEGACIÓN MÓVIL Y EFECTO SCROLL
 * ============================================================================
 */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const toggleBtn = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sombra al hacer scroll
  window.addEventListener(
    'scroll',
    () => {
      if (navbar) {
        navbar.classList.toggle('is-scrolled', window.scrollY > 12);
      }
    },
    { passive: true }
  );

  // Menú móvil
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/**
 * ============================================================================
 * ICONOS LUCIDE
 * ============================================================================
 */
function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/**
 * ============================================================================
 * CARRUSEL AUTOMÁTICO DEL HERO (EFECTO KEN BURNS)
 * ============================================================================
 */
function initHeroCarousel() {
  const slides = document.querySelectorAll('#heroCarousel .hero__slide');
  const indicators = document.querySelectorAll('#heroIndicators .hero__indicator');
  if (slides.length <= 1) return;

  const SLIDE_INTERVAL_MS = 4500;
  let currentIndex = 0;
  let timerId = null;

  function goToSlide(nextIndex) {
    const targetIndex = (nextIndex + slides.length) % slides.length;
    if (targetIndex === currentIndex) return;

    slides[currentIndex].classList.remove('is-active');
    if (indicators[currentIndex]) {
      indicators[currentIndex].classList.remove('is-active');
      indicators[currentIndex].setAttribute('aria-selected', 'false');
    }

    currentIndex = targetIndex;

    const nextSlide = slides[currentIndex];
    const nextImg = nextSlide.querySelector('.hero__img');
    // Reinicia la animación Ken Burns para que arranque desde scale(1)
    if (nextImg) {
      nextImg.style.animation = 'none';
      void nextImg.offsetWidth;
      nextImg.style.animation = '';
    }
    nextSlide.classList.add('is-active');

    if (indicators[currentIndex]) {
      indicators[currentIndex].classList.add('is-active');
      indicators[currentIndex].setAttribute('aria-selected', 'true');
    }
  }

  function startAutoplay() {
    stopAutoplay();
    timerId = window.setInterval(() => {
      goToSlide(currentIndex + 1);
    }, SLIDE_INTERVAL_MS);
  }

  function stopAutoplay() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  indicators.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.slide);
      if (Number.isInteger(idx)) {
        goToSlide(idx);
        startAutoplay();
      }
    });
  });

  startAutoplay();
}

/**
 * ============================================================================
 * ARRANQUE
 * ============================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  applyBusinessConfig();
  attachImageFallbacks();
  initHeroCarousel();
  renderCatalog('todos');
  initCatalogFilters();
  initCalculator();
  initNavigation();
  refreshIcons();
});
