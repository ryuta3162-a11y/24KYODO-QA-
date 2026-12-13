(function () {
  'use strict';

  var GUIDE_VARS = { app: 'APP_REGISTRATION_GUIDE', crowd: 'APP_CROWD_STATUS_GUIDE', pt: 'APP_PT_LINE_GUIDE', card: 'APP_CREDIT_CARD_GUIDE', option: 'APP_OPTION_GUIDE', corporate: 'APP_CORPORATE_SECTION', rejoin: 'APP_REJOIN_SECTION', campaign: 'APP_CAMPAIGN_APPLY_GUIDE', unpaid: 'APP_UNPAID_GUIDE', onlineLesson: 'APP_ONLINE_LESSON_GUIDE', dokodemoJoy: 'APP_DOKODEMO_JOY_GUIDE' };
  var META = window.QA_GUIDE_META || { groups: [], sections: {}, routes: {}, ui: { ja: {} }, otherGroupLabel: { ja: 'その他' } };

  var ICONS = {
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.8 14.6c2.3.2 4 1.8 4.6 4.6"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10.5 9.2 4.3 2.8-4.3 2.8z"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    alert: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.2v.3"/>',
    building: '<path d="M4.5 20.5v-15l8-2.5v17.5M12.5 8h7v12.5M2.5 20.5h19"/><path d="M8 8.5v.5M8 12v.5M8 15.5v.5M16 12v.5M16 15.5v.5"/>',
    refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4v4.5H15"/>',
    gift: '<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5v8h14v-8M12 8.5v12M12 8.5c-1.5-3.5-5.5-3.8-5.5-1.5 0 1.5 2.5 1.5 5.5 1.5zM12 8.5c1.5-3.5 5.5-3.8 5.5-1.5 0 1.5-2.5 1.5-5.5 1.5z"/>',
    dumbbell: '<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
    map: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    store: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5c0 1.7 1.3 2.8 2.7 2.8s2.6-1.1 2.6-2.8c0 1.7 1.2 2.8 2.7 2.8s2.7-1.1 2.7-2.8c0 1.7 1.2 2.8 2.6 2.8S20 11.2 20 9.5M5.5 12v8.5h13V12"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    line: '<path d="M12 4C7 4 3 7.2 3 11.2c0 3.6 3.2 6.6 7.5 7.1l-.5 2.7 3.6-2.6c4.4-.4 7.4-3.4 7.4-7.2C21 7.2 17 4 12 4z"/>'
  };

  var state = { active: null, fromList: false, pendingStepId: null };
  var groupsWrap = document.getElementById('topic-groups');
  var panel = document.getElementById('guide-panel');
  var pager = document.getElementById('pager');
  var mq = window.matchMedia('(max-width: 860px)');
  var revealObserver = null;

  function lang() { return window.JoyfitI18n ? JoyfitI18n.getLanguage() : 'ja'; }
  function loc(obj) { if (!obj) return ''; return obj[lang()] != null ? obj[lang()] : obj.ja; }
  function ui(key) { var dict = META.ui[lang()] || META.ui.ja; return dict[key] != null ? dict[key] : (META.ui.ja[key] || ''); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function html(tag, cls, value) { var n = el(tag, cls); n.innerHTML = value || ''; return n; }
  function icon(name, cls) { var s = '<svg class="' + (cls || 'icon') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.info) + '</svg>'; return s; }
  function iconEl(name, cls) { var w = el('span', (cls || 'icon-wrap')); w.innerHTML = icon(name); return w; }
  function asset(path) { if (!path) return ''; return /^https?:/.test(path) ? path : path.replace(/^\//, ''); }
  function sectionMeta(id) { return META.sections[id] || {}; }
  function sectionGuide(section) { var key = GUIDE_VARS[section.id]; return key && window[key] ? getQAGuide(key) : null; }
  function textOrHtml(cls, text) { if (!text) return null; return /<[a-z][^>]*>/i.test(text) ? html('p', cls, text) : el('p', cls, text); }

  function externalLink(key, label, cls) {
    var href = typeof resolveSiteLink === 'function' ? resolveSiteLink(key) : '#';
    if (!href || !/^https?:/.test(href)) return null;
    var a = el('a', cls || 'action-link');
    a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.appendChild(el('span', '', label || qaUi('detailsLink', '詳細はこちら')));
    a.insertAdjacentHTML('beforeend', icon(/line\.me/.test(href) ? 'line' : 'external'));
    return a;
  }
  function internalLink(panelId, label, stepId, cls) {
    var b = el('button', cls || 'action-link action-link--internal');
    b.type = 'button';
    b.appendChild(el('span', '', label));
    b.insertAdjacentHTML('beforeend', icon('chevron'));
    b.addEventListener('click', function () { openSection(panelId, { stepId: stepId }); });
    return b;
  }

  /* ---------- groups & order ---------- */
  function groupedSections() {
    var sections = getQASections();
    var byId = {}; sections.forEach(function (s) { byId[s.id] = s; });
    var used = {};
    var groups = META.groups.map(function (g) {
      var items = g.items.filter(function (id) { return byId[id]; }).map(function (id) { used[id] = true; return byId[id]; });
      return { id: g.id, icon: g.icon, label: loc(g.label), items: items };
    }).filter(function (g) { return g.items.length; });
    var rest = sections.filter(function (s) { return !used[s.id]; });
    if (rest.length) groups.push({ id: 'other', icon: 'info', label: loc(META.otherGroupLabel), items: rest });
    return groups;
  }
  function flatOrder() { var out = []; groupedSections().forEach(function (g) { g.items.forEach(function (s) { out.push({ section: s, group: g }); }); }); return out; }
  function displayId() { if (state.active) return state.active; var f = flatOrder(); return f.length ? f[0].section.id : null; }

  /* ---------- navigation ---------- */
  function renderNav() {
    var groups = groupedSections(); var total = 0;
    groupsWrap.innerHTML = '';
    groups.forEach(function (g) {
      var box = el('section', 'topic-group');
      var head = el('h3', 'topic-group-title');
      head.appendChild(el('span', '', g.label));
      box.appendChild(head);
      var list = el('ul', 'topic-list');
      g.items.forEach(function (section) {
        total++;
        var m = sectionMeta(section.id);
        var li = el('li');
        var a = el('a', 'topic-card');
        a.href = '#' + section.id; a.dataset.id = section.id;
        a.appendChild(iconEl(m.icon || 'info', 'topic-icon'));
        var body = el('span', 'topic-body');
        body.appendChild(el('span', 'topic-title', section.title));
        if (m.summary) body.appendChild(el('span', 'topic-sub', loc(m.summary)));
        a.appendChild(body);
        a.insertAdjacentHTML('beforeend', icon('chevron', 'icon topic-chevron'));
        a.addEventListener('click', function (e) { e.preventDefault(); state.fromList = mq.matches && !state.active; openSection(section.id); });
        li.appendChild(a); list.appendChild(li);
      });
      box.appendChild(list); groupsWrap.appendChild(box);
    });
    document.getElementById('topic-count').textContent = total;
  }
  function renderNavState() {
    var id = displayId();
    groupsWrap.querySelectorAll('.topic-card').forEach(function (a) {
      var on = a.dataset.id === id && (!mq.matches || state.active);
      a.classList.toggle('is-active', !!on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function openSection(id, opts) {
    opts = opts || {};
    state.pendingStepId = opts.stepId || null;
    if (location.hash === '#' + id) { route(true); return; }
    location.hash = id;
  }
  function backToList() {
    if (state.fromList) { state.fromList = false; history.back(); return; }
    history.pushState(null, '', location.pathname + location.search);
    route(false);
    window.scrollTo(0, 0);
  }

  function route(scroll) {
    var hash = decodeURIComponent(location.hash.slice(1));
    var valid = getQASections().some(function (s) { return s.id === hash; });
    var prev = state.active;
    state.active = valid ? hash : null;
    document.body.classList.toggle('view-detail', !!state.active);
    document.body.classList.toggle('view-list', !state.active);
    renderNavState(); renderPanel(); renderPager();
    if (scroll !== false && state.active && state.active !== prev) scrollToContent();
  }
  function scrollToContent() {
    var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (mq.matches) { window.scrollTo({ top: 0, behavior: 'auto' }); return; }
    var target = document.getElementById('guide-content');
    var top = target.getBoundingClientRect().top + window.scrollY - 16;
    if (window.scrollY > top) window.scrollTo({ top: top, behavior: smooth ? 'smooth' : 'auto' });
  }

  /* ---------- step carousel ---------- */
  function renderStepExtras(head, step) {
    if (step.instructionBox) {
      var ib = step.instructionBox; var box = el('div', 'field-box');
      box.appendChild(el('p', 'field-label', ui('fields')));
      if (ib.lead) box.appendChild(el('p', 'field-lead', ib.lead));
      var chips = el('ul', 'field-chips');
      (ib.fields || []).forEach(function (f) { chips.appendChild(el('li', '', f)); });
      box.appendChild(chips);
      if (ib.action) box.appendChild(html('p', 'field-action', qaFormatTapAction(ib.action)));
      head.appendChild(box);
    }
    if (step.closingHtml || step.closing) {
      var perm = el('div', 'permission-note');
      perm.insertAdjacentHTML('beforeend', icon('shield'));
      var pb = el('div');
      pb.appendChild(el('strong', '', ui('permission')));
      pb.appendChild(step.closingHtml ? html('p', '', step.closingHtml) : el('p', '', step.closing));
      perm.appendChild(pb); head.appendChild(perm);
    }
    if (step.linkKey) { var link = externalLink(step.linkKey, step.linkLabel, 'action-link action-link--sm'); if (link) head.appendChild(link); }
    if (step.afterClosing && step.afterClosing.panelLink) {
      var pl = step.afterClosing.panelLink; head.appendChild(internalLink(pl.panel, pl.label, null, 'action-link action-link--sm action-link--internal'));
    }
  }

  function renderSteps(parent, steps, title) {
    if (!steps || !steps.length) return;
    var wrap = el('section', 'steps-block reveal');
    var titleRow = el('div', 'block-title');
    titleRow.appendChild(el('h3', '', title || ui('steps')));
    titleRow.appendChild(el('span', 'block-badge', steps.length + ' STEP'));
    wrap.appendChild(titleRow);
    var carousel = el('div', 'step-carousel');
    carousel.setAttribute('aria-roledescription', 'carousel');
    var topbar = el('div', 'step-topbar');
    var counter = el('span', 'step-counter');
    var progress = el('div', 'step-progress'); var bar = el('span'); progress.appendChild(bar);
    topbar.appendChild(counter); topbar.appendChild(progress);
    carousel.appendChild(topbar);
    var viewport = el('div', 'step-viewport'); viewport.tabIndex = 0;
    viewport.setAttribute('aria-label', ui('swipeHint'));
    var track = el('div', 'step-track'); var slides = [];
    var initial = 0;
    steps.forEach(function (step, i) {
      if (state.pendingStepId && step.stepId === state.pendingStepId) initial = i;
      var slide = el('div', 'step-slide');
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-label', 'STEP ' + (i + 1) + ' / ' + steps.length);
      var copy = el('div', 'step-copy');
      copy.appendChild(step.titleHtml ? html('h4', 'step-title', step.titleHtml) : el('h4', 'step-title', step.title || ''));
      if (step.textHtml) copy.appendChild(html('p', 'step-text', step.textHtml)); else if (step.text) copy.appendChild(el('p', 'step-text', step.text));
      renderStepExtras(copy, step);
      slide.appendChild(copy);
      if (step.image) {
        var visual = el('div', 'step-visual');
        var phone = el('div', 'phone');
        var screen = el('div', 'phone-screen');
        var img = el('img'); img.dataset.src = asset(step.image); img.alt = step.title || ''; img.decoding = 'async'; img.width = 460; img.height = 1024;
        img.addEventListener('load', function () { screen.classList.add('is-loaded'); }, { once: true });
        screen.appendChild(img); phone.appendChild(screen); visual.appendChild(phone); slide.appendChild(visual);
      }
      track.appendChild(slide); slides.push(slide);
    });
    viewport.appendChild(track); carousel.appendChild(viewport);

    var controls = el('div', 'step-controls');
    var prevBtn = el('button', 'step-arrow'); prevBtn.type = 'button'; prevBtn.setAttribute('aria-label', ui('prevStep')); prevBtn.innerHTML = icon('back');
    var nextBtn = el('button', 'step-arrow step-arrow--next'); nextBtn.type = 'button'; nextBtn.setAttribute('aria-label', ui('nextStep')); nextBtn.innerHTML = icon('chevron');
    var dots = el('div', 'step-dots');
    var dotBtns = steps.map(function (s, i) {
      var d = el('button', 'step-dot', String(i + 1)); d.type = 'button'; d.setAttribute('aria-label', 'STEP ' + (i + 1));
      d.addEventListener('click', function () { show(i); }); dots.appendChild(d); return d;
    });
    controls.appendChild(prevBtn); controls.appendChild(dots); controls.appendChild(nextBtn);
    carousel.appendChild(controls);
    wrap.appendChild(carousel);
    parent.appendChild(wrap);

    var active = 0, preloadTimer = 0;
    function loadSlide(index, priority) {
      var img = slides[index] && slides[index].querySelector('img'); if (!img || !img.dataset.src) return;
      if (priority) img.setAttribute('fetchpriority', priority);
      img.src = img.dataset.src; delete img.dataset.src;
    }
    function show(index) {
      active = Math.max(0, Math.min(slides.length - 1, index));
      loadSlide(active, 'high');
      track.style.transform = 'translate3d(' + (-active * 100) + '%,0,0)';
      slides.forEach(function (slide, i) {
        var cur = i === active; slide.setAttribute('aria-hidden', cur ? 'false' : 'true');
        if ('inert' in slide) slide.inert = !cur;
      });
      dotBtns.forEach(function (d, i) { d.classList.toggle('is-active', i === active); d.classList.toggle('is-done', i < active); d.setAttribute('aria-current', i === active ? 'step' : 'false'); });
      counter.innerHTML = '<b>STEP ' + (active + 1) + '</b> / ' + slides.length;
      bar.style.width = ((active + 1) / slides.length * 100) + '%';
      prevBtn.disabled = active === 0; nextBtn.disabled = active === slides.length - 1;
      clearTimeout(preloadTimer);
      preloadTimer = setTimeout(function () { if (active + 1 < slides.length) loadSlide(active + 1, 'low'); }, 300);
    }
    prevBtn.addEventListener('click', function () { show(active - 1); });
    nextBtn.addEventListener('click', function () { show(active + 1); });
    viewport.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); show(active - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); show(active + 1); } });
    var startX = 0, startY = 0, dragging = false;
    viewport.addEventListener('pointerdown', function (e) { if (e.target.closest('button,a')) return; if (e.pointerType === 'mouse' && e.button !== 0) return; startX = e.clientX; startY = e.clientY; dragging = true; });
    viewport.addEventListener('pointerup', function (e) { if (!dragging) return; dragging = false; var dx = e.clientX - startX, dy = e.clientY - startY; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(active + (dx < 0 ? 1 : -1)); });
    viewport.addEventListener('pointercancel', function () { dragging = false; });
    show(initial);
    if (initial > 0) setTimeout(function () { wrap.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
  }

  /* ---------- content blocks ---------- */
  function card(cls, title, iconName) {
    var c = el('section', 'info-card reveal' + (cls ? ' ' + cls : ''));
    if (title) { var h = el('h3', 'info-title'); if (iconName) h.insertAdjacentHTML('beforeend', icon(iconName)); h.appendChild(el('span', '', title)); c.appendChild(h); }
    return c;
  }
  function notice(parent, text, isHtml, tone) {
    if (!text) return;
    var n = el('div', 'notice reveal' + (tone ? ' notice--' + tone : ''));
    n.insertAdjacentHTML('beforeend', icon(tone === 'alert' ? 'alert' : 'info'));
    n.appendChild(isHtml || /<[a-z][^>]*>/i.test(text) ? html('p', '', text) : el('p', '', text));
    parent.appendChild(n);
  }
  function bulletList(items, cls) { var ul = el('ul', cls || 'bullets'); (items || []).forEach(function (x) { ul.appendChild(el('li', '', x)); }); return ul; }

  function renderPoints(parent, section, g) {
    var m = sectionMeta(section.id);
    var pts = [];
    if (m.useIntro && g && g.introBullets) pts = pts.concat(g.introBullets);
    if (m.points) pts = pts.concat(loc(m.points) || []);
    if (!pts.length) return;
    var box = el('section', 'points-card');
    var h = el('h3', 'points-title'); h.insertAdjacentHTML('beforeend', icon('check')); h.appendChild(el('span', '', ui('points')));
    box.appendChild(h);
    var ul = el('ul', 'points-list');
    pts.forEach(function (p) { ul.appendChild(el('li', '', p)); });
    box.appendChild(ul);
    parent.appendChild(box);
  }
  function renderRoute(parent, section) {
    var m = sectionMeta(section.id); if (!m.route || !META.routes[m.route]) return;
    var r = META.routes[m.route];
    var box = el('section', 'route-card reveal');
    box.appendChild(el('p', 'route-label', ui('route')));
    var path = el('ol', 'route-path');
    (loc(r.path) || []).forEach(function (p) { path.appendChild(el('li', '', p)); });
    box.appendChild(path);
    box.appendChild(el('p', 'route-tip', loc(r.tip)));
    parent.appendChild(box);
  }

  function renderInfoPanels(parent, panels) {
    (panels || []).forEach(function (info) {
      var c = card('', info.title, 'info');
      if (info.bullets) c.appendChild(bulletList(info.bullets));
      if (info.noteHtml) c.appendChild(html('p', 'card-text', info.noteHtml));
      if (info.cautionNotice) {
        var cn = info.cautionNotice; var box = el('div', 'caution');
        var hh = el('p', 'caution-head'); hh.insertAdjacentHTML('beforeend', icon('alert')); hh.appendChild(el('span', '', cn.headline)); box.appendChild(hh);
        if (cn.exampleTitle) box.appendChild(el('p', 'caution-example', cn.exampleTitle));
        if (cn.timeline) {
          var tl = el('ol', 'timeline');
          cn.timeline.forEach(function (t) {
            var li = el('li', 'timeline-item tone-' + (t.statusTone || 'mid'));
            li.appendChild(el('span', 'timeline-month', t.month));
            var b = el('span', 'timeline-body'); b.appendChild(el('span', 'timeline-label', t.label)); b.appendChild(el('span', 'timeline-status', t.status));
            li.appendChild(b); tl.appendChild(li);
          });
          box.appendChild(tl);
        }
        if (cn.summary) box.appendChild(el('p', 'caution-summary', cn.summary));
        c.appendChild(box);
      }
      if (info.feeGroups) {
        var groups = el('div', 'fee-groups');
        info.feeGroups.forEach(function (gr) {
          var box2 = el('div', 'fee-group tone-' + (gr.badgeTone || 'full'));
          box2.appendChild(el('span', 'fee-badge', gr.badge));
          gr.items.forEach(function (it) {
            var line = el('div', 'fee-line'); line.appendChild(el('span', '', it.label));
            var v = el('span', 'fee-value'); v.appendChild(el('b', '', it.incTax)); if (it.exTax) v.appendChild(el('small', '', ui('exTax') + ' ' + it.exTax));
            line.appendChild(v); box2.appendChild(line);
          });
          groups.appendChild(box2);
        });
        c.appendChild(groups);
      }
      if (info.footnote) c.appendChild(el('p', 'subtle', info.footnote));
      if (info.feeExample) {
        var ex = info.feeExample; var exBox = el('div', 'fee-example');
        exBox.appendChild(el('p', 'fee-example-title', ex.title));
        if (ex.subtitle) exBox.appendChild(el('p', 'subtle', ex.subtitle));
        ex.lines.forEach(function (it) { var line = el('div', 'fee-line'); line.appendChild(el('span', '', it.label)); line.appendChild(el('b', '', it.amount)); exBox.appendChild(line); });
        var total = el('div', 'fee-total'); total.appendChild(el('span', '', qaUi('totalTaxInc', '合計（税込）'))); total.appendChild(el('b', '', ex.total)); exBox.appendChild(total);
        if (ex.note) exBox.appendChild(el('p', 'subtle', ex.note));
        c.appendChild(exBox);
      }
      parent.appendChild(c);
    });
  }

  function renderPricing(parent, data) {
    if (!data || !data.items) return;
    var wrap = el('section', 'pricing reveal');
    var t = el('div', 'block-title'); t.appendChild(el('h3', '', data.title)); t.appendChild(el('span', 'block-badge', qaUi('taxInc', '税込'))); wrap.appendChild(t);
    var grid = el('div', 'price-grid');
    data.items.forEach(function (it) {
      var c = el('div', 'price-card');
      if (it.image) { var img = el('img'); img.src = asset(it.image); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.width = 300; img.height = 300; c.appendChild(img); }
      var body = el('div', 'price-body');
      body.appendChild(el('strong', 'price-name', it.label));
      var tags = el('div', 'price-tags');
      if (it.tag) tags.appendChild(el('span', 'tag', it.tag));
      if (it.note) tags.appendChild(el('span', 'tag tag--soft', it.note));
      if (tags.childNodes.length) body.appendChild(tags);
      var vals = el('div', 'price-values'); vals.appendChild(el('b', '', it.incTax)); if (it.exTax) vals.appendChild(el('small', '', ui('exTax') + ' ' + it.exTax));
      body.appendChild(vals);
      if (it.linkKey) { var l = externalLink(it.linkKey, it.linkLabel, 'text-link'); if (l) body.appendChild(l); }
      if (it.panelLink) body.appendChild(internalLink(it.panelLink.panel, it.panelLink.label, null, 'text-link'));
      c.appendChild(body); grid.appendChild(c);
    });
    wrap.appendChild(grid); parent.appendChild(wrap);
  }

  function renderPt(parent, g) {
    var hero = el('section', 'pt-hero reveal');
    hero.appendChild(el('p', 'pt-eyebrow', g.hero.eyebrow));
    hero.appendChild(el('h3', '', g.hero.brand));
    hero.appendChild(el('p', 'pt-lead', g.hero.lead));
    var prices = el('div', 'pt-prices');
    g.prices.forEach(function (p) { var x = el('div', 'pt-price'); x.appendChild(el('span', '', p.duration)); x.appendChild(el('b', '', p.amount)); prices.appendChild(x); });
    hero.appendChild(prices);
    hero.appendChild(el('p', 'pt-tax', qaUi('ptPriceTitle', 'パーソナルトレーニング料金（税込）')));
    parent.appendChild(hero);
    if (g.notice) notice(parent, g.notice, false, 'alert');
    var grid = el('div', 'trainer-grid');
    g.trainers.forEach(function (t) {
      var c = el('section', 'trainer-card reveal');
      var top = el('div', 'trainer-top');
      var img = el('img'); img.src = asset(t.photo); img.alt = qaTrainerAlt(t.nameSei, t.nameMei); img.loading = 'lazy'; img.decoding = 'async'; img.width = 1414; img.height = 2000;
      top.appendChild(img);
      var nm = el('div', 'trainer-name');
      nm.appendChild(el('span', 'trainer-role', qaUi('ptRole', 'PERSONAL TRAINER')));
      nm.appendChild(el('h3', '', t.nameSei + ' ' + t.nameMei));
      nm.appendChild(el('span', 'trainer-kana', t.kana));
      top.appendChild(nm); c.appendChild(top);
      var body = el('div', 'trainer-body');
      if (t.highlights && t.highlights.length) {
        body.appendChild(el('p', 'trainer-label', t.highlightTitle));
        var hl = el('div', t.highlights[0].value ? 'trainer-stats' : 'trainer-certs');
        t.highlights.forEach(function (h) {
          var s = el('div', 'trainer-stat');
          if (h.value) { var v = el('b'); v.textContent = h.value; v.appendChild(el('small', '', h.unit || '')); s.appendChild(v); }
          s.appendChild(el('span', '', h.label)); hl.appendChild(s);
        });
        body.appendChild(hl);
      }
      body.appendChild(el('p', 'trainer-label', qaUi('ptRecoTitle', 'こんな方におすすめ')));
      body.appendChild(bulletList((t.reco || []).concat(t.recoTags || []), 'check-list'));
      var link = externalLink(t.lineKey, qaUi('ptLineAdd', 'こちらから友だち追加'), 'action-link action-link--line');
      if (link) body.appendChild(link);
      c.appendChild(body); grid.appendChild(c);
    });
    parent.appendChild(grid);
    if (g.footnote) parent.appendChild(el('p', 'subtle center', g.footnote));
  }

  function renderFlow(parent, items, title, numbered) {
    if (!items || !items.length) return;
    var c = card('flow-card', title);
    var list = el('ol', 'flow-list' + (numbered ? ' is-numbered' : ''));
    items.forEach(function (it) {
      var row = el('li', 'flow-item');
      row.appendChild(el('span', 'flow-title', it.title || ''));
      if (it.detail) row.appendChild(el('span', 'flow-detail', it.detail));
      list.appendChild(row);
    });
    c.appendChild(list);
    return { card: c, mount: function () { parent.appendChild(c); } };
  }

  function renderBlocks(parent, blocks) {
    (blocks || []).forEach(function (block) {
      if (block.leadPanel) {
        var lp = block.leadPanel; var c = card('lead-panel');
        if (lp.introHtml) c.appendChild(html('p', 'card-text', lp.introHtml));
        var l = externalLink(lp.linkKey, lp.campaignBanner ? lp.campaignBanner.main : qaUi('detailsLink', '詳細はこちら'), 'campaign-banner');
        if (l) {
          if (lp.campaignBanner && lp.campaignBanner.sub) l.insertBefore(el('small', '', lp.campaignBanner.sub), l.lastChild);
          c.appendChild(l);
        }
        if (lp.campaignNote) c.appendChild(textOrHtml('subtle', lp.campaignNote));
        parent.appendChild(c);
      }
      if (block.blockTitle && !block.steps) parent.appendChild(el('h3', 'section-heading', block.blockTitle));
      if (block.actionBanner) { var a = externalLink(block.actionBanner.linkKey, block.actionBanner.label, 'action-link action-link--wide'); if (a) parent.appendChild(a); }
      if (block.notice && !block.noticeAfter) notice(parent, block.notice);
      renderSteps(parent, block.steps, block.blockTitle);
      if (block.afterSteps) {
        var as = block.afterSteps;
        if (as.promoNoteHtml) notice(parent, as.promoNoteHtml, true);
        if (as.closingHtml || as.closing) {
          var perm = el('div', 'permission-note reveal'); perm.insertAdjacentHTML('beforeend', icon('shield'));
          var pb = el('div'); pb.appendChild(el('strong', '', ui('permission'))); pb.appendChild(as.closingHtml ? html('p', '', as.closingHtml) : el('p', '', as.closing));
          perm.appendChild(pb); parent.appendChild(perm);
        }
      }
      if (block.icCardPanel) { var ic = card('', block.icCardPanel.title, 'card'); ic.appendChild(html('p', 'card-text', block.icCardPanel.bodyHtml)); parent.appendChild(ic); }
    });
  }

  function renderGuide(parent, section, g) {
    if (!g) return;
    var m = sectionMeta(section.id);
    if (!m.skipNotice) {
      if (g.noticeHtml) notice(parent, g.noticeHtml, true, 'alert');
      else if (g.notice && section.id !== 'pt') notice(parent, g.notice, false, 'alert');
    }
    if (g.introBullets && !m.useIntro) { var lc = card('lead-card'); lc.appendChild(bulletList(g.introBullets)); parent.appendChild(lc); }
    if (section.id === 'pt') { renderPt(parent, g); return; }
    if (g.linkKey) { var apply = externalLink(g.linkKey, g.applyLabel, 'action-link action-link--wide'); if (apply) parent.appendChild(apply); }
    renderInfoPanels(parent, g.infoPanels);
    renderBlocks(parent, g.blocks);
    if (g.flowItems) {
      var flow = renderFlow(parent, g.flowItems, g.flowTitle, true);
      if (g.flowchart) {
        var fig = el('figure', 'flow-figure');
        var img = el('img'); img.src = asset(g.flowchart); img.alt = qaUi('flowAlt', ui('flowImage')); img.loading = 'lazy'; img.decoding = 'async'; img.width = 2740; img.height = 1536;
        fig.appendChild(img); flow.card.insertBefore(fig, flow.card.querySelector('.flow-list'));
      }
      flow.mount();
    }
    if (g.cardUpdateNote) {
      var n = el('div', 'notice notice--alert reveal'); n.insertAdjacentHTML('beforeend', icon('alert'));
      var nb = el('div'); nb.appendChild(el('p', '', g.cardUpdateNote));
      if (g.cardUpdateLink) nb.appendChild(internalLink(g.cardUpdateLink.panel, g.cardUpdateLink.label, g.cardUpdateLink.stepId, 'action-link action-link--sm action-link--internal'));
      n.appendChild(nb); parent.appendChild(n);
    }
    renderSteps(parent, g.registrationSteps || g.steps);
    if (g.altPath) renderSteps(parent, g.altPath.steps, g.altPath.blockTitle);
    renderPricing(parent, g.optionPricing);
    if (g.sections) {
      g.sections.forEach(function (sec) {
        var c = card('flow-card', sec.title);
        if (sec.lead) c.appendChild(el('p', 'card-text', sec.lead));
        var list = el('ol', 'flow-list' + (sec.flowItems.some(function (x) { return x.detail; }) ? '' : ' is-numbered'));
        sec.flowItems.forEach(function (it) { var row = el('li', 'flow-item'); row.appendChild(el('span', 'flow-title', it.title)); if (it.detail) row.appendChild(el('span', 'flow-detail', it.detail)); list.appendChild(row); });
        c.appendChild(list);
        if (sec.note) { var nt = el('p', 'card-note'); nt.insertAdjacentHTML('beforeend', icon('info')); nt.appendChild(el('span', '', sec.note)); c.appendChild(nt); }
        parent.appendChild(c);
      });
    }
  }

  function renderPanel() {
    var id = displayId();
    var entry = flatOrder().find(function (e) { return e.section.id === id; });
    panel.innerHTML = '';
    if (!entry) return;
    var section = entry.section; var m = sectionMeta(section.id); var g = sectionGuide(section);
    var head = el('header', 'panel-header');
    var eyebrow = el('p', 'panel-eyebrow'); eyebrow.appendChild(el('span', '', entry.group.label)); head.appendChild(eyebrow);
    var tr = el('div', 'panel-title-row');
    tr.appendChild(iconEl(m.icon || 'info', 'panel-icon'));
    tr.appendChild(el('h2', '', section.title));
    head.appendChild(tr);
    if (m.summary) head.appendChild(el('p', 'panel-summary', loc(m.summary)));
    panel.appendChild(head);
    renderPoints(panel, section, g);
    renderRoute(panel, section);
    renderGuide(panel, section, g);
    if (section.items && section.items.length) {
      var faq = el('section', 'faq reveal');
      faq.appendChild(el('h3', 'section-heading', ui('faq')));
      section.items.forEach(function (item) {
        var d = el('details', 'faq-item');
        var s = el('summary'); s.appendChild(el('span', 'faq-q', 'Q')); s.appendChild(el('span', 'faq-text', item.q)); d.appendChild(s);
        var ans = el('div', 'faq-answer'); ans.appendChild(el('span', 'faq-a', 'A')); ans.appendChild(el('p', '', item.a)); d.appendChild(ans);
        if (item.linkKey) { var a = externalLink(item.linkKey, item.linkLabel, 'text-link'); if (a) d.appendChild(a); }
        faq.appendChild(d);
      });
      panel.appendChild(faq);
    }
    state.pendingStepId = null;
    requestAnimationFrame(setupMotion);
  }

  function renderPager() {
    pager.innerHTML = '';
    var list = flatOrder(); var id = displayId();
    var i = list.findIndex(function (e) { return e.section.id === id; });
    if (i < 0) return;
    var row = el('div', 'pager-row');
    function make(entry, dir) {
      if (!entry) { row.appendChild(el('span', 'pager-spacer')); return; }
      var a = el('a', 'pager-link pager-link--' + dir); a.href = '#' + entry.section.id;
      if (dir === 'prev') a.insertAdjacentHTML('beforeend', icon('back'));
      var b = el('span', 'pager-body'); b.appendChild(el('small', '', ui(dir === 'prev' ? 'prevTopic' : 'nextTopic'))); b.appendChild(el('span', '', entry.section.title)); a.appendChild(b);
      if (dir === 'next') a.insertAdjacentHTML('beforeend', icon('chevron'));
      a.addEventListener('click', function (e) { e.preventDefault(); openSection(entry.section.id); });
      row.appendChild(a);
    }
    make(list[i - 1], 'prev'); make(list[i + 1], 'next');
    pager.appendChild(row);
    var back = el('button', 'pager-back'); back.type = 'button';
    back.insertAdjacentHTML('beforeend', icon('back')); back.appendChild(el('span', '', ui('back')));
    back.addEventListener('click', backToList);
    pager.appendChild(back);
  }

  function renderFooter() {
    var wrap = document.getElementById('footer-links'); wrap.innerHTML = '';
    [['storeHp', ui('storeHp')], ['specialPlan', ui('specialPlan')]].forEach(function (x) { var a = externalLink(x[0], x[1], 'footer-link'); if (a) wrap.appendChild(a); });
  }

  function setupMotion() {
    if (revealObserver) revealObserver.disconnect();
    var nodes = panel.querySelectorAll('.reveal'); if (!nodes.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { nodes.forEach(function (n) { n.classList.add('is-visible'); }); return; }
    document.documentElement.classList.add('motion-ready');
    revealObserver = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); revealObserver.unobserve(en.target); } }); }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    nodes.forEach(function (n) { revealObserver.observe(n); });
  }

  function applyCopy() {
    document.getElementById('page-title').textContent = ui('title');
    document.getElementById('hdr-lead').textContent = ui('lead');
    document.getElementById('hdr-eyebrow').textContent = ui('eyebrow');
    document.getElementById('topic-nav-title').textContent = ui('topics');
    document.getElementById('topic-count-label').textContent = ui('items');
    document.getElementById('back-label').textContent = ui('back');
    document.getElementById('skip-link').textContent = ui('skip');
    document.getElementById('footer-links-title').textContent = ui('links');
    if (lang() === 'ja') document.title = 'JOYFIT24経堂 ご利用ガイド';
  }

  function renderAll() { applyCopy(); renderNav(); renderFooter(); route(false); }

  function init() {
    renderAll();
    document.getElementById('back-button').addEventListener('click', backToList);
    function currentHash() { return decodeURIComponent(location.hash.slice(1)); }
    window.addEventListener('hashchange', function () { if (currentHash() !== (state.active || '')) route(true); });
    window.addEventListener('popstate', function () { if (currentHash() !== (state.active || '')) route(true); });
    var onMq = function () { renderNavState(); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  JoyfitI18n.init('qa').then(init);
  window.addEventListener('joyfit:langchange', function () { if (groupsWrap.childNodes.length) renderAll(); });
})();
