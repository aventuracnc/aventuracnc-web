/**
 * AventuraCNC - Lógica principal de la aplicación
 * Configura aquí tus enlaces reales antes de publicar en GitHub Pages.
 */
const SITE_CONFIG = {
  whatsappNumber: '584128799308',
  youtubeUrl: 'https://www.youtube.com/@AventuraCNC',
  instagramUrl: 'https://www.instagram.com/AventuraCNC/',
  email: 'info@aventuracnc.com',
  catalogPath: 'data/productos.json'
};

const DELIVERY_NOTICES = {
  fisico: 'Tiempo de entrega sujeto a cantidad y disponibilidad',
  digital: 'Entrega digital inmediata tras confirmar pago'
};

const FALLBACK_IMAGE =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420">' +
      '<rect width="600" height="420" fill="#F1F5F9"/>' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
      'fill="#64748B" font-family="sans-serif" font-size="18" font-weight="600">' +
      'Vista previa no disponible</text></svg>'
  );

function isConfigured(value) {
  return typeof value === 'string' && value.trim() !== '' && !value.includes('[TU_');
}

function buildWhatsappUrl(message) {
  const cleanNumber = isConfigured(SITE_CONFIG.whatsappNumber)
    ? SITE_CONFIG.whatsappNumber.replace(/\D/g, '')
    : SITE_CONFIG.whatsappNumber;
  const encoded = encodeURIComponent(message || 'Hola AventuraCNC, quiero más información.');
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

function createSvgIcon(type) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('aria-hidden', 'true');

  if (type === 'whatsapp') {
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute(
      'd',
      'M20.52 3.48A11.87 11.87 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.86 11.86 0 0 0 5.75 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44zM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z'
    );
    svg.appendChild(path);
    return svg;
  }

  svg.setAttribute('width', '15');
  svg.setAttribute('height', '15');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');

  const circle = document.createElementNS(ns, 'circle');
  circle.setAttribute('cx', '12');
  circle.setAttribute('cy', '12');
  circle.setAttribute('r', '10');
  svg.appendChild(circle);

  const line = document.createElementNS(ns, 'polyline');
  line.setAttribute('points', type === 'digital' ? '8 12 12 16 16 12' : '12 6 12 12 16 14');
  svg.appendChild(line);

  if (type === 'digital') {
    const stem = document.createElementNS(ns, 'line');
    stem.setAttribute('x1', '12');
    stem.setAttribute('y1', '8');
    stem.setAttribute('x2', '12');
    stem.setAttribute('y2', '16');
    svg.appendChild(stem);
  }

  return svg;
}

function syncConfiguredLinks() {
  if (isConfigured(SITE_CONFIG.youtubeUrl)) {
    document.querySelectorAll('[data-config-link="youtube"]').forEach((el) => {
      el.setAttribute('href', SITE_CONFIG.youtubeUrl);
    });
  }

  if (isConfigured(SITE_CONFIG.instagramUrl)) {
    document.querySelectorAll('[data-config-link="instagram"]').forEach((el) => {
      el.setAttribute('href', SITE_CONFIG.instagramUrl);
    });
  }

  if (isConfigured(SITE_CONFIG.email)) {
    document.querySelectorAll('[data-config-link="email"]').forEach((el) => {
      el.setAttribute('href', `mailto:${SITE_CONFIG.email}`);
    });
    document.querySelectorAll('[data-config-text="email"]').forEach((el) => {
      el.textContent = SITE_CONFIG.email;
    });
  }

  if (isConfigured(SITE_CONFIG.whatsappNumber)) {
    document.querySelectorAll('[data-whatsapp-message]').forEach((el) => {
      const msg = el.getAttribute('data-whatsapp-message') || '';
      el.setAttribute('href', buildWhatsappUrl(msg));
    });
  }
}

function formatPrice(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return `$${value.toFixed(2)}`;
  }
  return value ? String(value) : '';
}

function createProductCard(item) {
  const isDigital = item.tipo === 'digital' || item.categoria === 'Archivos Digitales';
  const card = document.createElement('article');
  card.className = 'product-card';

  // Media con zoom suave y loading="lazy"
  const media = document.createElement('div');
  media.className = 'product-card__media';

  const isPhotoAsset = !isDigital && /\.(webp|png|jpe?g)$/i.test(item.imagen || '');

  const img = document.createElement('img');
  img.className = `product-card__img${isPhotoAsset ? ' product-card__img--photo' : ''}`;
  img.src = item._resolvedImage || item.imagen;
  img.alt = item.nombre;
  img.loading = 'lazy';
  img.addEventListener('error', () => {
    const svgFallback = item.imagen ? item.imagen.replace(/\.(webp|png|jpe?g)$/i, '.svg') : '';
    if (svgFallback && !img.dataset.triedSvg && svgFallback !== item.imagen) {
      img.dataset.triedSvg = '1';
      item._resolvedImage = svgFallback;
      img.src = svgFallback;
      return;
    }
    if (img.src !== FALLBACK_IMAGE) {
      item._resolvedImage = FALLBACK_IMAGE;
      img.src = FALLBACK_IMAGE;
    }
  });

  const badge = document.createElement('span');
  badge.className = `product-card__badge${isDigital ? ' product-card__badge--digital' : ''}`;
  badge.textContent = item.etiqueta || item.categoria;

  media.append(img, badge);
  card.appendChild(media);

  if (Array.isArray(item.galeria) && item.galeria.length > 1) {
    const thumbs = document.createElement('div');
    thumbs.className = 'product-card__thumbs';
    thumbs.setAttribute('aria-label', `Vistas de ${item.nombre}`);

    item.galeria.forEach((src, index) => {
      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      const isActive = (item._resolvedImage || item.imagen) === src || (!item._resolvedImage && index === 0);
      thumbBtn.className = `product-card__thumb-btn${isActive ? ' is-active' : ''}`;
      thumbBtn.setAttribute('aria-label', `Ver foto ${index + 1} de ${item.nombre}`);
      thumbBtn.setAttribute('aria-pressed', String(isActive));

      const thumbImg = document.createElement('img');
      thumbImg.src = src;
      thumbImg.alt = `${item.nombre} - vista ${index + 1}`;
      thumbImg.loading = 'lazy';

      thumbBtn.appendChild(thumbImg);
      thumbBtn.addEventListener('click', () => {
        item._resolvedImage = src;
        img.src = src;
        thumbs.querySelectorAll('.product-card__thumb-btn').forEach((btn) => {
          const current = btn === thumbBtn;
          btn.classList.toggle('is-active', current);
          btn.setAttribute('aria-pressed', String(current));
        });
      });

      thumbs.appendChild(thumbBtn);
    });

    card.appendChild(thumbs);
  }

  // Cuerpo de la tarjeta
  const body = document.createElement('div');
  body.className = 'product-card__body';

  const title = document.createElement('h3');
  title.className = 'product-card__title';
  title.textContent = item.nombre;

  const desc = document.createElement('p');
  desc.className = 'product-card__desc';
  desc.textContent = item.descripcion;

  // Precios (detal y mayor cuando aplica)
  const pricing = document.createElement('div');
  pricing.className = 'product-card__pricing';

  const retailRow = document.createElement('div');
  retailRow.className = 'price-retail';

  const retailLabel = document.createElement('span');
  retailLabel.className = 'price-retail__label';
  retailLabel.textContent = 'Precio al detal';

  const retailValue = document.createElement('span');
  retailValue.className = 'price-retail__value';
  retailValue.textContent = formatPrice(item.precio_detal);

  retailRow.append(retailLabel, retailValue);
  pricing.appendChild(retailRow);

  const hasWholesaleNumber =
    typeof item.precio_mayor === 'number' && Number.isFinite(item.precio_mayor);
  const hasWholesaleObject =
    item.precio_mayor && typeof item.precio_mayor === 'object' && item.precio_mayor.precio;

  if (!isDigital && (hasWholesaleNumber || hasWholesaleObject)) {
    const wholesaleRow = document.createElement('div');
    wholesaleRow.className = 'price-wholesale';

    const wholesaleCondition = hasWholesaleObject
      ? item.precio_mayor.condicion
      : item.minimo_mayor
        ? `A partir de ${item.minimo_mayor} unidades`
        : 'Por volumen';
    const wholesalePrice = hasWholesaleObject
      ? formatPrice(item.precio_mayor.precio)
      : formatPrice(item.precio_mayor);

    const wholesaleTag = document.createElement('span');
    wholesaleTag.className = 'price-wholesale__tag';
    wholesaleTag.textContent = `Al mayor (${wholesaleCondition})`;

    const wholesaleValue = document.createElement('span');
    wholesaleValue.className = 'price-wholesale__value';
    wholesaleValue.textContent = wholesalePrice;

    wholesaleRow.append(wholesaleTag, wholesaleValue);
    pricing.appendChild(wholesaleRow);
  }

  // Aviso discreto de entrega
  const notice = document.createElement('p');
  notice.className = 'product-card__notice';
  notice.appendChild(createSvgIcon(isDigital ? 'digital' : 'fisico'));
  const noticeText = document.createElement('span');
  noticeText.textContent =
    item.nota_entrega || (isDigital ? DELIVERY_NOTICES.digital : DELIVERY_NOTICES.fisico);
  notice.appendChild(noticeText);

  // Botón directo de WhatsApp
  const cta = document.createElement('a');
  cta.className = 'btn btn--whatsapp btn--block';
  cta.href = buildWhatsappUrl(item.mensaje_whatsapp);
  cta.target = '_blank';
  cta.rel = 'noopener noreferrer';
  cta.appendChild(createSvgIcon('whatsapp'));
  cta.appendChild(document.createTextNode('Pedir por WhatsApp'));

  body.append(title, desc, pricing, notice, cta);
  card.appendChild(body);
  return card;
}

function initCatalog() {
  const grid = document.getElementById('catalog-grid');
  const statusEl = document.getElementById('catalog-status');
  const filterButtons = document.querySelectorAll('.filter-btn');

  if (!grid || !statusEl) return;

  let products = [];
  let activeFilter = 'Todos';

  function renderCatalog() {
    const filtered =
      activeFilter === 'Todos'
        ? products
        : products.filter((item) => item.categoria === activeFilter);

    grid.innerHTML = '';

    if (filtered.length === 0) {
      statusEl.className = 'catalog-status';
      statusEl.textContent = 'No hay elementos disponibles en esta categoría.';
      return;
    }

    const fragment = document.createDocumentFragment();
    filtered.forEach((item) => fragment.appendChild(createProductCard(item)));
    grid.appendChild(fragment);

    statusEl.className = 'catalog-status';
    const label = filtered.length === 1 ? '1 elemento mostrado' : `${filtered.length} elementos mostrados`;
    statusEl.textContent =
      activeFilter === 'Todos' ? `${label} en el catálogo` : `${label} en "${activeFilter}"`;
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'Todos';
      filterButtons.forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle('active', isCurrent);
        other.setAttribute('aria-pressed', String(isCurrent));
      });
      renderCatalog();
    });
  });

  fetch(SITE_CONFIG.catalogPath)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      if (!Array.isArray(data)) {
        throw new Error('Formato de catálogo inválido');
      }
      products = data;
      renderCatalog();
    })
    .catch((err) => {
      console.error('Error cargando catálogo:', err);
      statusEl.className = 'catalog-status is-error';
      statusEl.textContent =
        'No se pudo cargar data/productos.json. Si estás abriendo el archivo localmente, usa un servidor local (por ejemplo, Live Server o python -m http.server) o publícalo en GitHub Pages.';
    });
}

function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function setMenuOpen(open) {
    if (!toggleBtn || !navMenu) return;
    navMenu.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
  }

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // Sombra al hacer scroll y resaltado de sección activa
  const trackedTargets = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateScrollState() {
    if (navbar) {
      navbar.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    const scrollPosition = window.scrollY + 130;
    let currentId = '#inicio';

    trackedTargets.forEach((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (scrollPosition >= top) {
        currentId = `#${el.id}`;
      }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      currentId = '#contacto';
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === currentId);
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  syncConfiguredLinks();
  initNavigation();
  initCatalog();
});
