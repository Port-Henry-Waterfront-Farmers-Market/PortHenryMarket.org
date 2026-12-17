(function () {
  // ---- Mobile nav ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var header = document.querySelector('.site-header');
  function setNav(open) {
    if (open && header) nav.style.setProperty('--nav-top', Math.max(0, header.getBoundingClientRect().bottom) + 'px');
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); toggle.focus(); } });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1100 && nav.classList.contains('open')) setNav(false); });
  }

  var S = window.SEASON;
  if (!S) return;
  var base = S.base || '';
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function parse(d) { var p = d.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var fridays = S.fridays.map(function (f) { f.d = parse(f.date); return f; });
  var upcoming = fridays.filter(function (f) { return f.d >= today; });
  var next = upcoming[0];

  function bandLabel(f) { return f.band ? f.band : 'Band to be announced'; }
  function badge(f) { return '<div class="date-badge" aria-hidden="true"><span class="w">Fri</span><span class="m">' + SHORT[f.d.getMonth()] + '</span><span class="d">' + f.d.getDate() + '</span></div>'; }
  function bandHtml(f) {
    var name = f.band ? (f.band_url ? '<a href="' + esc(f.band_url) + '" rel="noopener">' + esc(f.band) + '</a>' : esc(f.band)) : '<span class="tbd">Band to be announced</span>';
    return name;
  }
  function chips(f) {
    if (!f.events.length) return '';
    var out = '';
    f.events.forEach(function (e) { out += '<span class="chip ' + esc(e.type) + '">' + e.icon + ' ' + esc(e.name) + '</span>'; });
    return '<div class="chips">' + out + '</div>';
  }
  function row(f) {
    var meta = 'Friday, ' + MONTHS[f.d.getMonth()] + ' ' + f.d.getDate() + ' · ' + esc(S.hours) + (f.genre ? ' · ' + esc(f.genre) : '') + (f.note ? ' · ' + esc(f.note) : '');
    return '<div class="up-row' + (f === next ? ' is-next' : '') + '">' + badge(f) +
      '<div><h3><span class="sr-only">Friday, ' + MONTHS[f.d.getMonth()] + ' ' + f.d.getDate() + ': </span>' + bandHtml(f) + '</h3><p>' + meta + '</p></div>' + chips(f) + '</div>';
  }

  // ---- Next market Friday ----
  var nextEl = document.getElementById('next-friday');
  if (nextEl) {
    if (next) {
      var title = next.events.length ? next.events.map(function (e) { return e.name; }).join(' + ') : 'Market + live music';
      var label = next === fridays[0] ? 'Opening night' : 'Next market Friday';
      nextEl.innerHTML = badge(next) +
        '<div><p class="eyebrow">' + label + '</p>' +
        '<h2>' + esc(title) + '</h2>' +
        '<p>On stage: ' + esc(bandLabel(next)) + (next.genre ? ' (' + esc(next.genre) + ')' : '') + ' · ' + esc(S.hours) + ' · Free</p></div>' +
        '<a class="btn btn-gold" href="' + base + '/calendar">See the full season</a>';
    } else {
      nextEl.innerHTML = '<div><h2>See you next summer!</h2><p>The ' + S.year + ' season has wrapped. Thanks for a great year on the waterfront.</p></div>';
    }
  }

  // ---- Upcoming lists ----
  document.querySelectorAll('[data-upcoming]').forEach(function (el) {
    var n = +el.getAttribute('data-upcoming') || 99;
    var list = upcoming.slice(0, n);
    if (!list.length) list = fridays.slice(-n);
    el.innerHTML = list.map(row).join('');
  });

  // ---- Season calendar ----
  var cal = document.getElementById('calendar');
  if (!cal) return;
  var months = [];
  fridays.forEach(function (f) { var k = f.d.getFullYear() * 12 + f.d.getMonth(); if (months.indexOf(k) < 0) months.push(k); });
  var idx = 0;
  var startK = today.getFullYear() * 12 + today.getMonth();
  if (months.indexOf(startK) >= 0) idx = months.indexOf(startK);
  else if (startK > months[months.length - 1]) idx = months.length - 1;

  var titleEl = document.getElementById('cal-title');
  var prev = document.getElementById('cal-prev');
  var nextBtn = document.getElementById('cal-next');
  var gridEl = document.getElementById('cal-grid');
  var listEl = document.getElementById('cal-list');
  var tabsEl = document.getElementById('cal-months');
  var byDate = {}; fridays.forEach(function (f) { byDate[f.date] = f; });

  if (tabsEl) {
    tabsEl.innerHTML = months.map(function (k, i) { return '<button type="button" data-i="' + i + '">' + MONTHS[k % 12] + '</button>'; }).join('');
    tabsEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { idx = +b.getAttribute('data-i'); renderMonth(); } });
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function renderMonth() {
    var k = months[idx], y = Math.floor(k / 12), m = k % 12;
    titleEl.textContent = MONTHS[m] + ' ' + y;
    prev.disabled = idx === 0; nextBtn.disabled = idx === months.length - 1;
    if (tabsEl) tabsEl.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-current', i === idx ? 'true' : 'false'); });
    var html = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(function (d) { return '<div class="cal-dow' + (d === 'Fri' ? ' fri' : '') + '" aria-hidden="true">' + d + '</div>'; }).join('');
    var first = new Date(y, m, 1).getDay();
    var days = new Date(y, m + 1, 0).getDate();
    for (var i = 0; i < first; i++) html += '<div class="cal-day empty" aria-hidden="true"></div>';
    for (var d = 1; d <= days; d++) {
      var key = y + '-' + pad(m + 1) + '-' + pad(d);
      var f = byDate[key];
      var dt = new Date(y, m, d);
      var cls = (dt.getTime() === today.getTime() ? ' today' : '') + (dt < today ? ' past' : '');
      if (f) {
        var what = '<span class="' + (f.band ? 'band' : 'band tbd') + '">🎵 ' + esc(bandLabel(f)) + '</span>';
        var label = 'Friday, ' + MONTHS[m] + ' ' + d + ': market and live music, ' + S.hours + '. ' + bandLabel(f) + '.';
        f.events.forEach(function (e) { what += '<span class="ev ' + esc(e.type) + '">' + e.icon + ' ' + esc(e.name) + '</span>'; label += ' ' + e.name + '.'; });
        html += '<div class="cal-day market' + cls + '" role="group" aria-label="' + esc(label) + '"><span class="num" aria-hidden="true">' + d + '</span><div class="what" aria-hidden="true">' + what + '</div></div>';
      } else {
        html += '<div class="cal-day' + cls + '" aria-hidden="true"><span class="num">' + d + '</span></div>';
      }
    }
    gridEl.innerHTML = html;
  }
  function renderList() { listEl.innerHTML = fridays.map(row).join(''); }
  prev.addEventListener('click', function () { if (idx > 0) { idx--; renderMonth(); } });
  nextBtn.addEventListener('click', function () { if (idx < months.length - 1) { idx++; renderMonth(); } });
  document.querySelectorAll('.view-toggle button').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-view');
      document.querySelectorAll('.view-toggle button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.getElementById('cal-month-view').hidden = v !== 'month';
      listEl.hidden = v !== 'list';
    });
  });
  renderMonth(); renderList();
  if (window.matchMedia('(max-width: 600px)').matches) { var lb = document.querySelector('.view-toggle [data-view="list"]'); if (lb) lb.click(); }
})();
