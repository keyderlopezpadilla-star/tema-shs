/* =====================================================================
   AURORA THEME — theme.js  (ES module entry)
   Modules: motion (Lenis + GSAP reveals), aurora-scene (Three.js WebGL bg),
   hero-scene, cart (AJAX drawer), predictive search, product form,
   quantity, accordion, header behaviour, theme toggle, magnetic buttons.
   Heavy libraries load lazily so first paint stays fast.
   ===================================================================== */

const A = window.Aurora || { settings: {}, routes: {}, strings: {} };
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = window.matchMedia('(hover: none)').matches;
const lowPower = (navigator.hardwareConcurrency || 4) <= 4 && isTouch;

/* ---------------- helpers ---------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const on = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts);
const debounce = (fn, wait = 200) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), wait); }; };

function formatMoney(cents) {
  const fmt = A.strings.moneyFormat || '${{amount}}';
  const amount = (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return fmt.replace(/\{\{\s*amount\s*\}\}/, amount).replace(/\{\{\s*amount_no_decimals\s*\}\}/, Math.round(cents / 100));
}

/* =====================================================================
   Smooth scroll (Lenis) + GSAP scroll reveals / parallax / counters
   ===================================================================== */
let lenis = null;
async function initMotion() {
  if (prefersReduced) { revealAllStatic(); return; }

  // Reveal + parallax + counters via IntersectionObserver (works without GSAP too)
  initReveals();
  initCounters();
  initParallax();
  initMarqueeSpeed();

  if (A.settings.smoothScroll && !isTouch) {
    try {
      const { default: Lenis } = await import('lenis');
      lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
      window.AuroraLenis = lenis;
      // Anchor links
      $$('a[href^="#"]').forEach((a) => on(a, 'click', (e) => {
        const id = a.getAttribute('href');
        if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -90 }); }
      }));
    } catch (e) { /* offline / blocked CDN: native scroll is fine */ }
  }
}

function revealAllStatic() { $$('[data-reveal]').forEach((el) => el.classList.add('is-visible')); }

function initReveals() {
  const els = $$('[data-reveal]');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.revealDelay || 0;
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        el.classList.add('is-visible');
        io.unobserve(el);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

function initCounters() {
  const els = $$('[data-counter]');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.counter);
      const dur = 1400; const start = performance.now();
      const decimals = (el.dataset.counter.split('.')[1] || '').length;
      const prefix = el.dataset.prefix || ''; const suffix = el.dataset.suffix || '';
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  els.forEach((el) => io.observe(el));
}

function initParallax() {
  const els = $$('[data-parallax]');
  if (!els.length) return;
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const speed = parseFloat(el.dataset.parallax) || 0.15;
      const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
    ticking = false;
  };
  on(window, 'scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  update();
}

function initMarqueeSpeed() {
  $$('.marquee__track').forEach((t) => {
    if (!t.dataset.speed) return;
    t.style.setProperty('--marquee-dur', `${t.dataset.speed}s`);
  });
}

/* =====================================================================
   Aurora WebGL background  (<aurora-scene>) — animated shader gradient
   ===================================================================== */
class AuroraScene extends HTMLElement {
  connectedCallback() {
    if (!A.settings.webgl || prefersReduced || lowPower) { this.classList.add('aurora-bg--fallback'); return; }
    this.init();
  }
  async init() {
    try {
      const THREE = await import('three');
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#6d5efc';
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      this.appendChild(renderer.domElement);

      const uniforms = {
        u_time: { value: 0 },
        u_res: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
        u_accent: { value: new THREE.Color(accent) },
        u_dark: { value: document.documentElement.getAttribute('data-theme') === 'dark' ? 1 : 0 }
      };
      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: `void main(){ gl_Position = vec4(position,1.0); }`,
        fragmentShader: `
          precision highp float;
          uniform float u_time; uniform vec2 u_res; uniform vec2 u_mouse;
          uniform vec3 u_accent; uniform float u_dark;
          vec3 hash(vec3 p){ p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))); return -1.+2.*fract(sin(p)*43758.5453123); }
          float noise(vec3 p){ vec3 i=floor(p),f=fract(p); vec3 u=f*f*(3.-2.*f);
            return mix(mix(mix(dot(hash(i+vec3(0,0,0)),f-vec3(0,0,0)),dot(hash(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),
                       mix(dot(hash(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(hash(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
                   mix(mix(dot(hash(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(hash(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),
                       mix(dot(hash(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(hash(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z); }
          void main(){
            vec2 uv=gl_FragCoord.xy/u_res.xy; vec2 p=(uv-0.5)*vec2(u_res.x/u_res.y,1.0);
            float t=u_time*0.06;
            float n=noise(vec3(p*1.6+u_mouse*0.3,t));
            n+=0.5*noise(vec3(p*3.0-u_mouse*0.2,t*1.4));
            vec3 c1=u_accent; vec3 c2=vec3(0.13,0.83,0.93); vec3 c3=vec3(0.96,0.45,0.71);
            vec3 col=mix(c1,c2,smoothstep(-0.4,0.5,n));
            col=mix(col,c3,smoothstep(0.1,0.9,n*n));
            float vig=smoothstep(1.2,0.2,length(p));
            vec3 base=u_dark>0.5?vec3(0.03):vec3(0.97);
            col=mix(base,col,0.55*vig);
            gl_FragColor=vec4(col,1.0);
          }`
      });
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

      let mx = 0.5, my = 0.5;
      on(window, 'pointermove', (e) => { mx = e.clientX / window.innerWidth; my = 1 - e.clientY / window.innerHeight; }, { passive: true });
      const onResize = debounce(() => { renderer.setSize(window.innerWidth, window.innerHeight); uniforms.u_res.value.set(window.innerWidth, window.innerHeight); }, 150);
      on(window, 'resize', onResize);
      const themeObserver = new MutationObserver(() => { uniforms.u_dark.value = document.documentElement.getAttribute('data-theme') === 'dark' ? 1 : 0; });
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

      let raf;
      const clock = new THREE.Clock();
      const animate = () => {
        uniforms.u_time.value = clock.getElapsedTime();
        uniforms.u_mouse.value.x += (mx - uniforms.u_mouse.value.x) * 0.04;
        uniforms.u_mouse.value.y += (my - uniforms.u_mouse.value.y) * 0.04;
        renderer.render(scene, camera);
        raf = requestAnimationFrame(animate);
      };
      // Pause when tab hidden to save battery
      on(document, 'visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else animate(); });
      animate();
    } catch (e) { this.classList.add('aurora-bg--fallback'); }
  }
}
customElements.define('aurora-scene', AuroraScene);

/* =====================================================================
   Header behaviour — scroll state + mobile menu
   ===================================================================== */
function initHeader() {
  const header = $('.site-header');
  if (header) {
    const setState = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    on(window, 'scroll', setState, { passive: true });
    setState();
  }
  const toggle = $('[data-menu-toggle]');
  const drawer = $('#MobileMenu');
  if (toggle && drawer) {
    on(toggle, 'click', () => {
      const open = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
      document.body.classList.toggle('menu-open', open);
    });
    $$('[data-menu-close]', drawer).forEach((b) => on(b, 'click', () => { drawer.classList.remove('is-open'); document.body.classList.remove('menu-open'); }));
  }
}

/* =====================================================================
   Theme toggle (light / dark) with persistence
   ===================================================================== */
function initThemeToggle() {
  $$('[data-theme-toggle]').forEach((btn) => on(btn, 'click', () => {
    const current = document.documentElement.getAttribute('data-theme')
      || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('aurora-theme', next); } catch (e) {}
    btn.setAttribute('aria-pressed', next === 'dark');
  }));
}

/* =====================================================================
   Magnetic buttons
   ===================================================================== */
function initMagnetic() {
  if (!A.settings.magnetic || isTouch || prefersReduced) return;
  $$('[data-magnetic]').forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic) || 0.35;
    on(el, 'pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * strength;
      const y = (e.clientY - r.top - r.height / 2) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    on(el, 'pointerleave', () => { el.style.transform = ''; });
  });
}

/* =====================================================================
   Cart — AJAX add / change / drawer
   ===================================================================== */
const Cart = {
  drawer: null,
  init() {
    this.drawer = $('#CartDrawer');
    // Open drawer triggers
    $$('[data-cart-open]').forEach((b) => on(b, 'click', (e) => {
      if (A.settings.cartType === 'drawer' && this.drawer) { e.preventDefault(); this.open(); }
    }));
    if (this.drawer) {
      $$('[data-drawer-close], .drawer__overlay', this.drawer).forEach((el) => on(el, 'click', () => this.close()));
      on(document, 'keydown', (e) => { if (e.key === 'Escape') this.close(); });
      this.bindLineEvents(this.drawer);
    }
    // Product / quick-add forms
    $$('form[data-product-form]').forEach((form) => on(form, 'submit', (e) => this.handleAdd(e, form)));
    document.addEventListener('cart:refresh', () => this.refresh());
  },
  async handleAdd(e, form) {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const original = btn ? btn.innerHTML : '';
    if (btn) { btn.classList.add('is-loading'); btn.innerHTML = '<span class="spinner"></span>'; }
    try {
      const formData = new FormData(form);
      formData.append('sections', 'cart-drawer');
      const res = await fetch(A.routes.cartAdd, { method: 'POST', headers: { Accept: 'application/json' }, body: formData });
      const data = await res.json();
      if (data.status) { this.showError(form, data.description || data.message); }
      else {
        if (data.sections && data.sections['cart-drawer']) this.updateDrawer(data.sections['cart-drawer']);
        else await this.refresh();
        if (A.settings.cartType === 'drawer') this.open(); else window.location.href = A.routes.cart;
        this.pulseCount();
      }
    } catch (err) { this.showError(form, 'Something went wrong. Please try again.'); }
    finally { if (btn) { btn.classList.remove('is-loading'); btn.innerHTML = original; } }
  },
  async changeQty(key, qty) {
    const body = { id: key, quantity: qty, sections: 'cart-drawer', sections_url: window.location.pathname };
    const res = await fetch(A.routes.cartChange, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    if (data.sections && data.sections['cart-drawer']) this.updateDrawer(data.sections['cart-drawer']);
    this.updateCount(data.item_count);
    document.dispatchEvent(new CustomEvent('cart:updated', { detail: data }));
    return data;
  },
  async refresh() {
    try {
      const res = await fetch(`${A.routes.cart}?section_id=cart-drawer`);
      const html = await res.text();
      this.updateDrawer(html);
      const cartRes = await fetch(`${A.routes.cart}.js`);
      const cart = await cartRes.json();
      this.updateCount(cart.item_count);
    } catch (e) {}
  },
  updateDrawer(html) {
    if (!this.drawer) return;
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    const fresh = parsed.querySelector('#CartDrawer') || parsed.querySelector('.drawer__inner');
    const target = this.drawer.querySelector('.drawer__inner');
    if (fresh && target) { target.innerHTML = (fresh.querySelector('.drawer__inner') || fresh).innerHTML; this.bindLineEvents(this.drawer); }
    const countEl = parsed.querySelector('[data-cart-count]');
    if (countEl) this.updateCount(parseInt(countEl.textContent, 10));
  },
  bindLineEvents(root) {
    $$('[data-line-key]', root).forEach((line) => {
      const key = line.dataset.lineKey;
      $$('[data-qty-minus]', line).forEach((b) => on(b, 'click', () => { const i = $('input', b.parentElement); this.changeQty(key, Math.max(0, parseInt(i.value, 10) - 1)); }));
      $$('[data-qty-plus]', line).forEach((b) => on(b, 'click', () => { const i = $('input', b.parentElement); this.changeQty(key, parseInt(i.value, 10) + 1); }));
      $$('[data-line-remove]', line).forEach((b) => on(b, 'click', () => this.changeQty(key, 0)));
      $$('input[data-qty-input]', line).forEach((i) => on(i, 'change', () => this.changeQty(key, parseInt(i.value, 10) || 0)));
    });
    const note = $('[data-cart-note]', root);
    if (note) on(note, 'change', debounce(() => {
      fetch(A.routes.cartUpdate, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ note: note.value }) });
    }, 400));
  },
  updateCount(count) {
    $$('[data-cart-count]').forEach((el) => { el.textContent = count; el.hidden = count === 0; });
    const bar = $('[data-shipping-bar]');
    if (bar) this.refreshShipping();
  },
  async refreshShipping() {
    const bar = $('[data-shipping-bar]');
    if (!bar) return;
    try {
      const cart = await (await fetch(`${A.routes.cart}.js`)).json();
      const threshold = A.settings.freeShippingThreshold;
      if (!threshold) return;
      const pct = Math.min(100, (cart.total_price / threshold) * 100);
      const fill = bar.querySelector('.shipping-bar__fill');
      const label = bar.querySelector('[data-shipping-label]');
      if (fill) fill.style.width = pct + '%';
      if (label) {
        if (cart.total_price >= threshold) label.textContent = A.strings.freeShippingQualified;
        else label.innerHTML = (A.strings.freeShippingProgress || '').replace('[amount]', `<strong>${formatMoney(threshold - cart.total_price)}</strong>`);
      }
    } catch (e) {}
  },
  pulseCount() { const el = $('[data-cart-count]'); if (el) { el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 400, easing: 'ease-out' }); } },
  showError(form, msg) { let box = form.querySelector('[data-form-error]'); if (!box) { box = document.createElement('div'); box.setAttribute('data-form-error', ''); box.className = 'text-muted'; box.style.color = '#f472b6'; form.appendChild(box); } box.textContent = msg; },
  open() { if (!this.drawer) return; this.drawer.classList.add('is-open'); this.drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; if (lenis) lenis.stop(); this.refreshShipping(); },
  close() { if (!this.drawer) return; this.drawer.classList.remove('is-open'); this.drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (lenis) lenis.start(); }
};

/* =====================================================================
   Predictive search
   ===================================================================== */
function initSearch() {
  const overlay = $('#PredictiveSearchOverlay');
  const openers = $$('[data-search-open]');
  if (!openers.length) return;
  const render = (html) => { overlay.innerHTML = html; overlay.hidden = false; bind(); };
  const template = () => `
    <div class="search-panel glass" style="padding:1.25rem">
      <form action="${A.routes.search || '/search'}" method="get" role="search" style="display:flex;gap:.5rem;align-items:center">
        <input type="search" name="q" data-search-input autocomplete="off" placeholder="Search…" aria-label="Search" style="flex:1" />
        <button type="button" class="icon-button" data-search-close aria-label="Close">&times;</button>
      </form>
      <div class="search-results" data-search-results style="margin-top:1rem"></div>
    </div>`;
  const open = () => { render(template()); const i = $('[data-search-input]', overlay); if (i) i.focus(); if (lenis) lenis.stop(); document.body.style.overflow = 'hidden'; };
  const close = () => { overlay.hidden = true; overlay.innerHTML = ''; if (lenis) lenis.start(); document.body.style.overflow = ''; };
  function bind() {
    on($('[data-search-close]', overlay), 'click', close);
    on(overlay, 'click', (e) => { if (e.target === overlay) close(); });
    const input = $('[data-search-input]', overlay);
    const results = $('[data-search-results]', overlay);
    const run = debounce(async () => {
      const q = input.value.trim();
      if (q.length < 2) { results.innerHTML = ''; return; }
      results.innerHTML = '<div class="text-muted">Searching…</div>';
      try {
        const url = `${A.routes.predictiveSearch}?q=${encodeURIComponent(q)}&resources[type]=product,collection,article&resources[limit]=6&section_id=predictive-search`;
        const res = await fetch(url);
        results.innerHTML = await res.text();
      } catch (e) { results.innerHTML = '<div class="text-muted">Search unavailable.</div>'; }
    }, 220);
    on(input, 'input', run);
  }
  openers.forEach((b) => on(b, 'click', (e) => { e.preventDefault(); open(); }));
  on(document, 'keydown', (e) => { if (e.key === 'Escape') close(); if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); open(); } });
}

/* =====================================================================
   Accordions (progressive enhancement of <details> for smooth height)
   ===================================================================== */
function initAccordions() {
  $$('.accordion__item').forEach((item) => {
    const content = item.querySelector('.accordion__content');
    if (!content) return;
    const summary = item.querySelector('.accordion__trigger');
    if (summary && item.tagName !== 'DETAILS') {
      on(summary, 'click', () => item.toggleAttribute('open'));
    }
  });
}

/* =====================================================================
   Boot
   ===================================================================== */
function boot() {
  initHeader();
  initThemeToggle();
  Cart.init();
  initSearch();
  initAccordions();
  initMotion();
  initMagnetic();
  // Modules that self-register via custom elements below are auto-initialised.
}
if (document.readyState === 'loading') on(document, 'DOMContentLoaded', boot); else boot();

// Re-init on Shopify theme editor section load
document.addEventListener('shopify:section:load', () => { initReveals(); initMagnetic(); Cart.init(); });

/* =====================================================================
   <product-gallery> — thumbnail / main media sync + zoom
   ===================================================================== */
class ProductGallery extends HTMLElement {
  connectedCallback() {
    this.main = this.querySelector('[data-gallery-main]');
    this.thumbs = $$('[data-gallery-thumb]', this);
    this.thumbs.forEach((t) => on(t, 'click', () => this.select(t.dataset.mediaId)));
    if (this.main) on(this.main, 'pointermove', (e) => this.zoom(e));
    if (this.main) on(this.main, 'pointerleave', () => { const img = this.main.querySelector('img'); if (img) img.style.transform = ''; });
  }
  select(id) {
    $$('[data-media]', this).forEach((m) => m.toggleAttribute('hidden', m.dataset.media !== id));
    this.thumbs.forEach((t) => t.classList.toggle('is-active', t.dataset.mediaId === id));
  }
  zoom(e) {
    if (isTouch) return;
    const img = this.main.querySelector('img'); if (!img) return;
    const r = this.main.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
    img.style.transform = 'scale(1.6)';
  }
}
customElements.define('product-gallery', ProductGallery);

/* =====================================================================
   <variant-selector> — variant switching, price, availability, URL, media
   ===================================================================== */
class VariantSelector extends HTMLElement {
  connectedCallback() {
    this.form = this.closest('form') || document.querySelector('form[data-product-form]');
    this.data = JSON.parse(this.querySelector('[data-variant-json]')?.textContent || '[]');
    this.idInput = this.form?.querySelector('input[name="id"]');
    this.priceEl = document.querySelector('[data-price-target]');
    this.addBtn = this.form?.querySelector('[data-add-button]');
    this.gallery = document.querySelector('product-gallery');
    $$('input[name^="options"], select[data-variant-option]', this).forEach((el) => on(el, 'change', () => this.update()));
    this.update(true);
  }
  selectedOptions() {
    const opts = [];
    $$('[data-option-position]', this).forEach((group) => {
      const checked = group.querySelector('input:checked') || group.querySelector('select');
      if (checked) opts[parseInt(group.dataset.optionPosition, 10) - 1] = checked.value;
    });
    return opts;
  }
  update(initial) {
    const selected = this.selectedOptions();
    const variant = this.data.find((v) => v.options.every((o, i) => o === selected[i])) || null;
    if (!variant) { this.setUnavailable(); return; }
    if (this.idInput) this.idInput.value = variant.id;
    if (!initial && history.replaceState) {
      const url = new URL(window.location); url.searchParams.set('variant', variant.id); history.replaceState({}, '', url);
    }
    if (this.priceEl) this.priceEl.innerHTML = variant.price_html || formatMoney(variant.price);
    if (this.addBtn) {
      this.addBtn.disabled = !variant.available;
      const label = this.addBtn.querySelector('[data-add-text]') || this.addBtn;
      label.textContent = variant.available ? (A.strings.addToCart || 'Add to cart') : (A.strings.soldOut || 'Sold out');
    }
    if (variant.featured_media_id && this.gallery) this.gallery.select(String(variant.featured_media_id));
    this.dispatchEvent(new CustomEvent('variant:change', { bubbles: true, detail: { variant } }));
  }
  setUnavailable() {
    if (this.addBtn) { this.addBtn.disabled = true; const label = this.addBtn.querySelector('[data-add-text]') || this.addBtn; label.textContent = A.strings.soldOut || 'Unavailable'; }
  }
}
customElements.define('variant-selector', VariantSelector);

/* =====================================================================
   <quantity-input>
   ===================================================================== */
class QuantityInput extends HTMLElement {
  connectedCallback() {
    this.input = this.querySelector('input');
    this.querySelector('[data-qty-minus]')?.addEventListener('click', () => this.step(-1));
    this.querySelector('[data-qty-plus]')?.addEventListener('click', () => this.step(1));
  }
  step(dir) {
    const min = parseInt(this.input.min, 10) || 1;
    const v = Math.max(min, (parseInt(this.input.value, 10) || min) + dir);
    this.input.value = v; this.input.dispatchEvent(new Event('change', { bubbles: true }));
  }
}
customElements.define('quantity-input', QuantityInput);

/* =====================================================================
   Recently viewed (localStorage) — populated on product pages
   ===================================================================== */
(function recentlyViewed() {
  const key = 'aurora-recently-viewed';
  const meta = document.querySelector('[data-recently-viewed-id]');
  let ids = [];
  try { ids = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}
  if (meta) {
    const id = meta.dataset.recentlyViewedId;
    ids = [id, ...ids.filter((x) => x !== id)].slice(0, 12);
    try { localStorage.setItem(key, JSON.stringify(ids)); } catch (e) {}
  }
  window.AuroraRecentlyViewed = ids;
})();


/* =====================================================================
   <facet-filters> — AJAX collection/search filtering + sorting
   ===================================================================== */
class FacetFilters extends HTMLElement {
  connectedCallback() {
    this.form = this.querySelector('[data-facet-form]');
    if (!this.form) return;
    this.form.addEventListener('input', debounce(() => this.apply(), 400));
    this.form.addEventListener('change', (e) => { if (e.target.matches('[data-sort], input[type="checkbox"]')) this.apply(); });
    window.addEventListener('popstate', () => this.apply(false));
  }
  buildURL() {
    const fd = new FormData(this.form);
    const params = new URLSearchParams();
    for (const [k, v] of fd.entries()) { if (v) params.append(k, v); }
    return `${window.location.pathname}?${params.toString()}`;
  }
  async apply(push = true) {
    const url = push ? this.buildURL() : window.location.href;
    const grid = document.querySelector('[data-product-grid]');
    if (grid) grid.style.opacity = '0.5';
    try {
      const res = await fetch(url);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const newGrid = doc.querySelector('[data-product-grid]');
      const newFacets = doc.querySelector('facet-filters [data-facet-form]');
      const newCount = doc.querySelector('[data-results-count]');
      if (newGrid && grid) grid.innerHTML = newGrid.innerHTML;
      if (newCount) { const c = document.querySelector('[data-results-count]'); if (c) c.innerHTML = newCount.innerHTML; }
      if (push) history.pushState({}, '', url);
      initReveals();
      if (grid) grid.style.opacity = '';
    } catch (e) { if (grid) grid.style.opacity = ''; }
  }
}
customElements.define('facet-filters', FacetFilters);

/* =====================================================================
   <load-more> — infinite scroll / load-more pagination
   ===================================================================== */
class LoadMore extends HTMLElement {
  connectedCallback() {
    this.button = this.querySelector('[data-load-more]');
    this.target = document.querySelector('[data-product-grid]');
    if (!this.button || !this.target) return;
    if (this.dataset.infinite === 'true') {
      const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) this.load(); }, { rootMargin: '600px' });
      io.observe(this);
    }
    this.button.addEventListener('click', () => this.load());
  }
  async load() {
    const next = this.button.dataset.nextUrl;
    if (!next || this.loading) return;
    this.loading = true; this.button.classList.add('is-loading');
    try {
      const res = await fetch(next);
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const items = doc.querySelector('[data-product-grid]');
      const newButton = doc.querySelector('[data-load-more]');
      if (items) this.target.insertAdjacentHTML('beforeend', items.innerHTML);
      if (newButton && newButton.dataset.nextUrl) this.button.dataset.nextUrl = newButton.dataset.nextUrl;
      else this.remove();
      initReveals();
    } catch (e) {}
    this.loading = false; this.button.classList.remove('is-loading');
  }
}
customElements.define('load-more', LoadMore);
