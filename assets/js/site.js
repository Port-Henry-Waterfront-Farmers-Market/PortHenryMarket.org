(function () {
  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var S = window.SEASON;
  if (!S) return;
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function parse(d) { var p = d.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var fridays = S.fridays.map(function (f) { f.d = parse(f.date); return f; });

  function bandLabel(f) { return f.band ? f.band : 'Band to be announced'; }
  function badge(f) { return '<div class="date-badge"><span class="m">' + SHORT[f.d.getMonth()] + '</span><span class="d">' + f.d.getDate() + '</span></div>'; }
  function chips(f) {
    var out = '<span class="chip music">🎵 ' + esc(f.band ? f.band : 'Live music') + '</span>';
    f.events.forEach(function (e) { out += '<span class="chip ' + esc(e.type) + '">' + e.icon + ' ' + esc(e.name) + '</span>'; });
    return '<div class="chips">' + out + '</div>';
  }

  // Next market Friday
  var next = fridays.filter(function (f) { return f.d >= today; })[0];
  var nextEl = document.getElementById('next-friday');
  if (nextEl) {
    if (next) {
      var title = next.events.length ? next.events.map(function (e) { return e.icon + ' ' + e.name; }).join(' · ') : 'Market + Live Music';
      nextEl.innerHTML = badge(next) +
        '<div><p class="eyebrow" style="margin:0 0 .2rem">' + (next === fridays[0] ? 'Opening night' : 'Next market Friday') + '</p>' +
        '<h2>' + esc(title) + '</h2>' +
        '<p>🎵 ' + esc(bandLabel(next)) + (next.genre ? ' · ' + esc(next.genre) : '') + ' &nbsp;·&nbsp; ' + esc(S.hours) + '</p></div>' +
        '<a class="btn btn-primary" href="' + (S.base || '') + '/calendar">See the full season</a>';
    } else {
      nextEl.innerHTML = '<div><h2>See you next summer!</h2><p>The ' + S.year + ' season has wrapped. Thanks for a great year on the waterfront.</p></div>';
    }
  }

  // Upcoming list
  document.querySelectorAll('[data-upcoming]').forEach(function (el) {
    var n = +el.getAttribute('data-upcoming') || 99;
    var list = fridays.filter(function (f) { return f.d >= today; }).slice(0, n);
    if (!list.length) list = fridays.slice(-n);
    el.innerHTML = list.map(function (f) {
      return '<div class="up-row">' + badge(f) + '<div><h3>' + MONTHS[f.d.getMonth()] + ' ' + f.d.getDate() + '</h3><p>' + esc(S.hours) + (f.note ? ' · ' + esc(f.note) : '') + '</p></div>' + chips(f) + '</div>';
    }).join('');
  });

  // Month calendar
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
  var byDate = {}; fridays.forEach(function (f) { byDate[f.date] = f; });

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function renderMonth() {
    var k = months[idx], y = Math.floor(k / 12), m = k % 12;
    titleEl.textContent = MONTHS[m] + ' ' + y;
    prev.disabled = idx === 0; nextBtn.disabled = idx === months.length - 1;
    var html = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(function (d) { return '<div class="cal-dow">' + d + '</div>'; }).join('');
    var first = new Date(y, m, 1).getDay();
    var days = new Date(y, m + 1, 0).getDate();
    for (var i = 0; i < first; i++) html += '<div class="cal-day empty"></div>';
    for (var d = 1; d <= days; d++) {
      var key = y + '-' + pad(m + 1) + '-' + pad(d);
      var f = byDate[key];
      var isToday = new Date(y, m, d).getTime() === today.getTime();
      if (f) {
        var what = '<span class="' + (f.band ? 'band' : 'band tbd') + '">🎵 ' + esc(bandLabel(f)) + '</span>';
        f.events.forEach(function (e) { what += '<span class="ev">' + e.icon + ' ' + esc(e.name) + '</span>'; });
        html += '<div class="cal-day market' + (isToday ? ' today' : '') + '" aria-label="' + esc(MONTHS[m] + ' ' + d + ': market 5 to 8 PM, ' + bandLabel(f)) + '"><span class="num">' + d + '</span><div class="what">' + what + '</div></div>';
      } else {
        html += '<div class="cal-day' + (isToday ? ' today' : '') + '"><span class="num">' + d + '</span></div>';
      }
    }
    gridEl.innerHTML = html;
  }
  function renderList() {
    listEl.innerHTML = fridays.map(function (f) {
      return '<div class="up-row">' + badge(f) + '<div><h3>Friday, ' + MONTHS[f.d.getMonth()] + ' ' + f.d.getDate() + '</h3><p>' + esc(S.hours) + (f.note ? ' · ' + esc(f.note) : '') + '</p></div>' + chips(f) + '</div>';
    }).join('');
  }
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
