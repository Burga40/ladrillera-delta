/**
 * ============================================================================
 * CONFIGURACIÓN COMERCIAL CENTRALIZADA — INDUSTRIA LADRILLERA DELTA S.A.C.
 * Modifica estos valores para actualizar teléfonos, WhatsApp y dirección
 * automáticamente en toda la página web.
 * ============================================================================
 */
const CONFIG = {
  companyName: 'Industria Ladrillera Delta S.A.C.',
  brandShortName: 'LADRILLERA DELTA',
  brandSubtitle: 'S.A.C. // RIOJA — PERÚ',
  whatsappGreetingName: 'Ladrillera Delta',
  location: 'Rioja, San Martín',
  whatsappNumber: '51999999999', // Código de país (51 Perú) + celular sin "+" ni espacios
  phoneTel: '+51999999999',
  phoneDisplay: '+51 999 999 999',
  landlineDisplay: '(042) 555-0190',
  email: 'Industrialadrilleradelta@gmail.com',
  address: 'Jr. Miguel Grau Nro. S/N, Cas. Las Delicias, Rioja 22825, San Martín (XQHJ+6F)',
  scheduleWeekdays: 'Lunes a Viernes: 7:00 a.m. – 5:30 p.m.',
  scheduleSaturday: 'Sábados: 7:00 a.m. – 1:30 p.m.',
  wasteFactor: 0.05, // 5% de merma técnica por cortes y roturas en obra
  mapEmbedUrl:
    'https://www.google.com/maps?q=XQHJ%2B6F,+Rioja+22825,+Peru&output=embed&z=17',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=XQHJ%2B6F,+Rioja+22825,+Peru',
};

/**
 * ============================================================================
 * ILUSTRACIONES VECTORIALES ISOMÉTRICAS 3D (SVG DE PRECISIÓN)
 * Geometría exacta de huecos, estrías y proporciones para cada ladrillo peruano
 * ============================================================================
 */
const BRICK_SVGS = {
  'king-kong-18': () => {
    // 18 perforaciones circulares verticales en 3 filas × 6 columnas proyectadas en isometría
    const holes = [];
    const originX = 116;
    const originY = 128;
    const colStepX = 24;
    const colStepY = 13.8;
    const rowStepX = 34;
    const rowStepY = -19.6;

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        const cx = (originX + c * colStepX + r * rowStepX).toFixed(1);
        const cy = (originY + c * colStepY + r * rowStepY).toFixed(1);
        holes.push(
          `<ellipse cx="${cx}" cy="${cy}" rx="7.2" ry="4.2" fill="#230802" stroke="#6E1C06" stroke-width="0.9" />`
        );
      }
    }

    return `
      <svg viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano isométrico King Kong 18 Huecos">
        <!-- Cotas técnicas -->
        <g stroke="rgba(243,239,234,0.45)" stroke-width="1" stroke-dasharray="3 3">
          <line x1="72" y1="210" x2="254" y2="306" />
          <line x1="398" y1="224" x2="254" y2="306" />
          <line x1="56" y1="138" x2="56" y2="206" />
        </g>
        <text x="20" y="176" fill="#FF8C63" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700">9 CM</text>
        <text x="112" y="272" fill="#F3EFEA" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">24 CM</text>
        <text x="336" y="256" fill="#F3EFEA" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">13 CM</text>

        <!-- Cuerpo isométrico (24 × 13 × 9 cm) -->
        <polygon points="74,138 254,242 254,292 74,188" fill="#A9300B" stroke="#141413" stroke-width="1.8" />
        <polygon points="254,242 396,160 396,210 254,292" fill="#731E06" stroke="#141413" stroke-width="1.8" />
        <polygon points="74,138 216,56 396,160 254,242" fill="#DF5020" stroke="#141413" stroke-width="1.8" />
        <polyline points="77,138 216,58 393,160" fill="none" stroke="rgba(255,226,204,0.5)" stroke-width="1.2" />

        <!-- 18 Perforaciones verticales exactas -->
        ${holes.join('')}
      </svg>
    `;
  },

  pandereta: () => {
    // 6 huecos horizontales rectangulares (2 filas × 3 columnas) en la cara frontal + estrías laterales
    const grooves = [];
    for (let i = 0; i < 6; i++) {
      const yOffset = i * 9.5;
      grooves.push(
        `<line x1="80" y1="${146 + yOffset}" x2="250" y2="${244 + yOffset}" stroke="#6B1B05" stroke-width="2" />`,
        `<line x1="80" y1="${147.8 + yOffset}" x2="250" y2="${245.8 + yOffset}" stroke="rgba(255,204,176,0.28)" stroke-width="1" />`
      );
    }

    // 6 túneles horizontales en la cara derecha (2 filas × 3 columnas en perspectiva isométrica)
    const tunnels = [];
    const basePts = [
      { dx: 14, dy: -8 },
      { dx: 54, dy: -31 },
      { dx: 94, dy: -54 },
    ];
    const rowOffsets = [10, 38];
    rowOffsets.forEach((ry) => {
      basePts.forEach(({ dx, dy }) => {
        const x0 = 256 + dx;
        const y0 = 228 + dy + ry;
        const x1 = x0 + 30;
        const y1 = y0 - 17.3;
        tunnels.push(
          `<polygon points="${x0},${y0} ${x1},${y1} ${x1},${y1 + 20} ${x0},${y0 + 20}" fill="#230802" stroke="#4D1204" stroke-width="1" />`,
          `<line x1="${x0 + 2}" y1="${y0 + 18}" x2="${x1 - 2}" y2="${y1 + 18}" stroke="#6B1E08" stroke-width="1.2" />`
        );
      });
    });

    return `
      <svg viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano isométrico Pandereta Lisa y Acanalada">
        <text x="18" y="176" fill="#FF8C63" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700">9 CM</text>
        <text x="108" y="274" fill="#F3EFEA" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">23 CM // ACANALADA</text>
        <text x="336" y="256" fill="#F3EFEA" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">11 CM // 6 HUECOS</text>

        <!-- Cuerpo isométrico (23 × 11 × 9 cm) -->
        <polygon points="78,136 254,238 254,296 78,194" fill="#B1340D" stroke="#141413" stroke-width="1.8" />
        <polygon points="254,238 394,158 394,216 254,296" fill="#772007" stroke="#141413" stroke-width="1.8" />
        <polygon points="78,136 218,56 394,158 254,238" fill="#E05222" stroke="#141413" stroke-width="1.8" />
        <polyline points="81,136 218,58 391,158" fill="none" stroke="rgba(255,226,204,0.48)" stroke-width="1.2" />

        <!-- Estrías de agarre en cara lateral -->
        ${grooves.join('')}
        <!-- 6 Huecos horizontales -->
        ${tunnels.join('')}
      </svg>
    `;
  },

  'techo-15': () => {
    // Bloque cuadrado alto (30 × 30 × 15 cm) con 8 huecos horizontales grandes (2 filas × 4 columnas) + estrías superiores
    const topGrooves = [];
    for (let i = 1; i <= 7; i++) {
      const t = i / 8;
      const sx = 66 + t * 164;
      const sy = 122 - t * 82;
      const ex = 230 + t * 164;
      const ey = 204 - t * 82;
      topGrooves.push(
        `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#9D2D0B" stroke-width="1.6" />`
      );
    }

    const cavities = [];
    const cols = 4;
    const rows = 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x0 = 240 + c * 37;
        const y0 = 206 - c * 18.5 + r * 40;
        const x1 = x0 + 29;
        const y1 = y0 - 14.5;
        cavities.push(
          `<polygon points="${x0},${y0} ${x1},${y1} ${x1},${y1 + 31} ${x0},${y0 + 31}" fill="#210702" stroke="#4D1204" stroke-width="1.1" />`,
          `<line x1="${x0 + 2}" y1="${y0 + 29}" x2="${x1 - 2}" y2="${y1 + 29}" stroke="#7B2208" stroke-width="1.4" />`
        );
      }
    }

    return `
      <svg viewBox="0 0 460 315" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano isométrico Ladrillo de Techo 15 (8 Huecos)">
        <text x="12" y="176" fill="#FF8C63" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700">15 CM</text>
        <text x="92" y="286" fill="#F3EFEA" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">30 CM</text>
        <text x="334" y="268" fill="#F3EFEA" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">30 CM // 8 HUECOS</text>

        <!-- Cuerpo isométrico alto (30 × 30 × 15 cm) -->
        <polygon points="66,122 230,204 230,294 66,212" fill="#AB310C" stroke="#141413" stroke-width="1.8" />
        <polygon points="230,204 394,122 394,212 230,294" fill="#731E06" stroke="#141413" stroke-width="1.8" />
        <polygon points="66,122 230,40 394,122 230,204" fill="#DF5122" stroke="#141413" stroke-width="1.8" />
        <polyline points="69,122 230,42 391,122" fill="none" stroke="rgba(255,226,204,0.48)" stroke-width="1.2" />

        <!-- Estrías superiores -->
        ${topGrooves.join('')}
        <!-- 8 Cavidades horizontales grandes -->
        ${cavities.join('')}
      </svg>
    `;
  },

  'techo-12': () => {
    // Bloque cuadrado más delgado (30 × 30 × 12 cm) con 8 huecos horizontales + estrías superiores
    const topGrooves = [];
    for (let i = 1; i <= 7; i++) {
      const t = i / 8;
      const sx = 66 + t * 164;
      const sy = 138 - t * 82;
      const ex = 230 + t * 164;
      const ey = 220 - t * 82;
      topGrooves.push(
        `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#9D2D0B" stroke-width="1.6" />`
      );
    }

    const cavities = [];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const x0 = 240 + c * 37;
        const y0 = 222 - c * 18.5 + r * 31;
        const x1 = x0 + 29;
        const y1 = y0 - 14.5;
        cavities.push(
          `<polygon points="${x0},${y0} ${x1},${y1} ${x1},${y1 + 22} ${x0},${y0 + 22}" fill="#210702" stroke="#4D1204" stroke-width="1.1" />`,
          `<line x1="${x0 + 2}" y1="${y0 + 20}" x2="${x1 - 2}" y2="${y1 + 20}" stroke="#7B2208" stroke-width="1.3" />`
        );
      }
    }

    return `
      <svg viewBox="0 0 460 315" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano isométrico Ladrillo de Techo 12 (8 Huecos)">
        <text x="12" y="182" fill="#FF8C63" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700">12 CM</text>
        <text x="92" y="284" fill="#F3EFEA" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">30 CM // PERFIL BAJO</text>
        <text x="334" y="266" fill="#F3EFEA" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">30 CM // 8 HUECOS</text>

        <!-- Cuerpo isométrico perfil 12 cm -->
        <polygon points="66,138 230,220 230,288 66,206" fill="#AB310C" stroke="#141413" stroke-width="1.8" />
        <polygon points="230,220 394,138 394,206 230,288" fill="#731E06" stroke="#141413" stroke-width="1.8" />
        <polygon points="66,138 230,56 394,138 230,220" fill="#DF5122" stroke="#141413" stroke-width="1.8" />
        <polyline points="69,138 230,58 391,138" fill="none" stroke="rgba(255,226,204,0.48)" stroke-width="1.2" />

        <!-- Estrías superiores -->
        ${topGrooves.join('')}
        <!-- 8 Cavidades horizontales -->
        ${cavities.join('')}
      </svg>
    `;
  },

  'caravista-pastelero': () => `
    <svg viewBox="0 0 460 310" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano isométrico Ladrillo Caravista y Pastelero">
      <text x="20" y="246" fill="#FF8C63" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700">CARAVISTA 6 CM</text>
      <text x="286" y="76" fill="#F3EFEA" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">PASTELERO 24×24×3 CM</text>

      <!-- Ladrillo Caravista base (liso, bordes rectos) -->
      <g transform="translate(0, 48)">
        <polygon points="84,158 250,242 250,278 84,194" fill="#A62F0B" stroke="#141413" stroke-width="1.7" />
        <polygon points="250,242 384,174 384,210 250,278" fill="#721D05" stroke="#141413" stroke-width="1.7" />
        <polygon points="84,158 218,90 384,174 250,242" fill="#D84A1B" stroke="#141413" stroke-width="1.7" />
      </g>

      <!-- Segundo ladrillo Caravista apilado limpio -->
      <g transform="translate(0, 12)">
        <polygon points="84,158 250,242 250,278 84,194" fill="#B6360D" stroke="#141413" stroke-width="1.7" />
        <polygon points="250,242 384,174 384,210 250,278" fill="#7B2006" stroke="#141413" stroke-width="1.7" />
        <polygon points="84,158 218,90 384,174 250,242" fill="#E35524" stroke="#141413" stroke-width="1.7" />
        <polyline points="88,158 218,92 380,174" fill="none" stroke="rgba(255,230,210,0.55)" stroke-width="1.2" />
      </g>

      <!-- Placa Pastelero superior (cuadrada delgada de acabado uniforme) -->
      <g transform="translate(12, -32)">
        <polygon points="94,148 232,216 232,236 94,168" fill="#B7370E" stroke="#141413" stroke-width="1.7" />
        <polygon points="232,216 370,148 370,168 232,236" fill="#7B2106" stroke="#141413" stroke-width="1.7" />
        <polygon points="94,148 232,80 370,148 232,216" fill="#E95E2C" stroke="#141413" stroke-width="1.7" />
        <polyline points="98,148 232,82 366,148" fill="none" stroke="rgba(255,235,218,0.65)" stroke-width="1.3" />
      </g>
    </svg>
  `,
};

/**
 * ============================================================================
 * CATÁLOGO TÉCNICO DE PRODUCTOS (MERCADO PERUANO)
 * ============================================================================
 */
const PRODUCTS = [
  {
    num: '01',
    id: 'king-kong-18',
    calcId: 'king-kong-18',
    name: 'King Kong 18 Huecos',
    category: 'muros-portantes',
    categoryLabel: 'Muros Portantes',
    dimensions: '24 × 13 × 9 cm',
    weight: '3.0 kg',
    yieldLabel: '39 und/m²',
    description:
      'Unidad estructural perforada para muros portantes antisísmicos, edificaciones multifamiliares y cercos perimétricos de alta resistencia.',
  },
  {
    num: '02',
    id: 'pandereta',
    calcId: 'pandereta',
    name: 'Pandereta Lisa / Acanalada',
    category: 'tabiqueria',
    categoryLabel: 'Tabiquería',
    dimensions: '23 × 11 × 9 cm',
    weight: '2.1 kg',
    yieldLabel: '40 und/m²',
    description:
      'Bloque liviano de 6 huecos horizontales con estrías de agarre superior para muros divisorios, tabiquería interior y tarrajeo uniforme.',
  },
  {
    num: '03',
    id: 'techo-15',
    calcId: 'techo-15',
    name: 'Ladrillo de Techo 15 (8 Huecos)',
    category: 'techos',
    categoryLabel: 'Techos',
    dimensions: '30 × 30 × 15 cm',
    weight: '7.8 kg',
    yieldLabel: '8.33 und/m²',
    description:
      'Bloque aligerado de 15 cm de altura para losas de 20 cm en proyectos residenciales y comerciales de grandes luces.',
  },
  {
    num: '04',
    id: 'techo-12',
    calcId: 'techo-12',
    name: 'Ladrillo de Techo 12 (8 Huecos)',
    category: 'techos',
    categoryLabel: 'Techos',
    dimensions: '30 × 30 × 12 cm',
    weight: '6.8 kg',
    yieldLabel: '8.33 und/m²',
    description:
      'Bloque aligerado de perfil reducido (12 cm) diseñado para losas de 17 cm en viviendas unifamiliares y techos livianos.',
  },
  {
    num: '05',
    id: 'caravista-pastelero',
    calcId: 'pastelero',
    name: 'Caravista / Pastelero',
    category: 'acabados',
    categoryLabel: 'Acabados',
    dimensions: '24×12×6 / 24×24×3 cm',
    weight: '2.2 kg',
    yieldLabel: '16 – 52 und/m²',
    description:
      'Acabado liso de aristas rectas para fachadas arquitectónicas expuestas (Caravista) y cobertura térmica de azoteas (Pastelero).',
  },
];

const CALCULATOR_OPTIONS = [
  {
    id: 'king-kong-18',
    label: '01 // King Kong 18 Huecos (Muro portante)',
    usageLabel: 'MURO PORTANTE',
    unitsPerM2: 39,
  },
  {
    id: 'pandereta',
    label: '02 // Pandereta Lisa / Acanalada (Tabiquería)',
    usageLabel: 'TABIQUERÍA',
    unitsPerM2: 40,
  },
  {
    id: 'techo-15',
    label: '03 // Ladrillo de Techo 15 — 8 Huecos (Losa 20 cm)',
    usageLabel: 'LOSA ALIGERADA 20 CM',
    unitsPerM2: 8.33,
  },
  {
    id: 'techo-12',
    label: '04 // Ladrillo de Techo 12 — 8 Huecos (Losa 17 cm)',
    usageLabel: 'LOSA ALIGERADA 17 CM',
    unitsPerM2: 8.33,
  },
  {
    id: 'pastelero',
    label: '05A // Ladrillo Pastelero (Cobertura de azotea)',
    usageLabel: 'AZOTEAS Y TECHOS',
    unitsPerM2: 16,
  },
  {
    id: 'caravista',
    label: '05B // Ladrillo Caravista (Fachada expuesta)',
    usageLabel: 'FACHADA CARAVISTA',
    unitsPerM2: 52,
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

function formatPE(value, decimals = 0) {
  return new Intl.NumberFormat('es-PE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/**
 * ============================================================================
 * SINCRONIZAR CONFIGURACIÓN EN EL DOM
 * ============================================================================
 */
function applyBusinessConfig() {
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.dataset.config;
    if (CONFIG[key]) el.textContent = CONFIG[key];
  });

  document.title = `${CONFIG.companyName.toUpperCase()} — Planta de Arcilla | ${CONFIG.location}`;

  document.querySelectorAll('[data-tel-link]').forEach((link) => {
    link.setAttribute('href', `tel:${CONFIG.phoneTel}`);
  });

  document.querySelectorAll('[data-email-link]').forEach((link) => {
    link.setAttribute('href', `mailto:${CONFIG.email}`);
  });

  document.querySelectorAll('[data-wa-general]').forEach((link) => {
    const msg =
      link.dataset.waGeneral ||
      `Hola ${CONFIG.whatsappGreetingName}, quiero consultar precio y stock del día para ladrillos por millar.`;
    link.setAttribute('href', buildWhatsAppUrl(msg));
  });

  const mapIframe = document.getElementById('plantMapIframe');
  if (mapIframe && CONFIG.mapEmbedUrl) mapIframe.src = CONFIG.mapEmbedUrl;
  if (CONFIG.mapExternalUrl) {
    document.querySelectorAll('[data-map-external-link]').forEach((link) => {
      link.href = CONFIG.mapExternalUrl;
    });
  }

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/**
 * ============================================================================
 * HERO PARALLAX ISOMÉTRICO (REACCIONA AL CURSOR)
 * ============================================================================
 */
function initHeroParallax() {
  const stage = document.getElementById('heroStage');
  const layers = document.querySelectorAll('#heroIsoScene .iso-layer');
  if (!stage || !layers.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth || '0.3');
      const moveX = relX * depth * 36;
      const moveY = relY * depth * 28;
      layer.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
    });
  });

  stage.addEventListener('pointerleave', () => {
    layers.forEach((layer) => {
      layer.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

/**
 * ============================================================================
 * CATÁLOGO INTERACTIVO SPLIT-VIEW + VISOR SVG 3D EN VIVO
 * ============================================================================
 */
let activeProductId = PRODUCTS[0].id;

function updateViewer(product) {
  if (!product) return;
  activeProductId = product.id;

  const codeEl = document.getElementById('viewerCode');
  const catEl = document.getElementById('viewerCategory');
  const svgWrap = document.getElementById('viewerSvgWrap');
  const dimBadge = document.getElementById('viewerDimBadge');
  const specDim = document.getElementById('specDimensions');
  const specWeight = document.getElementById('specWeight');
  const specYield = document.getElementById('specYield');
  const titleEl = document.getElementById('viewerTitle');
  const descEl = document.getElementById('viewerDesc');
  const waBtn = document.getElementById('viewerWhatsappBtn');
  const toCalcBtn = document.getElementById('viewerToCalcBtn');

  if (codeEl) codeEl.textContent = `MODELO // ${product.num}`;
  if (catEl) catEl.textContent = product.categoryLabel.toUpperCase();
  if (dimBadge) dimBadge.textContent = product.dimensions.toUpperCase();
  if (specDim) specDim.textContent = product.dimensions;
  if (specWeight) specWeight.textContent = product.weight;
  if (specYield) specYield.textContent = product.yieldLabel;
  if (titleEl) titleEl.textContent = product.name.toUpperCase();
  if (descEl) descEl.textContent = product.description;

  if (svgWrap && BRICK_SVGS[product.id]) {
    svgWrap.innerHTML = BRICK_SVGS[product.id]();
  }

  if (waBtn) {
    const waText = `Hola ${CONFIG.whatsappGreetingName}, quiero consultar precio por millar y stock del día para: *${product.name}* (${product.dimensions}).`;
    waBtn.href = buildWhatsAppUrl(waText);
  }

  if (toCalcBtn) {
    toCalcBtn.dataset.calcId = product.calcId;
  }

  // Sincronizar fila activa
  document.querySelectorAll('.catalog-row').forEach((row) => {
    const isCurrent = row.dataset.id === product.id;
    row.classList.toggle('is-active', isCurrent);
    row.setAttribute('aria-selected', String(isCurrent));
  });
}

function renderCatalogList(filter = 'todos') {
  const listEl = document.getElementById('catalogList');
  if (!listEl) return;

  const filtered =
    filter === 'todos' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  listEl.innerHTML = filtered
    .map(
      (product) => `
      <button
        type="button"
        class="catalog-row ${product.id === activeProductId ? 'is-active' : ''}"
        data-id="${product.id}"
        data-cursor="[ VER FICHA ]"
        role="option"
        aria-selected="${product.id === activeProductId}"
      >
        <span class="catalog-row__num">${product.num}</span>
        <span class="catalog-row__main">
          <span class="catalog-row__name">${product.name}</span>
          <span class="catalog-row__meta">${product.categoryLabel.toUpperCase()} • ${product.dimensions} • ${product.yieldLabel}</span>
        </span>
        <span class="catalog-row__arrow" aria-hidden="true">→</span>
      </button>
    `
    )
    .join('');

  // Asegurar que el producto activo pertenezca al filtro actual
  const activeInFilter = filtered.find((p) => p.id === activeProductId) || filtered[0];
  if (activeInFilter) {
    updateViewer(activeInFilter);
  }

  // Eventos de hover y click
  listEl.querySelectorAll('.catalog-row').forEach((row) => {
    const activate = () => {
      const target = PRODUCTS.find((p) => p.id === row.dataset.id);
      if (target && target.id !== activeProductId) {
        updateViewer(target);
      }
    };
    row.addEventListener('mouseenter', activate);
    row.addEventListener('focus', activate);
    row.addEventListener('click', () => {
      activate();
      if (window.innerWidth <= 1120) {
        document.getElementById('catalogViewer')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  bindContextCursorTargets();
}

function initCatalog() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderCatalogList(tab.dataset.filter);
    });
  });

  // Inclinación 3D sutil del ladrillo SVG al mover el cursor sobre el visor
  const stage = document.getElementById('viewerStage');
  const svgWrap = document.getElementById('viewerSvgWrap');
  if (stage && svgWrap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      svgWrap.style.transform = `translate3d(${(x * 16).toFixed(1)}px, ${(y * 12).toFixed(1)}px, 0) rotate(${(x * 3.5).toFixed(2)}deg)`;
    });
    stage.addEventListener('pointerleave', () => {
      svgWrap.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
    });
  }

  // Botón "Calcular m² con este modelo"
  const toCalcBtn = document.getElementById('viewerToCalcBtn');
  if (toCalcBtn) {
    toCalcBtn.addEventListener('click', () => {
      const calcSelect = document.getElementById('calcBrickSelect');
      if (calcSelect && toCalcBtn.dataset.calcId) {
        calcSelect.value = toCalcBtn.dataset.calcId;
        calcSelect.dispatchEvent(new Event('change'));
      }
      document.getElementById('calculadora')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  renderCatalogList('todos');
}

/**
 * ============================================================================
 * CALCULADORA TÁCTIL DE OBRA + APILAMIENTO PROPORCIONAL EN VIVO
 * ============================================================================
 */
function renderBrickStack(millares) {
  const container = document.getElementById('brickStackVisual');
  const badge = document.getElementById('stackBadge');
  if (!container) return;

  // Escala visual proporcional entre 1 y 45 bloques (máx. 9 hiladas × 5 ladrillos)
  const totalBlocks = Math.max(1, Math.min(45, Math.ceil(millares * 3.2)));
  const perRow = 5;
  const rowsCount = Math.ceil(totalBlocks / perRow);

  const rowsHtml = [];
  let remaining = totalBlocks;

  for (let r = 0; r < rowsCount; r++) {
    const count = Math.min(perRow, remaining);
    remaining -= count;
    const bricks = Array.from({ length: count }, (_, i) => {
      const delay = ((r * perRow + i) * 0.014).toFixed(3);
      return `<span class="stack-brick" style="animation-delay:${delay}s"></span>`;
    }).join('');
    rowsHtml.push(
      `<div class="stack-row ${r % 2 === 1 ? 'stack-row--offset' : ''}">${bricks}</div>`
    );
  }

  container.innerHTML = rowsHtml.join('');

  if (badge) {
    const roundedMillares = Math.max(1, Math.ceil(millares));
    badge.textContent =
      millares <= 0
        ? 'INGRESA ÁREA EN M²'
        : `~${formatPE(millares, 2)} MILLARES (${roundedMillares} ${roundedMillares === 1 ? 'LOTE' : 'LOTES'} REF.)`;
  }
}

function initCalculator() {
  const selectEl = document.getElementById('calcBrickSelect');
  const areaInput = document.getElementById('calcAreaInput');
  const areaSlider = document.getElementById('calcAreaSlider');
  const yieldHint = document.getElementById('calcYieldHint');
  const resTotalEl = document.getElementById('resTotalUnits');
  const resMillaresEl = document.getElementById('resMillares');
  const resBaseEl = document.getElementById('resBaseUnits');
  const resWasteEl = document.getElementById('resWasteUnits');
  const resUsageEl = document.getElementById('resUsageLabel');
  const waBtn = document.getElementById('calcWhatsappBtn');
  const presetBtns = document.querySelectorAll('.preset-btn');

  if (!selectEl || !areaInput || !areaSlider) return;

  selectEl.innerHTML = CALCULATOR_OPTIONS.map(
    (opt) => `<option value="${opt.id}">${opt.label}</option>`
  ).join('');

  function syncSliderVisual(areaValue) {
    const min = Number(areaSlider.min);
    const max = Number(areaSlider.max);
    const clamped = Math.max(min, Math.min(max, areaValue));
    areaSlider.value = String(clamped);
    const pct = ((clamped - min) / (max - min)) * 100;
    areaSlider.style.setProperty('--slider-pct', `${pct.toFixed(1)}%`);
  }

  function updateCalculation(source = 'input') {
    const selected =
      CALCULATOR_OPTIONS.find((opt) => opt.id === selectEl.value) ||
      CALCULATOR_OPTIONS[0];

    let rawArea = source === 'slider' ? parseFloat(areaSlider.value) : parseFloat(areaInput.value);
    const area = Number.isFinite(rawArea) && rawArea > 0 ? rawArea : 0;

    if (source === 'slider') {
      areaInput.value = String(area);
    }
    syncSliderVisual(area);

    const baseUnits = Math.ceil(area * selected.unitsPerM2);
    const wasteUnits = Math.ceil(baseUnits * CONFIG.wasteFactor);
    const totalUnits = baseUnits + wasteUnits;
    const millares = totalUnits / 1000;

    yieldHint.textContent = `${selected.unitsPerM2} UND / M²`;
    resTotalEl.textContent = formatPE(totalUnits, 0);
    resMillaresEl.textContent = formatPE(millares, 2);
    resBaseEl.textContent = formatPE(baseUnits, 0);
    resWasteEl.textContent = formatPE(wasteUnits, 0);
    resUsageEl.textContent = selected.usageLabel;

    presetBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.area) === area);
    });

    renderBrickStack(millares);

    const waText =
      area > 0
        ? [
            `Hola ${CONFIG.whatsappGreetingName}, realicé este cálculo en su web y quiero consultar precio y stock del día para:`,
            `• Producto: *${selected.label.replace(/^\d+[AB]?\s*\/\/\s*/, '')}*`,
            `• Área estimada: *${formatPE(area, area % 1 === 0 ? 0 : 1)} m²*`,
            `• Cantidad total (inc. 5% merma): *${formatPE(totalUnits)} ladrillos*`,
            `• Equivalente aprox.: *${formatPE(millares, 2)} millares*`,
            `¿Podrían confirmarme disponibilidad de lote y precio directo de planta en ${CONFIG.location}?`,
          ].join('\n')
        : `Hola ${CONFIG.whatsappGreetingName}, deseo asesoría para calcular y cotizar ladrillos por millar en ${CONFIG.location}.`;

    waBtn.href = buildWhatsAppUrl(waText);
  }

  selectEl.addEventListener('change', () => updateCalculation('input'));
  areaInput.addEventListener('input', () => updateCalculation('input'));
  areaSlider.addEventListener('input', () => updateCalculation('slider'));

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      areaInput.value = btn.dataset.area;
      updateCalculation('input');
    });
  });

  updateCalculation('input');
}

/**
 * ============================================================================
 * MICROINTERACCIONES: BOTONES MAGNÉTICOS Y CURSOR CONTEXTUAL
 * ============================================================================
 */
function initMagneticButtons() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.js-magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate3d(${(relX * 0.16).toFixed(1)}px, ${(relY * 0.2).toFixed(1)}px, 0)`;
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

let contextCursorBound = false;
function bindContextCursorTargets() {
  const cursorEl = document.getElementById('contextCursor');
  const textEl = document.getElementById('contextCursorText');
  if (!cursorEl || !textEl) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  if (!contextCursorBound) {
    contextCursorBound = true;
    window.addEventListener(
      'pointermove',
      (e) => {
        cursorEl.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY + 16}px, 0)`;
      },
      { passive: true }
    );
  }

  document.querySelectorAll('[data-cursor]').forEach((target) => {
    if (target.dataset.cursorBound) return;
    target.dataset.cursorBound = 'true';

    target.addEventListener('pointerenter', () => {
      textEl.textContent = target.dataset.cursor;
      cursorEl.classList.add('is-visible');
    });

    target.addEventListener('pointerleave', () => {
      cursorEl.classList.remove('is-visible');
    });
  });
}

/**
 * ============================================================================
 * NAVEGACIÓN MÓVIL
 * ============================================================================
 */
function initNavigation() {
  const toggleBtn = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * ============================================================================
 * ARRANQUE
 * ============================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  applyBusinessConfig();
  initHeroParallax();
  initCatalog();
  initCalculator();
  initMagneticButtons();
  bindContextCursorTargets();
  initNavigation();
  refreshIcons();
});
