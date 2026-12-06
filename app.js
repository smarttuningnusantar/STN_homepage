/* =========================================================
   app.js — Yayasan Smart Tuning Nusantara
   Animasi: Partikel, Counter, Scroll Reveal, Tilt, Timeline
   ========================================================= */

// ─── 0. BACKGROUND ICON SCATTER ──────────────────────────
// Dekorasi saja → dibuat setelah halaman selesai dimuat agar tidak menghambat tampilan awal.
const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const IS_MOBILE = window.innerWidth <= 768;
const whenIdle = (fn) => {
    const run = () => ('requestIdleCallback' in window) ? requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 300);
    if (document.readyState === 'complete') run(); else window.addEventListener('load', run, { once: true });
};

whenIdle(function initBgIcons() {
    const container = document.getElementById('bg-icons');
    if (!container || IS_MOBILE || REDUCED_MOTION) return;

    const icons = [
        'diagnostic.webp','chipset.webp','car-engine.webp','electric-vehicle.webp',
        'speedometer.webp','wireless.webp','turbo.webp','steering-wheel.webp',
        'electric-motor.webp','battery.webp','disc-brake.webp','brake-system-warning.webp',
        'piston.webp','radiator.webp','car-service.webp','drivetrain.webp',
        'manual-gear-shift.webp','airbag.webp','shock-absorber.webp','fuel.webp',
        'oil.webp','spark-plug.webp','fuse.webp','components.webp','muffler.webp',
        'engine-coolant.webp','high-beam.webp','low-beam.webp','parking-lights.webp',
        'turn-signals.webp','hazard.webp','malfunction-indicador.webp','pedal.webp',
        'lift.webp','tow-truck.webp','warning.webp'
    ];

    // Performance: reduce count drastically on mobile to prevent DOM lag
    const isMobile = window.innerWidth <= 768;
    const COUNT = isMobile ? 12 : 25; // originally 55, which is too heavy
    const rnd   = (min, max) => Math.random() * (max - min) + min;
    const pick  = arr => arr[Math.floor(Math.random() * arr.length)];

    for (let i = 0; i < COUNT; i++) {
        const el   = document.createElement('img');
        const size = rnd(28, 72);           // icon size px
        const op   = rnd(0.03, 0.08);      // very subtle opacity
        const rot  = rnd(-35, 35);          // rotation deg
        const dur  = rnd(9, 22);            // float animation duration s
        const delay= rnd(-15, 0);           // stagger start
        const top  = rnd(0, 100);           // % vertical position
        const left = rnd(0, 100);           // % horizontal position

        el.src = 'icon bengkel/' + pick(icons);
        el.alt = '';
        el.decoding = 'async';
        el.className = 'bg-icon';
        el.width  = size;
        el.height = size;

        el.style.top  = top  + '%';
        el.style.left = left + '%';
        el.style.setProperty('--icon-op',    op);
        el.style.setProperty('--icon-rot',   rot + 'deg');
        el.style.setProperty('--icon-dur',   dur + 's');
        el.style.setProperty('--icon-delay', delay + 's');

        container.appendChild(el);
    }
});

// ─── 1. PARTICLE CANVAS ─────────────────────────────────
(function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas || IS_MOBILE || REDUCED_MOTION) return;
    const ctx = canvas.getContext('2d');

    let resizeTimer;
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 150);
    }, { passive: true });

    // Performance: reduce canvas particle count on mobile screens
    const isMobile = window.innerWidth <= 768;
    const PARTICLE_COUNT = isMobile ? 25 : 60;
    const particles = [];

    class Particle {
        constructor() { this.reset(true); }
        reset(init) {
            this.x = Math.random() * canvas.width;
            this.y = init ? Math.random() * canvas.height : canvas.height + 10;
            this.r = Math.random() * 1.5 + 0.3;
            this.speed = Math.random() * 0.4 + 0.15;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.drift = (Math.random() - 0.5) * 0.3;
        }
        update() {
            this.y -= this.speed;
            this.x += this.drift;
            if (this.y < -10) this.reset(false);
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(45,124,246,${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    // Hemat CPU/baterai: animasi berhenti saat tab tidak aktif
    let rafId = null;
    function loop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        rafId = requestAnimationFrame(loop);
    }
    function start() { if (rafId === null) rafId = requestAnimationFrame(loop); }
    function stop()  { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; } }
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    start();
}());

// ─── 2. NAVBAR SCROLL ───────────────────────────────────
(function initNavbar() {
    const nav = document.getElementById('navbar');
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');

    if (document.querySelector('.hero')) {
        let navTicking = false;
        window.addEventListener('scroll', () => {
            if (navTicking) return;
            navTicking = true;
            requestAnimationFrame(() => {
                nav.classList.toggle('scrolled', window.scrollY > 60);
                navTicking = false;
            });
        }, { passive: true });
    }

    toggle && toggle.addEventListener('click', () => {
        menu.classList.toggle('open');
    });

    // Close menu on link click
    menu && menu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => menu.classList.remove('open'));
    });
}());

// ─── 3. SMOOTH SCROLL ───────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ─── 4. SCROLL REVEAL ───────────────────────────────────
(function initReveal() {
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.dataset.delay || 0;
                el.style.setProperty('--delay', delay + 'ms');
                el.classList.add('in');
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
}());

// ─── 5. COUNTER ANIMATION ────────────────────────────────
(function initCounters() {
    const counters = document.querySelectorAll('.stat-num[data-count]');
    if (!counters.length) return;

    const easeOut = t => 1 - Math.pow(1 - t, 4);

    function animateCounter(el) {
        const target = +el.dataset.count;
        const suffix = el.dataset.suffix || '';
        const duration = 1600;
        const start = performance.now();

        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const value = Math.round(easeOut(progress) * target);
            el.textContent = value + suffix;
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
}());

// ─── 6. TILT EFFECT ON CURRICULUM CARDS ─────────────────
(function initTilt() {
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotX = ((y - cy) / cy) * -6;
            const rotY = ((x - cx) / cx) * 6;
            card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
            card.style.transition = 'transform 0.1s ease';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)';
        });
    });
}());

// ─── 7. TIMELINE PROGRESS ────────────────────────────────
(function initTimeline() {
    const progress = document.getElementById('timelineProgress');
    if (!progress) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => { progress.style.height = '100%'; }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    observer.observe(progress.parentElement);
}());

// ─── 8. ACTIVE NAV LINK HIGHLIGHT ON SCROLL ──────────────
(function initActiveLink() {
    const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));
    const navLinks = document.querySelectorAll('.nav-link');

    // Simpan posisi section (dihitung ulang hanya saat resize/load), bukan tiap scroll
    let tops = [];
    const measure = () => { tops = sections.map(s => ({ id: s.id, top: s.offsetTop })); };
    measure();
    window.addEventListener('load', measure);
    window.addEventListener('resize', measure, { passive: true });

    let lastId = null, ticking = false;
    function update() {
        ticking = false;
        const y = window.scrollY + 120;
        let current = '';
        for (const t of tops) { if (y >= t.top) current = t.id; }
        if (current === lastId) return;
        lastId = current;
        navLinks.forEach(link => {
            const href = link.getAttribute('href') || '';
            if (href.startsWith('#')) {
                link.classList.toggle('active', href === '#' + current);
            }
        });
    }
    window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
}());

// ─── 9. PHOTO SLIDER — Infinite Marquee ──────────────────
(function initSlider() {
    const track = document.getElementById('sliderTrack');
    if (!track || IS_MOBILE || REDUCED_MOTION) return;

    const slides = Array.from(track.querySelectorAll('.slide'));
    if (!slides.length) return;

    // Duplicate slides to create seamless loop
    slides.forEach(slide => {
        const clone = slide.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    });

    // Speed: adjust duration based on slide count (longer = slower)
    // Each slide is ~480px + 1.2rem gap (~19px) ≈ 499px
    const slideWidth = 499;
    const totalWidth = slides.length * slideWidth;
    const speed = 80; // px per second — increase = slower
    const duration = Math.round(totalWidth / speed);

    track.style.setProperty('--marquee-duration', duration + 's');

    // Jeda animasi galeri saat tidak terlihat di layar
    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            entries.forEach(e => track.classList.toggle('is-offscreen', !e.isIntersecting));
        }).observe(track);
    }
}());

// ─── 9B. DATA ANGGOTA + SINKRON GOOGLE SHEETS ─────────────
let anggotaList = (typeof ANGGOTA_STN !== 'undefined' && Array.isArray(ANGGOTA_STN)) ? ANGGOTA_STN : [];
const anggotaSubscribers = [];

function onAnggotaUpdate(fn) {
    if (typeof fn === 'function') anggotaSubscribers.push(fn);
}

function parseCSV(text) {
    if (!text) return [];
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (inQuotes) {
            if (ch === '"') {
                if (text[i + 1] === '"') { field += '"'; i++; }
                else { inQuotes = false; }
            } else {
                field += ch;
            }
        } else if (ch === '"') {
            inQuotes = true;
        } else if (ch === ',') {
            row.push(field);
            field = '';
        } else if (ch === '\r' || ch === '\n') {
            if (ch === '\r' && text[i + 1] === '\n') i++;
            row.push(field);
            rows.push(row);
            row = [];
            field = '';
        } else {
            field += ch;
        }
    }
    if (field.length || row.length) {
        row.push(field);
        rows.push(row);
    }
    return rows;
}

function extractCoords(mapsVal, latVal, lngVal) {
    const valid = (lat, lng) => (
        Number.isFinite(lat) && Number.isFinite(lng) &&
        lat >= -90 && lat <= 90 &&
        lng >= -180 && lng <= 180 &&
        !(lat === 0 && lng === 0)
    );
    const toNum = (v) => {
        const s = String(v == null ? '' : v).trim().replace(',', '.');
        return /^-?\d+(?:\.\d+)?$/.test(s) ? Number(s) : NaN;
    };

    const m = String(mapsVal == null ? '' : mapsVal).trim();
    if (m) {
        const patterns = [
            /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/,
            /[?&](?:q|ll|destination|query)=(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/,
            /@(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/,
            /^\s*(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)\s*$/
        ];
        for (const re of patterns) {
            const match = m.match(re);
            if (match) {
                const lat = Number(match[1]);
                const lng = Number(match[2]);
                if (valid(lat, lng)) return { lat, lng };
            }
        }
    }

    const lat = toNum(latVal);
    const lng = toNum(lngVal);
    return valid(lat, lng) ? { lat, lng } : {};
}

function parseSheetCSV(text) {
    const rows = parseCSV(text);
    if (rows.length < 2) return [];

    const alias = {
        'nama': 'nama', 'nama bengkel': 'nama',
        'pemilik': 'pemilik', 'nama pemilik': 'pemilik',
        'alamat': 'alamat',
        'kontak': 'kontak', 'wa': 'kontak', 'hp': 'kontak', 'telepon': 'kontak',
        'maps': 'maps', 'google maps': 'maps', 'link maps': 'maps', 'koordinat': 'maps',
        'lat': 'lat', 'latitude': 'lat',
        'lng': 'lng', 'lon': 'lng', 'longitude': 'lng'
    };

    const col = {};
    rows[0].forEach((h, idx) => {
        const key = alias[String(h || '').trim().toLowerCase()];
        if (key && !(key in col)) col[key] = idx;
    });
    if (!('nama' in col)) return [];

    const cell = (r, k) => (k in col && r[col[k]] != null) ? String(r[col[k]]).trim() : '';
    const out = [];
    for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        const nama = cell(r, 'nama');
        if (!nama) continue;
        const coords = extractCoords(cell(r, 'maps'), cell(r, 'lat'), cell(r, 'lng'));
        out.push(Object.assign({
            nama,
            pemilik: cell(r, 'pemilik'),
            alamat:  cell(r, 'alamat'),
            kontak:  cell(r, 'kontak')
        }, coords));
    }
    return out;
}

(function syncFromSheet() {
    if (!document.getElementById('stnMap') && !document.getElementById('anggotaTableBody')) return;
    if (typeof ANGGOTA_SHEET_CSV_URL !== 'string' || !ANGGOTA_SHEET_CSV_URL.trim()) return;
    if (typeof fetch !== 'function') return;

    fetch(ANGGOTA_SHEET_CSV_URL.trim())
        .then(res => {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.text();
        })
        .then(text => {
            const parsed = parseSheetCSV(text);
            if (!parsed.length) throw new Error('Data CSV kosong atau header tidak sesuai');
            anggotaList = parsed;
            anggotaSubscribers.forEach(fn => {
                try { fn(anggotaList); } catch (err) { console.warn('Anggota update handler error:', err); }
            });
        })
        .catch(err => {
            console.warn('Gagal memuat Google Sheets anggota, memakai data lokal:', err);
        });
}());

// ─── 10. PETA ANGGOTA (Leaflet) ──────────────────────────
// Leaflet (~150 KB + tile peta) baru diunduh saat bagian peta mendekati layar.
(function lazyMap() {
    const mapEl = document.getElementById('stnMap');
    if (!mapEl) return;

    const LEAFLET_CSS = { href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
                          integrity: 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=' };
    const LEAFLET_JS  = { src: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
                          integrity: 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=' };
    let started = false;

    function load() {
        if (started) return;
        started = true;
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = LEAFLET_CSS.href;
        css.integrity = LEAFLET_CSS.integrity;
        css.crossOrigin = '';
        document.head.appendChild(css);

        const js = document.createElement('script');
        js.src = LEAFLET_JS.src;
        js.integrity = LEAFLET_JS.integrity;
        js.crossOrigin = '';
        js.onload = initMap;
        document.head.appendChild(js);
    }

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            if (entries.some(e => e.isIntersecting)) { io.disconnect(); load(); }
        }, { rootMargin: '800px 0px' });
        io.observe(mapEl);
    } else {
        load();
    }
}());

function initMap() {
    const mapEl = document.getElementById('stnMap');
    if (!mapEl || typeof L === 'undefined') return;

    // Pusat peta kira-kira di tengah Indonesia, zoom nasional
    const map = L.map('stnMap', {
        center: [-2.5, 118.0],
        zoom: 5,
        minZoom: 4,
        maxZoom: 18,
        scrollWheelZoom: false  // aktif via klik; cegah scroll halaman tersangkut
    });

    // Aktifkan scroll-zoom hanya setelah peta diklik/difokuskan
    map.on('focus', () => map.scrollWheelZoom.enable());
    map.on('blur',  () => map.scrollWheelZoom.disable());

    // Tile Esri Dark Gray — gratis, TANPA API key, tema gelap.
    // Perhatikan urutan {z}/{y}/{x} khas Esri. maxNativeZoom 16 (batas layer).
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18,
        maxNativeZoom: 16,
        attribution: 'Tiles &copy; Esri &mdash; &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const esc = (s) => String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const waLink = (kontak) => {
        const digits = String(kontak || '').replace(/\D/g, '');
        if (!digits) return esc(kontak);
        let intl = digits;
        if (intl.startsWith('0'))  intl = '62' + intl.slice(1);
        if (!intl.startsWith('62')) intl = '62' + intl;
        return '<a href="https://wa.me/' + intl + '" target="_blank" rel="noopener">' + esc(kontak) + '</a>';
    };

    // Ikon per-marker: logo kecil + nama bengkel di sebelah kanan
    const makeIcon = (nama) => L.divIcon({
        className: 'stn-logo-marker',
        html: '<div class="stn-pin">' +
                  '<span class="stn-pin-ico"><img src="marker-stn.png?v=5" alt=""></span>' +
                  '<span class="stn-pin-label">' + esc(nama) + '</span>' +
              '</div>',
        iconSize: [26, 26],
        iconAnchor: [13, 13],   // titik anchor = tengah ikon
        popupAnchor: [0, -14]
    });

    const markerLayer = L.layerGroup().addTo(map);
    const countEl = document.getElementById('mapCount');

    function renderMarkers(list) {
        markerLayer.clearLayers();
        const bounds = [];
        list.forEach(a => {
            if (typeof a.lat !== 'number' || typeof a.lng !== 'number') return;
            const gmaps = 'https://www.google.com/maps/dir/?api=1&destination=' + a.lat + ',' + a.lng;
            let popup = '<div class="map-popup"><h4>' + esc(a.nama) + '</h4>';
            if (a.alamat)  popup += '<p><i class="fa-solid fa-location-dot"></i> ' + esc(a.alamat) + '</p>';
            if (a.pemilik) popup += '<p><i class="fa-solid fa-user"></i> ' + esc(a.pemilik) + '</p>';
            if (a.kontak)  popup += '<p><i class="fa-solid fa-phone"></i> ' + waLink(a.kontak) + '</p>';
            popup += '<a class="map-route-btn" href="' + gmaps + '" target="_blank" rel="noopener">' +
                         '<i class="fa-solid fa-diamond-turn-right"></i> Rute ke Lokasi</a>' +
                     '</div>';
            L.marker([a.lat, a.lng], { icon: makeIcon(a.nama), title: a.nama })
                .addTo(markerLayer)
                .bindPopup(popup);
            bounds.push([a.lat, a.lng]);
        });

        // Auto-fit ke semua titik bila ada
        if (bounds.length > 1) {
            map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
        } else if (bounds.length === 1) {
            map.setView(bounds[0], 11);
        }

        if (countEl) countEl.textContent = bounds.length;
    }

    // Marker ikut membesar sedikit saat zoom (dibatasi, tidak berlebihan)
    function updateMarkerScale() {
        const z = map.getZoom();
        let s = 1 + (z - 5) * 0.10;        // mulai skala 1 di zoom nasional
        s = Math.max(0.85, Math.min(s, 1.5)); // batas: tak lebih kecil 0.85x / besar 1.5x
        mapEl.style.setProperty('--mk-scale', s.toFixed(2));
    }
    map.on('zoomend', updateMarkerScale);
    updateMarkerScale();

    renderMarkers(anggotaList);
    onAnggotaUpdate(renderMarkers);

    // Perbaiki ukuran peta saat section terlihat (hindari tile abu-abu)
    const ro = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) map.invalidateSize(); });
    }, { threshold: 0.1 });
    ro.observe(mapEl);
}

// ─── 11. TABEL DAFTAR ANGGOTA + PENCARIAN ────────────────
(function initAnggotaTable() {
    const tbody = document.getElementById('anggotaTableBody');
    if (!tbody) return;

    const emptyEl    = document.getElementById('anggotaEmpty');
    const searchEl   = document.getElementById('anggotaSearch');
    const countEl    = document.getElementById('anggotaCountInfo');
    const loadMoreEl = document.getElementById('anggotaLoadMoreBtn');
    const PAGE_SIZE  = 20;
    let visibleCount = PAGE_SIZE;

    const esc = (s) => String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    function render(list) {
        tbody.innerHTML = '';
        if (!list.length) {
            if (emptyEl) emptyEl.hidden = false;
            return;
        }
        if (emptyEl) emptyEl.hidden = true;
        list.forEach((a, i) => {
            const tr = document.createElement('tr');
            tr.innerHTML =
                '<td class="col-no">' + (i + 1) + '</td>' +
                '<td data-label="Nama Bengkel"><span class="cell-strong">' + esc(a.nama) + '</span></td>' +
                '<td data-label="Alamat">' + esc(a.alamat) + '</td>' +
                '<td data-label="Nama Pemilik">' + esc(a.pemilik) + '</td>';
            tbody.appendChild(tr);
        });
    }

    function applyFilter(resetPage) {
        if (resetPage) visibleCount = PAGE_SIZE;
        const q = searchEl ? searchEl.value.trim().toLowerCase() : '';
        const filtered = !q ? anggotaList : anggotaList.filter(a =>
            (a.nama    || '').toLowerCase().includes(q) ||
            (a.pemilik || '').toLowerCase().includes(q) ||
            (a.alamat  || '').toLowerCase().includes(q)
        );
        const shownList = filtered.slice(0, visibleCount);
        render(shownList);

        if (countEl) {
            countEl.textContent = filtered.length
                ? 'Menampilkan ' + shownList.length + ' dari ' + filtered.length + ' bengkel'
                : '';
        }
        if (loadMoreEl) {
            const remaining = filtered.length - shownList.length;
            if (remaining > 0) {
                loadMoreEl.hidden = false;
                loadMoreEl.innerHTML = 'Tampilkan Lebih Banyak (sisa ' + remaining + ') <i class="fa-solid fa-chevron-right"></i>';
            } else {
                loadMoreEl.hidden = true;
            }
        }
    }

    applyFilter(true);
    onAnggotaUpdate(() => applyFilter(true));

    if (searchEl) {
        searchEl.addEventListener('input', () => applyFilter(true));
    }
    if (loadMoreEl) {
        loadMoreEl.addEventListener('click', () => {
            visibleCount += PAGE_SIZE;
            applyFilter(false);
        });
    }
}());


