/* Preferred Customs: site behavior (nav, links, gallery carousel, request form) */
(function () {
  'use strict';
  var cfg = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Links from config ---------- */
  function applyLinks() {
    var map = { ebay: cfg.ebayUrl, etsy: cfg.etsyUrl, paypal: cfg.paypalMeUrl };
    $$('[data-link]').forEach(function (a) {
      var url = map[a.dataset.link];
      if (url) { a.href = url; }
    });
    // Anything that needs Etsy stays hidden until an Etsy URL is configured
    $$('[data-requires="etsy"]').forEach(function (el) { el.hidden = !cfg.etsyUrl; });
    $$('[data-requires="paypalme"]').forEach(function (el) { el.hidden = !(cfg.showPayPalMe && cfg.paypalMeUrl); });
    $$('[data-email]').forEach(function (el) {
      if (el.tagName === 'A') { el.href = 'mailto:' + cfg.email; }
      el.textContent = cfg.email;
    });
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    var toggle = $('#navToggle'), links = $('#navLinks');
    if (!toggle) return;
    function set(open) {
      links.classList.toggle('open', open);
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }
    toggle.addEventListener('click', function () { set(!links.classList.contains('open')); });
    $$('a', links).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }

  /* ---------- Gallery + carousel ---------- */
  var data = { categories: [], vehicles: [] };
  var visible = [];
  var vIdx = 0, pIdx = 0;
  var dlg, lastFocus = null;

  function catInfo(id) {
    return data.categories.filter(function (c) { return c.id === id; })[0] || { id: id, label: id, badge: id };
  }
  function enc(src) { return encodeURI(src); }
  // Category id -> badge color class
  function badgeKey(id) { return { law: 'police', fire: 'fire', ems: 'ems', special: 'diamond' }[id] || 'default'; }

  function renderGrid(filter) {
    var grid = $('#galleryGrid');
    grid.innerHTML = '';
    visible = data.vehicles.filter(function (v) { return filter === 'all' || v.category === filter; });
    visible.forEach(function (v, i) {
      var cat = catInfo(v.category);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'vcard';
      b.setAttribute('aria-label', 'View photos: ' + v.title + (v.photos.length > 1 ? ' (' + v.photos.length + ' photos)' : ''));
      var first = v.photos[0] || {};
      var count = v.photos.length > 1 ? '<span class="count">' + v.photos.length + ' photos</span>' : '';
      b.innerHTML =
        '<div class="ph"><img loading="lazy" decoding="async" width="800" height="600" alt="">' + count + '</div>' +
        '<div class="vcap"><span class="badge badge-' + badgeKey(v.category) + '"></span>' +
        '<span class="vname"></span><span class="vagency"></span></div>';
      var img = $('img', b);
      img.src = enc(first.thumb || first.src || '');
      img.alt = first.alt || v.title;
      $('.badge', b).textContent = cat.badge || cat.label;
      $('.vname', b).textContent = v.title;
      $('.vagency', b).textContent = v.agency || '';
      b.addEventListener('click', function () { openViewer(i); });
      grid.appendChild(b);
    });
    var info = catInfo(filter);
    $('#galleryStatus').textContent = visible.length
      ? visible.length + ' model' + (visible.length === 1 ? '' : 's') + ' shown'
      : (info.empty || 'New photos are being added to this category.');
  }

  function renderFilters() {
    var bar = $('#filterBar');
    bar.innerHTML = '';
    var items = [{ id: 'all', label: 'All Models' }].concat(data.categories);
    items.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter-btn';
      b.textContent = c.label;
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        $$('.filter-btn', bar).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        renderGrid(c.id);
      });
      bar.appendChild(b);
    });
  }

  function preload(src) { if (src) { var i = new Image(); i.src = enc(src); } }

  function showPhoto(i) {
    var v = visible[vIdx], n = v.photos.length;
    pIdx = (i + n) % n;
    var p = v.photos[pIdx];
    var img = $('#vImg'), msg = $('#vMsg');
    msg.hidden = true; img.hidden = false;
    img.onerror = function () { img.hidden = true; msg.hidden = false; };
    img.src = enc(p.src);
    img.alt = p.alt || (v.title + (p.label ? ', ' + p.label : ''));
    $('#vCap').textContent = p.label || '';
    $('#vCount').textContent = 'Photo ' + (pIdx + 1) + ' of ' + n;
    $$('#vThumbs button').forEach(function (b, k) {
      if (k === pIdx) {
        b.setAttribute('aria-current', 'true');
        // keep the active thumbnail visible in a long strip (scrolls the strip only, not the page)
        var strip = b.parentNode;
        strip.scrollLeft = b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2;
      } else { b.removeAttribute('aria-current'); }
    });
    if (n > 1) { preload(v.photos[(pIdx + 1) % n].src); preload(v.photos[(pIdx - 1 + n) % n].src); }
  }

  function fillViewer() {
    var v = visible[vIdx], cat = catInfo(v.category), n = v.photos.length;
    $('#vTitle').textContent = v.title;
    var badge = $('#vBadge');
    badge.textContent = cat.badge || cat.label;
    badge.className = 'badge badge-' + badgeKey(v.category);
    $('#vAgency').textContent = v.agency || '';
    $('#vDesc').textContent = v.description || '';
    dlg.classList.toggle('single', n < 2);
    var th = $('#vThumbs');
    th.innerHTML = '';
    if (n > 1) {
      v.photos.forEach(function (p, k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Show photo ' + (k + 1) + (p.label ? ': ' + p.label : ''));
        var im = document.createElement('img');
        im.loading = 'lazy'; im.alt = ''; im.src = enc(p.thumb || p.src);
        b.appendChild(im);
        b.addEventListener('click', function () { showPhoto(k); });
        th.appendChild(b);
      });
    }
    var ebay = $('#vEbay');
    if (v.ebay) { ebay.href = v.ebay; ebay.hidden = false; } else { ebay.hidden = true; }
    $('#vVehNav').hidden = visible.length < 2;
    showPhoto(0);
  }

  function openViewer(i) {
    vIdx = i;
    lastFocus = document.activeElement;
    fillViewer();
    if (typeof dlg.showModal === 'function') { dlg.showModal(); } else { dlg.setAttribute('open', ''); }
  }
  function closeViewer() {
    if (dlg.open) { dlg.close(); }
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }
  function moveVehicle(d) { vIdx = (vIdx + d + visible.length) % visible.length; fillViewer(); }

  function initViewer() {
    dlg = $('#viewer');
    $('#vClose').addEventListener('click', closeViewer);
    $('#vPrev').addEventListener('click', function () { showPhoto(pIdx - 1); });
    $('#vNext').addEventListener('click', function () { showPhoto(pIdx + 1); });
    $('#vPrevVeh').addEventListener('click', function () { moveVehicle(-1); });
    $('#vNextVeh').addEventListener('click', function () { moveVehicle(1); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeViewer(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showPhoto(pIdx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showPhoto(pIdx + 1); }
    });
    // Touch / pointer swipe on the photo
    var stage = $('#vStage'), sx = null, sy = null;
    stage.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    stage.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      sx = sy = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) { showPhoto(pIdx + (dx < 0 ? 1 : -1)); }
    });
    stage.addEventListener('pointercancel', function () { sx = sy = null; });
    // "Request one like this" pre-fills the form
    $('#vRequest').addEventListener('click', function () {
      var v = visible[vIdx];
      var msg = $('#message');
      if (msg && !msg.value) { msg.value = 'I’m interested in a build similar to: ' + v.title + '.\n'; }
      closeViewer();
    });
  }

  function initGallery() {
    initViewer();
    fetch('data/vehicles.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        data.categories = j.categories || [];
        data.vehicles = (j.vehicles || []).filter(function (v) { return v.photos && v.photos.length; });
        renderFilters();
        renderGrid('all');
      })
      .catch(function () {
        $('#galleryStatus').innerHTML = 'The gallery could not be loaded right now. Please refresh, or see our latest builds on <a href="' + (cfg.ebayUrl || '#') + '" target="_blank" rel="noopener">eBay</a>.';
      });
  }

  /* ---------- Request form ---------- */
  function initForm() {
    var form = $('#contactForm');
    if (!form) return;
    var ok = $('#formOk'), err = $('#formErr'), note = $('#formNote');
    var btn = $('button[type="submit"]', form);

    function summary(fd) {
      var f = function (k) { return (fd.get(k) || '').toString().trim(); };
      return [
        'CUSTOM BUILD REQUEST',
        'Name: ' + f('first_name') + ' ' + f('last_name'),
        'Email: ' + f('email'),
        'Phone: ' + f('phone'),
        'Ordering as: ' + f('order_type'),
        'Department / agency: ' + f('department'),
        'City / state: ' + f('city_state'),
        'Vehicle type: ' + f('vehicle_type'),
        'Make / model / year: ' + f('vehicle_details'),
        'Quantity: ' + f('quantity'),
        'Unit number / ID: ' + f('unit_number'),
        'Desired timeframe: ' + f('timeframe'),
        '',
        'Customization requests / notes:',
        f('message'),
        '',
        '(I will email reference photos separately.)'
      ].join('\n');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      ok.classList.remove('show'); err.classList.remove('show');
      var fd = new FormData(form);
      if (fd.get('_gotcha')) { return; } // honeypot: bots fill this hidden field
      if (!cfg.formEndpoint) {
        // Form service not configured yet: open the visitor's email app, pre-filled.
        var subject = 'Custom build request' + (fd.get('department') ? ' - ' + fd.get('department') : '');
        window.location.href = 'mailto:' + cfg.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(summary(fd));
        note.textContent = 'Your email app should have opened with your request filled in. Press send there to submit it. If nothing opened, email us at ' + cfg.email + '.';
        note.classList.add('show');
        return;
      }
      var label = btn.textContent;
      btn.textContent = 'Sending…'; btn.disabled = true;
      fd.append('_subject', 'Custom build request - Preferred Customs');
      fetch(cfg.formEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('bad');
          form.reset();
          ok.classList.add('show');
          btn.hidden = true;
        })
        .catch(function () {
          btn.textContent = label; btn.disabled = false;
          err.classList.add('show');
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLinks(); initNav(); initGallery(); initForm();
  });
})();
