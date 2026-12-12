(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var MAP_PATH =
    'M386.9,598.1L385.7,597.3L384.5,599.1L386.1,602.4L386.9,598.1Z M127.3,500.2L126.5,496.1L123.8,494.4L124.0,497.9' +
    'L127.3,500.2Z M349.7,490.4L350.6,481.9L348.3,477.0L344.5,478.4L346.4,482.5L345.8,493.5L349.7,490.4Z M232.2,485' +
    '.0L234.0,481.3L232.8,475.3L228.5,482.2L229.3,484.5L232.2,485.0Z M241.9,479.5L240.4,475.2L238.5,478.4L241.9,479' +
    '.5Z M246.8,474.2L245.4,471.5L244.2,473.8L246.8,474.2Z M224.9,476.7L224.5,467.9L218.6,464.6L214.5,474.4L212.2,4' +
    '87.7L214.0,486.7L216.7,478.4L221.9,479.8L224.9,476.7Z M229.5,474.3L233.4,468.8L231.6,464.1L228.3,466.9L229.5,4' +
    '74.3Z M268.3,454.4L267.9,447.8L270.7,438.8L268.9,435.8L264.7,452.4L267.2,457.8L268.3,454.4Z M292.3,408.0L293.1' +
    ',414.7L298.9,418.0L298.7,410.9L292.3,408.0Z M312.6,412.7L309.2,408.4L301.0,406.1L306.3,413.0L305.6,426.2L313.5' +
    ',431.6L316.6,437.3L321.6,432.9L319.2,421.8L312.6,412.7Z M276.3,401.0L275.5,403.9L278.1,408.2L277.9,413.3L280.3' +
    ',415.7L285.2,415.9L288.2,411.8L286.1,406.8L280.9,402.2L276.3,401.0Z M298.8,404.1L293.5,398.3L288.8,397.0L288.3' +
    ',399.1L292.9,402.5L296.7,404.6L298.8,404.1Z M299.5,396.9L304.5,401.5L305.0,399.9L302.3,397.0L299.5,396.9Z M239' +
    '.7,470.7L252.0,461.8L256.9,455.1L257.4,445.8L262.0,423.7L251.8,411.4L247.6,395.0L241.9,395.6L236.6,400.5L233.7' +
    ',407.1L238.9,416.3L243.1,432.1L242.5,448.6L236.2,458.3L238.5,461.7L237.2,466.1L238.1,470.1L239.7,470.7Z M168.6' +
    ',148.8L167.9,144.4L172.1,119.4L168.2,113.0L170.3,109.4L167.6,103.8L173.5,94.7L168.1,91.6L171.2,89.3L168.3,88.2' +
    'L164.8,83.1L165.7,79.3L161.0,72.3L155.3,72.8L155.6,66.4L152.5,65.4L148.0,71.9L147.8,78.2L148.7,80.3L149.9,77.1' +
    'L151.5,76.8L152.3,81.7L145.4,84.7L146.6,91.9L143.8,91.8L141.5,87.9L136.3,87.4L133.2,83.0L131.5,86.7L129.3,87.5' +
    'L117.9,81.5L118.8,80.4L116.1,77.3L109.9,74.4L107.6,70.9L107.7,64.8L104.8,62.1L104.7,60.4L108.8,57.9L103.4,55.8' +
    'L103.4,52.4L105.1,51.1L103.3,49.8L97.6,49.2L91.7,45.1L87.7,47.4L85.8,51.3L88.3,54.4L93.9,55.3L93.4,59.6L96.8,6' +
    '0.0L100.0,64.9L92.2,65.3L85.9,60.6L82.5,67.0L79.0,63.1L79.4,59.3L73.8,57.7L73.8,54.4L69.7,55.0L68.3,53.7L69.5,' +
    '53.2L68.8,50.0L63.2,47.2L60.9,42.3L59.5,45.6L58.3,45.3L53.9,42.2L53.5,40.2L51.3,40.3L50.2,37.4L45.6,36.5L44.5,' +
    '27.6L40.9,31.2L36.7,39.6L35.9,44.6L38.8,46.0L40.4,42.8L44.2,44.9L47.8,44.5L52.4,52.8L50.3,54.3L46.9,53.3L42.9,' +
    '58.7L38.8,59.5L37.4,63.2L38.5,66.8L37.0,68.5L30.9,70.7L28.0,70.1L27.2,73.6L23.3,76.0L21.3,79.7L23.0,85.5L22.1,' +
    '87.7L18.6,88.4L17.6,92.8L15.3,94.8L15.9,104.6L21.2,109.2L23.4,106.6L26.9,108.4L29.1,105.5L39.7,116.8L45.6,120.' +
    '7L46.6,126.8L50.8,128.6L56.2,134.8L61.4,134.7L68.0,137.2L74.0,135.2L74.6,132.0L78.2,132.4L79.7,144.4L84.6,151.' +
    '3L92.3,153.6L93.1,157.0L90.9,158.4L89.1,166.1L82.1,163.6L76.7,165.8L69.3,162.8L60.6,163.7L59.0,166.1L55.2,165.' +
    '7L52.3,163.0L47.5,164.4L48.4,167.6L45.8,170.6L46.6,175.3L45.0,176.0L46.4,180.7L44.0,182.1L42.1,186.9L37.4,188.' +
    '8L37.4,194.8L34.3,195.4L31.2,193.8L27.9,188.0L23.6,186.4L18.6,190.7L20.8,192.2L21.9,197.7L14.1,204.4L10.0,213.' +
    '1L16.7,222.2L16.7,227.0L24.7,233.8L33.9,235.2L54.9,248.5L59.7,247.7L63.3,249.7L66.8,246.5L70.2,249.0L72.3,253.' +
    '2L69.5,265.7L70.1,269.5L73.5,273.6L72.1,277.0L73.7,285.9L66.3,290.7L63.0,289.3L60.2,291.3L62.1,297.3L58.7,299.' +
    '2L60.4,302.3L58.5,306.6L59.6,310.2L57.0,310.6L75.0,327.1L76.5,330.6L73.2,335.0L72.1,349.2L77.6,352.7L81.1,350.' +
    '4L93.5,354.8L89.5,361.8L84.8,364.0L87.3,371.0L84.3,376.3L84.3,379.7L87.2,381.7L84.5,383.2L92.2,389.7L89.0,396.' +
    '1L88.8,399.4L92.8,403.5L90.2,408.2L93.0,412.6L92.3,416.9L96.5,425.5L95.4,435.7L96.6,442.2L103.4,450.5L104.4,45' +
    '5.3L99.2,461.3L104.6,471.6L104.6,480.2L109.1,490.8L113.8,491.6L114.8,496.4L116.8,498.1L113.8,503.5L114.4,505.3' +
    'L115.7,506.5L122.3,504.6L122.1,493.3L125.8,480.6L129.0,480.2L126.3,487.6L131.7,498.6L135.5,496.9L139.3,490.4L1' +
    '35.9,486.2L140.8,478.7L142.9,470.7L144.8,471.3L145.3,477.0L143.8,491.9L147.2,499.1L150.8,498.4L149.1,494.2L157' +
    '.4,494.0L158.4,492.1L154.8,487.1L170.8,487.1L172.7,483.9L171.9,462.2L174.6,459.9L174.9,451.1L180.1,470.7L182.6' +
    ',471.1L182.8,465.7L185.1,462.8L188.0,462.1L185.7,470.8L191.1,474.0L186.0,476.6L187.6,483.4L186.4,485.5L198.4,4' +
    '90.8L207.3,487.4L207.6,482.1L212.1,476.0L212.7,467.7L218.0,461.3L228.9,463.0L232.8,459.8L232.7,456.5L240.5,433' +
    '.5L240.2,428.6L235.4,426.3L235.5,419.1L229.8,414.3L227.8,405.6L228.2,403.3L230.6,402.6L243.4,390.3L243.6,388.0' +
    'L242.8,385.5L220.2,372.2L227.4,365.7L230.3,366.5L232.9,370.4L235.5,369.1L252.8,387.1L255.8,398.1L266.2,416.1L2' +
    '72.8,422.0L276.7,434.5L273.4,458.8L274.8,461.3L282.3,459.7L284.7,453.5L283.9,433.4L281.1,425.0L273.3,417.9L275' +
    '.7,409.7L270.3,388.5L277.5,394.0L283.6,393.2L286.7,390.1L300.0,395.7L304.7,391.3L307.9,396.2L313.8,396.5L317.8' +
    ',403.6L330.1,418.0L337.6,434.2L338.2,441.1L351.9,465.5L353.7,478.4L352.8,490.3L350.3,498.3L351.4,517.9L360.1,5' +
    '18.4L359.5,529.7L363.8,541.1L365.4,550.8L377.2,568.8L380.0,577.7L390.8,592.2L383.3,565.7L383.9,558.8L377.6,550' +
    '.6L379.7,546.4L379.0,534.8L382.7,531.0L384.5,526.1L388.4,526.3L390.2,521.4L392.3,520.9L399.5,532.2L409.1,531.5' +
    'L409.7,537.2L412.5,542.6L415.6,542.4L420.0,537.1L414.2,516.7L412.8,492.6L416.2,480.5L409.7,456.6L412.6,458.3L4' +
    '13.1,449.4L406.6,417.0L405.9,400.2L400.4,395.3L399.5,384.5L393.7,379.1L394.3,367.1L391.5,360.6L391.1,350.7L394' +
    '.5,344.8L392.1,342.1L393.4,337.9L387.8,328.4L384.3,311.8L385.0,306.3L382.7,303.1L378.9,311.4L378.6,305.2L374.5' +
    ',302.2L368.6,305.6L365.8,311.3L361.0,309.6L358.1,303.3L355.6,303.1L352.8,305.5L356.5,322.4L355.3,331.9L349.2,3' +
    '31.4L340.4,346.5L340.4,351.9L343.7,358.7L342.9,364.3L335.0,374.4L327.6,377.0L325.8,375.8L323.0,377.2L319.1,373' +
    '.4L317.4,356.4L310.6,349.0L307.5,348.6L306.8,350.5L305.9,359.1L307.4,366.7L302.7,363.5L297.3,339.5L292.6,327.6' +
    'L288.3,322.0L285.4,313.0L288.7,310.3L287.1,300.3L291.9,299.5L292.2,283.6L297.5,278.4L303.9,279.5L305.8,277.7L3' +
    '06.9,272.7L305.1,267.5L308.8,266.0L319.3,270.8L326.7,270.3L327.3,258.7L328.7,258.1L339.0,263.4L339.0,255.4L349' +
    '.4,261.4L350.9,260.8L352.9,257.6L352.6,246.0L360.5,243.6L358.6,240.7L367.7,240.8L373.4,238.3L370.9,227.8L376.5' +
    ',221.4L380.0,209.6L384.2,204.5L383.3,197.3L387.7,194.6L401.2,193.3L401.6,185.2L397.4,183.4L397.2,180.4L390.5,1' +
    '76.2L388.9,172.6L381.5,172.3L367.0,162.5L346.0,166.0L337.8,165.2L330.9,168.4L323.5,165.8L315.4,168.5L305.8,164' +
    '.4L301.0,165.7L295.8,162.2L274.1,163.9L266.9,167.6L252.2,165.1L244.3,166.6L217.5,166.8L195.1,160.1L177.8,152.3' +
    'L171.2,154.0L168.9,153.1L168.6,148.8Z';
  var DIVS = [{"k":"rangpur","n":"Rangpur","x":120.1,"y":111.6},{"k":"rajshahi","n":"Rajshahi","x":63.0,"y":243.9},{"k":"mymensingh","n":"Mymensingh","x":220.7,"y":207.1},{"k":"sylhet","n":"Sylhet","x":347.8,"y":193.0},{"k":"dhaka","n":"Dhaka","x":220.0,"y":296.9},{"k":"khulna","n":"Khulna","x":143.4,"y":389.3},{"k":"barishal","n":"Barishal","x":214.8,"y":403.2},{"k":"chattogram","n":"Chattogram","x":340.3,"y":436.1}];
  var VB = '0 0 430 630';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Number(n || 0).toLocaleString('en-US'); }

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('bdv-in', 'in');
      en.target.querySelectorAll('[data-bdv-count]').forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.18 }) : null;
  function watch(el) { if (!el) return; if (io) io.observe(el); else { el.classList.add('bdv-in', 'in'); el.querySelectorAll('[data-bdv-count]').forEach(countUp); } }

  function countUp(el) {
    if (el.dataset.bdvDone) return;
    el.dataset.bdvDone = '1';
    var target = parseFloat(el.getAttribute('data-bdv-count')) || 0;
    var dec = parseInt(el.getAttribute('data-bdv-dec') || '0', 10);
    var show = function (v) { el.textContent = dec ? v.toFixed(dec) : fmt(Math.round(v)); };
    if (reduced || target === 0) { show(target); return; }
    var dur = 1300, t0 = performance.now();
    (function tick(now) {
      var p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      show(target * e);
      if (p < 1) requestAnimationFrame(tick); else show(target);
    })(t0);
  }


  function divKey(name) {
    var n = String(name || '').toLowerCase().replace(/\s*division\s*/g, '').trim();
    if (n.indexOf('chitt') === 0 || n.indexOf('chatt') === 0) return 'chattogram';
    if (n.indexOf('baris') === 0) return 'barishal';
    return n;
  }
  function tierOf(c, max) {
    if (!c) return 'none';
    var r = c / (max || 1);
    return r >= 0.66 ? 'high' : r >= 0.33 ? 'med' : 'low';
  }
  var TIER_LABEL = { high: 'High concentration', med: 'Medium concentration', low: 'Low concentration', none: 'No reports yet' };

  function heroArt(hero) {
    var dots = DIVS.map(function (d, i) {
      return '<g class="bdv-dot" style="--d:' + (i * 0.55).toFixed(2) + 's"><circle class="bdv-ring" cx="' + d.x + '" cy="' + d.y + '" r="5"/><circle cx="' + d.x + '" cy="' + d.y + '" r="3.2"/></g>';
    }).join('');
    var art = document.createElement('div');
    art.className = 'bdv-hero-art';
    art.setAttribute('aria-hidden', 'true');
    art.innerHTML =
      '<div class="bdv-map-wrap"><svg class="bdv-hero-map" viewBox="' + VB + '" preserveAspectRatio="xMidYMid meet">' +
        '<defs><linearGradient id="bdvStroke" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#27e0a3"/><stop offset=".55" stop-color="#7fe9c1"/><stop offset="1" stop-color="#ff5a6c"/></linearGradient>' +
        '<radialGradient id="bdvFill" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#00b97f" stop-opacity=".16"/><stop offset="1" stop-color="#00b97f" stop-opacity=".02"/></radialGradient></defs>' +
        '<path class="bdv-map-fill" d="' + MAP_PATH + '"/>' +
        '<path class="bdv-map-line" pathLength="1" d="' + MAP_PATH + '"/>' + dots +
      '</svg></div>' +
      '<img class="bdv-float bdv-f1" src="/img/alpona.svg" alt="">' +
      '<img class="bdv-float bdv-f2" src="/img/alpona.svg" alt="">' +
      '<img class="bdv-float bdv-f3" src="/img/alpona.svg" alt="">' +
      '<svg class="bdv-rickshaw" viewBox="0 0 150 80"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="58" r="14"/><circle cx="104" cy="58" r="14"/><path d="M30 58h40l24-30H62L50 44"/><path d="M104 58l12-34"/></g><path d="M52 22q18-22 50-4l-7 14H58Z" fill="currentColor"/></svg>' +
      '<svg class="bdv-paddy" viewBox="0 0 600 70" preserveAspectRatio="none"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
        (function () { var s = ''; for (var i = 0; i < 40; i++) { var x = 8 + i * 15, h = 26 + ((i * 37) % 28); s += '<path d="M' + x + ' 70q' + (i % 2 ? 6 : -6) + ' -' + (h / 2) + ' 2 -' + h + '"/><path d="M' + (x + 2) + ' ' + (70 - h) + 'q5 -4 7 -1M' + (x + 2) + ' ' + (70 - h + 8) + 'q5 -4 7 -1"/>'; } return s; })() +
      '</g></svg>' +
      '<div class="bdv-waves"><svg viewBox="0 0 1200 60" preserveAspectRatio="none"><path class="bdv-w1" d="M0 30Q75 6 150 30T300 30T450 30T600 30T750 30T900 30T1050 30T1200 30V60H0Z"/><path class="bdv-w2" d="M0 36Q75 14 150 36T300 36T450 36T600 36T750 36T900 36T1050 36T1200 36V60H0Z"/></svg></div>';
    hero.insertBefore(art, hero.firstChild);

    if (!reduced && window.matchMedia('(hover: hover)').matches) {
      var wrap = art.querySelector('.bdv-map-wrap'), raf = 0, mx = 0, my = 0;
      hero.addEventListener('mousemove', function (e) {
        var r = hero.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width - 0.5); my = ((e.clientY - r.top) / r.height - 0.5);
        if (!raf) raf = requestAnimationFrame(function () { raf = 0; wrap.style.setProperty('--px', (mx * -16).toFixed(1) + 'px'); wrap.style.setProperty('--py', (my * -12).toFixed(1) + 'px'); });
      }, { passive: true });
      var sraf = 0;
      window.addEventListener('scroll', function () {
        if (sraf) return;
        sraf = requestAnimationFrame(function () { sraf = 0; var y = Math.min(window.scrollY, 700); art.style.setProperty('--sy', (y * 0.08).toFixed(1) + 'px'); });
      }, { passive: true });
    }
  }


  function head(title, no, extra) {
    return '<div class="section-head reveal bdv-head" style="' + (extra || 'margin-top:80px') + '"><h2>' + title + '</h2><span class="section-no">' + no + '</span></div>';
  }
  var alponaStrip = '<div class="bdv-alpona" aria-hidden="true"></div>';

  function heatSkeleton() {
    return alponaStrip + head('Issue Heatmap', '03·B / HEAT') +
      '<div class="bdv-heat reveal" id="bdvHeat" data-bdv-io>' +
        '<div class="bdv-heat-map" id="bdvHeatMap"><div class="bdv-skel">Loading live data…</div></div>' +
        '<div class="bdv-heat-side"><div class="bdv-legend">' +
          '<span><i class="t-high"></i>High</span><span><i class="t-med"></i>Medium</span><span><i class="t-low"></i>Low</span></div>' +
          '<ol class="bdv-rank" id="bdvRank"></ol>' +
          '<p class="bdv-note">Live from reported issues, by division. Hover a division to see its count.</p></div>' +
      '</div>';
  }
  function impactSkeleton() {
    return '<div class="bdv-impact reveal" id="bdvImpact" data-bdv-io></div>';
  }
  function journeySkeleton() {
    return head('Civic Impact Journey', '04·B / JOURNEY', 'margin-top:70px') +
      '<div class="bdv-journey reveal" id="bdvJourney" data-bdv-io></div>';
  }


  function renderHeat(stats) {
    var counts = {}; (stats.byDivision || []).forEach(function (x) { var k = divKey(x._id); if (k) counts[k] = (counts[k] || 0) + (x.count || 0); });
    var list = DIVS.map(function (d) { return { k: d.k, n: d.n, x: d.x, y: d.y, c: counts[d.k] || 0 }; });
    var max = Math.max.apply(null, list.map(function (d) { return d.c; }).concat([0]));
    var total = list.reduce(function (a, d) { return a + d.c; }, 0);
    list.forEach(function (d) { d.t = tierOf(d.c, max); d.r = max ? d.c / max : 0; });

    var blobs = list.map(function (d) {
      var rad = d.c ? 34 + 40 * d.r : 18;
      return '<g class="bdv-div t-' + d.t + '" data-div="' + d.k + '" tabindex="0">' +
        '<circle class="bdv-blob" cx="' + d.x + '" cy="' + d.y + '" r="' + rad.toFixed(0) + '" fill="url(#bdvG-' + d.t + ')"/>' +
        (d.c ? '<circle class="bdv-pulse" cx="' + d.x + '" cy="' + d.y + '" r="7"/>' : '') +
        '<circle class="bdv-core" cx="' + d.x + '" cy="' + d.y + '" r="' + (d.c ? 5.5 : 3.5) + '"/>' +
        '<circle class="bdv-hit" cx="' + d.x + '" cy="' + d.y + '" r="30"/></g>';
    }).join('');
    var defs = [['high', '#F42A41'], ['med', '#FF9A2E'], ['low', '#19c88a'], ['none', '#8aa89b']].map(function (t) {
      return '<radialGradient id="bdvG-' + t[0] + '"><stop offset="0" stop-color="' + t[1] + '" stop-opacity="' + (t[0] === 'none' ? '.25' : '.85') + '"/><stop offset=".55" stop-color="' + t[1] + '" stop-opacity="' + (t[0] === 'none' ? '.08' : '.28') + '"/><stop offset="1" stop-color="' + t[1] + '" stop-opacity="0"/></radialGradient>';
    }).join('');

    var mapEl = document.getElementById('bdvHeatMap');
    mapEl.innerHTML = '<svg viewBox="' + VB + '" class="bdv-heat-svg" role="img" aria-label="Bangladesh issue heatmap by division"><defs>' + defs + '</defs>' +
      '<path class="bdv-heat-land" d="' + MAP_PATH + '"/><path class="bdv-heat-edge" d="' + MAP_PATH + '"/>' + blobs + '</svg><div class="bdv-tip" id="bdvTip" role="tooltip"></div>';

    var sorted = list.slice().sort(function (a, b) { return b.c - a.c; });
    document.getElementById('bdvRank').innerHTML = sorted.map(function (d) {
      return '<li class="t-' + d.t + '" data-div="' + d.k + '"><span class="n">' + esc(d.n) + '</span><span class="c">' + fmt(d.c) + '</span><span class="bdv-bar"><i style="--w:' + Math.round(d.r * 100) + '%"></i></span></li>';
    }).join('');

    var heat = document.getElementById('bdvHeat'), tip = document.getElementById('bdvTip');
    var byKey = {}; list.forEach(function (d) { byKey[d.k] = d; });
    function show(k) {
      var d = byKey[k]; if (!d) return;
      heat.querySelectorAll('[data-div]').forEach(function (el) { el.classList.toggle('is-active', el.getAttribute('data-div') === k); });
      var share = total ? Math.round(d.c / total * 100) : 0;
      tip.innerHTML = '<b>' + esc(d.n) + '</b><span>' + fmt(d.c) + ' report' + (d.c === 1 ? '' : 's') + (total ? ' · ' + share + '%' : '') + '</span><em class="t-' + d.t + '">' + TIER_LABEL[d.t] + '</em>';
      tip.style.left = (d.x / 430 * 100) + '%'; tip.style.top = (d.y / 630 * 100) + '%';
      tip.classList.add('on');
    }
    function hide() { heat.querySelectorAll('.is-active').forEach(function (el) { el.classList.remove('is-active'); }); tip.classList.remove('on'); }
    heat.addEventListener('mouseover', function (e) { var t = e.target.closest('[data-div]'); if (t) show(t.getAttribute('data-div')); });
    heat.addEventListener('mouseleave', hide);
    heat.addEventListener('focusin', function (e) { var t = e.target.closest('[data-div]'); if (t) show(t.getAttribute('data-div')); });
    heat.addEventListener('focusout', hide);
    watch(heat);
    return { total: total, covered: list.filter(function (d) { return d.c > 0; }).length };
  }

  function renderImpact(stats, covered) {
    var total = stats.total || 0, res = stats.resolved || 0;
    var rate = total ? (res / total * 100) : 0;
    var tiles = [
      { ic: '📋', v: total, dec: 0, suf: '', lbl: 'Reports Received', w: 100 },
      { ic: '✅', v: res, dec: 0, suf: '', lbl: 'Issues Resolved', w: total ? res / total * 100 : 0 },
      { ic: '📈', v: rate, dec: 1, suf: '%', lbl: 'Resolution Rate', w: rate },
      { ic: '🗺️', v: covered, dec: 0, suf: '', lbl: 'Divisions Covered', w: covered / 8 * 100, sub: 'of 8' }
    ];
    var el = document.getElementById('bdvImpact');
    el.innerHTML = tiles.map(function (t) {
      return '<div class="bdv-tile"><span class="bdv-tile-ic">' + t.ic + '</span>' +
        '<div class="bdv-tile-num"><b data-bdv-count="' + t.v + '" data-bdv-dec="' + t.dec + '">0</b>' + (t.suf ? '<u>' + t.suf + '</u>' : '') + (t.sub ? '<small>' + t.sub + '</small>' : '') + '</div>' +
        '<div class="bdv-tile-lbl">' + t.lbl + '</div><div class="bdv-meter"><i style="--w:' + Math.max(0, Math.min(100, t.w)).toFixed(0) + '%"></i></div></div>';
    }).join('');
    watch(el);
  }

  function renderJourney(stats) {
    var by = {}; (stats.byStatus || []).forEach(function (x) { by[x._id] = x.count; });
    var g = function () { var s = 0; for (var i = 0; i < arguments.length; i++) s += by[arguments[i]] || 0; return s; };
    var steps = [
      { ic: '📝', t: 'Report', d: 'Citizens raise a public issue with location and photos.', n: stats.total || 0, l: 'received' },
      { ic: '🔍', t: 'Review', d: 'Authorities acknowledge and assess the problem.', n: g('Acknowledged', 'Under Assessment'), l: 'in review' },
      { ic: '🛠️', t: 'Action', d: 'A plan is made and work begins on the ground.', n: g('Action Planned', 'In Progress'), l: 'in action' },
      { ic: '🏁', t: 'Resolution', d: 'The issue is resolved and the citizen gives feedback.', n: g('Completed'), l: 'resolved' }
    ];
    var el = document.getElementById('bdvJourney');
    el.innerHTML = '<div class="bdv-track"><i class="bdv-track-fill"></i><i class="bdv-track-dot"></i></div><ol class="bdv-steps">' +
      steps.map(function (s, i) {
        return '<li style="--i:' + i + '"><span class="bdv-step-ic">' + s.ic + '<em>' + (i + 1) + '</em></span><h3>' + s.t + '</h3><p>' + s.d + '</p><span class="bdv-step-n"><b>' + fmt(s.n) + '</b> ' + s.l + '</span></li>';
      }).join('') + '</ol>';
    watch(el);
  }


  function enhance() {
    var hero = document.querySelector('#app .hero');
    if (!hero || hero.dataset.bdv) return;
    hero.dataset.bdv = '1';
    heroArt(hero);

    var liveHead = null;
    document.querySelectorAll('#app .section-head').forEach(function (h) { var t = h.querySelector('h2'); if (t && /live impact/i.test(t.textContent)) liveHead = h; });
    var statsGrid = document.getElementById('homeLiveStats');
    if (!liveHead || !statsGrid) return;

    liveHead.insertAdjacentHTML('beforebegin', heatSkeleton());
    liveHead.insertAdjacentHTML('afterend', impactSkeleton());
    statsGrid.insertAdjacentHTML('afterend', journeySkeleton());

    fetch('/api/reports/stats').then(function (r) { return r.ok ? r.json() : null; }).then(function (stats) {
      if (!document.getElementById('bdvHeat')) return;       // user navigated away
      stats = stats || { total: 0, resolved: 0, byDivision: [], byStatus: [] };
      var h = renderHeat(stats);
      renderImpact(stats, h.covered);
      renderJourney(stats);
    }).catch(function () {
      if (!document.getElementById('bdvHeat')) return;
      var s = { total: 0, resolved: 0, byDivision: [], byStatus: [] };
      var h = renderHeat(s); renderImpact(s, h.covered); renderJourney(s);
    });
  }

  function markNav() {
    var page = (location.hash || '#home').replace('#', '') || 'home';
    document.querySelectorAll('#navLinks a').forEach(function (a) {
      var m = /navigate\('([^']+)'/.exec(a.getAttribute('onclick') || '');
      a.classList.toggle('bdv-active', !!m && m[1] === page);
    });
  }
  var nav = document.getElementById('navbar');
  if (nav && !nav.querySelector('.bdv-nav-edge')) { var edge = document.createElement('div'); edge.className = 'bdv-nav-edge'; edge.setAttribute('aria-hidden', 'true'); nav.appendChild(edge); }

  function onChange() { enhance(); markNav(); }
  var app = document.getElementById('app');
  if (app) new MutationObserver(onChange).observe(app, { childList: true });
  window.addEventListener('hashchange', markNav);
  window.addEventListener('popstate', markNav);
  onChange();
  document.addEventListener('DOMContentLoaded', onChange);
})();
