/* Moteur du roman visuel — La Chambre Blanche
   Node format (arrays):
   ["bg","room"]           fond
   ["spr","woojin"]        portrait affiché ("woojin" | "father" | "seoyeon" | "seoah" | null)
   Naia est le point de vue : elle n'est jamais montrée en portrait. Toute clé "naia" efface le portrait.
   ["cg","chain"]          illustration plein cadre
   ["gas"]                 flash de gazage
   ["W","Woo-jin","— ...","soft"] réplique PNJ ; 4e valeur facultative = expression du visage
                           ("neutral" par défaut ; sinon "close", "soft", "broken", "fear",
                           "stern", "smile", "angry", "cold", "worried", "sad", "afraid")
   ["N","Naia","— ..."]    réplique de Naia (effacement du portrait)
   ["A","*action*"]        narration / action (italique)
   ["flag","lucidite",1]   drapeau
   ["choice",[{t,flag,go,end,req}]]
   ["jump","ch08"]
   ["end","soeur"]
*/
(function () {
  'use strict';

  const CHAPTERS = window.CHAPTERS || [];
  const ENDINGS = window.ENDINGS || {};
  const $ = (s) => document.querySelector(s);
  const KEY = { progress: 'cb_progress', settings: 'cb_settings', save: 'cb_save_', auto: 'cb_auto' };

  const BG = (k) => `assets/bg/${k}.jpg`;
  const CG = (k) => `assets/cg/${k}.jpg`;
  const SPR = {
    woojin: 'assets/char/woojin_full.png?v=42',
    woojin_suit: 'assets/char/woojin_full.png?v=42',
    woojin_tux: 'assets/char/woojin_full.png?v=42',
    woojin_close: 'assets/char/woojin_close_full.png?v=42',
    woojin_soft: 'assets/char/woojin_soft_full.png?v=42',
    woojin_broken: 'assets/char/woojin_broken_full.png?v=42',
    woojin_fear: 'assets/char/woojin_fear_full.png?v=42',
    father: 'assets/char/father_full.png?v=42',
    father_stern: 'assets/char/father_stern_full.png?v=42',
    father_smile: 'assets/char/father_smile_full.png?v=42',
    father_angry: 'assets/char/father_angry_full.png?v=42',
    seoyeon: 'assets/char/seoyeon_full.png?v=42',
    seoyeon_smile: 'assets/char/seoyeon_smile_full.png?v=42',
    seoyeon_cold: 'assets/char/seoyeon_cold_full.png?v=42',
    seoyeon_worried: 'assets/char/seoyeon_worried_full.png?v=42',
    seoah: 'assets/char/seoah_full.png?v=42',
    seoah_cold: 'assets/char/seoah_cold_full.png?v=42',
    seoah_smile: 'assets/char/seoah_smile_full.png?v=42',
    seoah_sad: 'assets/char/seoah_sad_full.png?v=42',
    seoah_afraid: 'assets/char/seoah_afraid_full.png?v=42',
    seoah_angry: 'assets/char/seoah_angry_full.png?v=42'
  };
  // un personnage nommé montre son sprite (à partir de la phase 2, quand le visage est connu)
  const SPR_NAME = {
    'Woo-jin': 'woojin',
    'Lee Jae-hyun': 'father',
    'Le père': 'father',
    'Seo-yeon': 'seoyeon',
    'Seo-ah': 'seoah'
  };

  const S = {
    ch: 0,
    node: 0,
    flags: {},
    log: [],
    typing: false,
    auto: false,
    skip: false,
    timer: null,
    speed: 18,
    autoDelay: 1400,
    bgNow: null,
    spNow: null,
    running: false
  };

  /* ---------- stockage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let prog = store.get(KEY.progress, { maxCh: 0, endings: [] });

  /* ---------- écrans ---------- */
  function screen(id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    $('#' + id).classList.add('active');
  }

  /* ---------- chapitre ---------- */
  function chapterIndex(id) { return CHAPTERS.findIndex((c) => c.id === id); }

  // saut vers une étiquette à l'intérieur du chapitre courant
  function labelIndex(name) {
    const c = CHAPTERS[S.ch];
    if (!c) return -1;
    return c.nodes.findIndex((n) => n && n[0] === 'label' && n[1] === name);
  }

  function startChapter(i, node = 0) {
    if (i < 0 || i >= CHAPTERS.length) return;
    S.ch = i; S.node = node; S.running = true;
    S.log = S.log || [];
    const c = CHAPTERS[i];
    screen('game');
    showCard(c);
    if (i > prog.maxCh) { prog.maxCh = i; store.set(KEY.progress, prog); }
    $('#hud-chapter').textContent = `Chapitre ${i + 1} / ${CHAPTERS.length} — ${c.title}`;
    setTimeout(() => {
      const card = $('#chapter-card');
      card.classList.remove('on');
      $('#dialogue').classList.add('on');
      run();
    }, 1500);
  }

  function showCard(c) {
    setPov(null);
    const card = $('#chapter-card');
    $('#cc-phase').textContent = c.phase ? `Phase ${c.phase} — ${c.phaseName || ''}` : '';
    $('#cc-title').textContent = `Chapitre ${S.ch + 1} — ${c.title}`;
    card.classList.add('on');
    $('#dialogue').classList.remove('on');
    $('#choices').classList.remove('on');
    clearSprites();
    setMeter(null);
  }

  /* ---------- décor ---------- */
  let bgToggle = false;
  function setBG(name) {
    if (S.bgNow === name) return;
    S.bgNow = name;
    const a = $('#bg-a'), b = $('#bg-b');
    const next = bgToggle ? a : b;
    const prev = bgToggle ? b : a;
    next.style.backgroundImage = `url("${name.includes('/') || name.includes('.') ? name : BG(name)}")`;
    next.classList.add('on');
    prev.classList.remove('on');
    bgToggle = !bgToggle;
  }
  function setCG(name) { setBG(CG(name)); }
  function setSprite(key) {
    const el = $('#sprite-left');
    const elR = $('#sprite-right');
    // Naia est la narratrice : jamais de portrait pour elle.
    if (!key || key === 'naia' || key === 'naia_close' || key === 'naia_r' || key === 'naia_close_r') { clearSprites(); return; }
    if (S.spNow === key) return;
    const target = key.endsWith('_r') ? elR : el;
    const k = key.endsWith('_r') ? key.slice(0, -2) : key;
    if (!SPR[k]) { clearSprites(); return; }
    S.spNow = key;
    el.classList.remove('on'); elR.classList.remove('on');
    target.style.backgroundImage = `url("${SPR[k]}")`;
    target.classList.add('webtoon');
    setTimeout(() => target.classList.add('on'), 30);
  }
  function clearSprites() {
    S.spNow = null;
    $('#sprite-left').classList.remove('on');
    $('#sprite-right').classList.remove('on');
  }

  /* ---------- texte ---------- */
  /* Les notes de jeu sont écrites *entre astérisques* dans les données.
     Elles ne doivent jamais atteindre l'écran : on découpe la ligne en
     segments (note en italique pâle, réplique droite) sans les astérisques. */
  function segments(text, act) {
    if (act) return [{ t: text.replace(/\*/g, ''), cls: 'act' }];
    const m = /^\s*\*([^*]+)\*\s*(?:—|-)\s*([\s\S]*)$/.exec(text);
    if (m) {
      return [
        { t: m[1], cls: 'note' },
        { t: ' — ' + m[2].replace(/\*/g, ''), cls: 'said' }
      ];
    }
    return [{ t: text.replace(/\*/g, ''), cls: '' }];
  }

  /* Remplit un élément avec un texte à marqueurs : *...* devient <em>,
     les astérisques disparaissent. Sert au Journal et aux fins. */
  function appendMarked(el, text, emCls) {
    const rx = /\*([^*]+)\*/g;
    let last = 0;
    let m;
    while ((m = rx.exec(text))) {
      if (m.index > last) el.appendChild(document.createTextNode(text.slice(last, m.index)));
      const e = document.createElement('em');
      if (emCls) e.className = emCls;
      e.textContent = m[1];
      el.appendChild(e);
      last = rx.lastIndex;
    }
    const tail = text.slice(last).replace(/\*/g, '');
    if (tail) el.appendChild(document.createTextNode(tail));
  }
  function fillMarked(el, text, emCls) {
    el.innerHTML = '';
    appendMarked(el, text || '', emCls);
  }

  function typeLine(text, act, done) {
    S.fullText = text;
    const el = $('#text');
    el.innerHTML = '';
    const segs = segments(text, act);
    const spans = segs.map((s) => {
      const sp = document.createElement('span');
      if (s.cls) sp.className = s.cls;
      el.appendChild(sp);
      return { sp, txt: s.t };
    });
    const plain = segs.map((s) => s.t).join('');
    S.typing = true;
    $('#next').classList.remove('on');
    let i = 0;
    const paint = () => {
      let left = i;
      spans.forEach((x) => {
        const n = Math.max(0, Math.min(x.txt.length, left));
        x.sp.textContent = x.txt.slice(0, n);
        left -= n;
      });
    };
    const paintAll = () => { i = plain.length; paint(); };
    S.paintAll = paintAll;
    const step = () => {
      if (!S.typing) { paintAll(); return; }
      i += S.skip ? 6 : 1;
      paint();
      if (i < plain.length) {
        S.timer = setTimeout(step, S.speed);
      } else {
        S.typing = false;
        $('#next').classList.add('on');
        if (done) done();
        if (S.auto) S.timer = setTimeout(advance, S.autoDelay + plain.length * 14);
      }
    };
    step();
  }

  function finishTyping() {
    if (!S.typing) return false;
    S.typing = false;
    clearTimeout(S.timer);
    if (S.paintAll) S.paintAll();
    $('#next').classList.add('on');
    return true;
  }

  /* ---------- boucle ---------- */
  function run() {
    if (!S.running) return;
    const c = CHAPTERS[S.ch];
    if (!c) return;
    let guard = 0;
    while (S.node < c.nodes.length && guard++ < 500) {
      const n = c.nodes[S.node];
      if (!n) break;
      const k = n[0];
      if (k === 'bg') { setBG(n[1]); S.node++; continue; }
      if (k === 'cg') { setCG(n[1]); S.node++; continue; }
      if (k === 'spr') { setSprite(n[1]); S.node++; continue; }
      if (k === 'gas') { flashGas(); S.node++; continue; }
      if (k === 'warm') { $('#vignette').classList.toggle('warm', !!n[1]); S.node++; continue; }
      if (k === 'flag') { S.flags[n[1]] = (S.flags[n[1]] || 0) + (n[2] || 1); S.node++; continue; }
      if (k === 'pov') { setPov(n[1]); S.node++; continue; }
      if (k === 'meter') { setMeter(n[1]); S.node++; continue; }
      if (k === 'label') { S.node++; continue; }
      if (k === 'goto') { const i = labelIndex(n[1]); S.node = i >= 0 ? i + 1 : S.node + 1; continue; }
      if (k === 'if') {
        if ((S.flags[n[1]] || 0) >= (n[2] || 1)) { const i = labelIndex(n[3]); S.node = i >= 0 ? i + 1 : S.node + 1; }
        else S.node++;
        continue;
      }
      if (k === 'ifcmp') {
        if ((S.flags[n[1]] || 0) >= (S.flags[n[2]] || 0)) { const i = labelIndex(n[3]); S.node = i >= 0 ? i + 1 : S.node + 1; }
        else S.node++;
        continue;
      }
      if (k === 'jump') { const i = chapterIndex(n[1]); startChapter(i, 0); return; }
      if (k === 'end') { showEnding(n[1]); return; }
      if (k === 'choice') { S.node++; renderChoices(n[1]); return; }
      if (k === 'W' || k === 'N') {
        const who = n[1];
        const txt = n[2];
        const expr = n[3]; // expression facultative de la réplique
        if (who === 'Naia') {
          // Naia parle en tant que point de vue : aucun portrait à l'écran.
          clearSprites();
        } else {
          const base = SPR_NAME[who];
          if (base) {
            const cur = S.spNow || '';
            const same = cur === base || cur.indexOf(base + '_') === 0;
            if (expr) {
              const suf = base + '_' + expr;
              const key = expr === 'neutral' ? base : (SPR[expr] ? expr : (SPR[suf] ? suf : base));
              setSprite(key);
            } else if (c.phase >= 2 && !same) {
              // sans expression : visage neutre ; une expression reste tant que le même personnage parle
              setSprite(base);
            }
          } else if (expr) setSprite(expr);
        }
        const np = $('#nameplate');
        np.textContent = who;
        np.className = who === 'Naia' ? 'you' : '';
        S.log.push({ who, txt });
        if (S.log.length > 400) S.log.shift();
        typeLine(txt, false);
        S.node++;
        return;
      }
      if (k === 'A') {
        $('#nameplate').textContent = '';
        S.log.push({ who: '', txt: n[1] });
        typeLine(n[1], true);
        S.node++;
        return;
      }
      S.node++;
    }
    // fin de chapitre
    if (S.ch + 1 < CHAPTERS.length) {
      autosave();
      startChapter(S.ch + 1, 0);
    }
  }

  function advance() {
    if (finishTyping()) return;
    if ($('#choices').classList.contains('on')) return;
    run();
  }

  function renderChoices(list) {
    const box = $('#choices');
    box.innerHTML = '';
    const avail = list.filter((c) => !c.req || c.req(S.flags));
    if (!avail.length) { run(); return; }
    box.classList.add('on');
    S.typing = false;
    clearTimeout(S.timer);
    $('#next').classList.remove('on');
    avail.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = c.t;
      b.onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        box.classList.remove('on');
        box.innerHTML = '';
        if (c.flag) for (const k in c.flag) S.flags[k] = (S.flags[k] || 0) + c.flag[k];
        if (c.log) S.log.push({ who: '→', txt: c.t });
        if (c.end) return showEnding(c.end);
        if (c.go) { const i = chapterIndex(c.go); return startChapter(i, c.goNode || 0); }
        if (c.to) { const i = labelIndex(c.to); if (i >= 0) { S.node = i + 1; run(); return; } }
        run();
      };
      box.appendChild(b);
    });
  }

  /* ---------- point de vue ---------- */
  function setPov(who) {
    const tag = $('#povtag');
    const stage = $('#stage');
    if (!tag || !stage) return;
    if (!who) {
      stage.classList.remove('pov');
      tag.classList.remove('on');
      tag.textContent = '';
      return;
    }
    stage.classList.add('pov');
    tag.textContent = `Point de vue — ${who}`;
    tag.classList.add('on');
  }

  /* ---------- jauge de mémoire ---------- */
  function setMeter(v) {
    const el = $('#memory-meter');
    if (!el) return;
    if (v === null || v === undefined) { el.classList.remove('on'); return; }
    S.flags.memoire = Math.max(S.flags.memoire || 0, v);
    el.classList.add('on');
    const seg = el.querySelectorAll('i');
    seg.forEach((s, i) => s.classList.toggle('full', i < v));
  }

  function flashGas() {    const g = $('#gas');
    g.classList.add('on');
    setTimeout(() => g.classList.remove('on'), 900);
  }

  /* ---------- fins ---------- */
  function showEnding(id) {
    const e = ENDINGS[id];
    if (!e) return;
    if (!prog.endings.includes(id)) { prog.endings.push(id); store.set(KEY.progress, prog); }
    screen('ending');
    $('#ending-tag').textContent = e.tag || 'Fin';
    $('#ending-title').textContent = e.title;
    fillMarked($('#ending-text'), e.text);
    const epi = window.EPILOGUES && window.EPILOGUES[id];
    const ep = epi ? epi(S.flags || {}) : '';
    const epEl = $('#ending-epilogue');
    fillMarked(epEl, ep);
    epEl.classList.toggle('on', !!ep);
    S.running = false;
    clearTimeout(S.timer);
  }

  /* ---------- sauvegarde ---------- */
  function snapshot() { return { ch: S.ch, node: Math.max(0, S.node - 1), flags: S.flags, at: Date.now() }; }
  function autosave() { store.set(KEY.auto, snapshot()); }
  function loadSnap(s) {
    if (!s) return;
    S.flags = s.flags || {};
    startChapter(s.ch || 0, s.node || 0);
  }

  /* ---------- modales ---------- */
  function modal(title, html) {
    $('#modal-title').textContent = title;
    $('#modal-body').innerHTML = html;
    $('#modal').classList.add('on');
    return $('#modal-body');
  }
  function closeModal() { $('#modal').classList.remove('on'); }

  function openSave() {
    const body = modal('Sauvegarder');
    for (let i = 1; i <= 6; i++) {
      const s = store.get(KEY.save + i, null);
      const b = document.createElement('button');
      b.className = 'slot';
      b.innerHTML = `Emplacement ${i}<small>${s ? `Chapitre ${s.ch + 1} — ${CHAPTERS[s.ch] ? CHAPTERS[s.ch].title : ''}` : 'vide'}</small>`;
      b.onclick = () => { store.set(KEY.save + i, snapshot()); openSave(); };
      body.appendChild(b);
    }
  }
  function openLoad() {
    const body = modal('Charger');
    const a = store.get(KEY.auto, null);
    if (a) {
      const b = document.createElement('button');
      b.className = 'slot';
      b.innerHTML = `Sauvegarde auto<small>Chapitre ${a.ch + 1} — ${CHAPTERS[a.ch] ? CHAPTERS[a.ch].title : ''}</small>`;
      b.onclick = () => { closeModal(); loadSnap(a); };
      body.appendChild(b);
    }
    for (let i = 1; i <= 6; i++) {
      const s = store.get(KEY.save + i, null);
      if (!s) continue;
      const b = document.createElement('button');
      b.className = 'slot';
      b.innerHTML = `Emplacement ${i}<small>Chapitre ${s.ch + 1} — ${CHAPTERS[s.ch] ? CHAPTERS[s.ch].title : ''}</small>`;
      b.onclick = () => { closeModal(); loadSnap(s); };
      body.appendChild(b);
    }
    if (!body.children.length) body.innerHTML = '<p style="color:#8f9aa6">Rien à charger.</p>';
  }
  function openLog() {
    const body = modal('Journal');
    S.log.slice(-80).reverse().forEach((l) => {
      const d = document.createElement('div');
      d.className = 'log-line';
      if (l.who) {
        const b = document.createElement('b');
        b.textContent = l.who;
        d.appendChild(b);
      }
      if (!l.who) {
        const em = document.createElement('em');
        appendMarked(em, l.txt.replace(/^\s*\*([\s\S]*)\*\s*$/, '$1'));
        d.appendChild(em);
      } else if (l.who === '→') {
        appendMarked(d, l.txt);
      } else {
        appendMarked(d, l.txt, 'note');
      }
      body.appendChild(d);
    });
  }
  function openSettings() {
    const body = modal('Réglages');
    body.innerHTML = `
      <div class="row"><span>Vitesse du texte</span><input id="set-speed" type="range" min="0" max="60" value="${60 - S.speed}"></div>
      <div class="row"><span>Pause en mode auto</span><input id="set-auto" type="range" min="600" max="4000" step="200" value="${S.autoDelay}"></div>`;
    $('#set-speed').oninput = (e) => { S.speed = 60 - +e.target.value; };
    $('#set-auto').oninput = (e) => { S.autoDelay = +e.target.value; };
  }
  function openChapters() {
    const body = modal('Chapitres');
    const list = document.createElement('div');
    list.className = 'ch-list';
    CHAPTERS.forEach((c, i) => {
      const b = document.createElement('button');
      const locked = i > prog.maxCh;
      b.innerHTML = `<small>Phase ${c.phase || 1} — Chapitre ${i + 1}</small>${c.title}`;
      b.disabled = locked;
      b.onclick = () => { closeModal(); S.flags = {}; startChapter(i, 0); };
      list.appendChild(b);
    });
    body.appendChild(list);
  }
  function openEndings() {
    const body = modal('Fins');
    Object.keys(ENDINGS).forEach((id) => {
      const d = document.createElement('div');
      d.className = 'log-line';
      const got = prog.endings.includes(id);
      if (got) {
        const b = document.createElement('b');
        b.textContent = ENDINGS[id].title;
        d.appendChild(b);
        appendMarked(d, ENDINGS[id].text);
      } else {
        const b = document.createElement('b');
        b.textContent = '— verrouillée —';
        const em = document.createElement('em');
        em.textContent = "Cette fin n'a pas encore été atteinte.";
        d.appendChild(b);
        d.appendChild(em);
      }
      body.appendChild(d);
    });
  }

  /* ---------- entrées ---------- */
  function setHud(open) {
    const h = $('#hud');
    const t = $('#hud-toggle');
    if (!h) return;
    h.classList.toggle('open', open);
    if (t) t.classList.toggle('open', open);
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('#hud-toggle')) { e.preventDefault(); e.stopPropagation(); setHud(!$('#hud').classList.contains('open')); return; }
    const b = e.target.closest('[data-act]');
    if (b) { setHud(false); doAct(b.dataset.act, b); return; }
    if (e.target.closest('[data-close]')) return closeModal();
    if ($('#hud') && $('#hud').classList.contains('open') && !e.target.closest('#hud')) { setHud(false); return; }
    if (e.target.closest('#stage') && !e.target.closest('#hud') && !e.target.closest('.choices') && S.running) advance();
  });

  function doAct(a, btn) {
    if (a === 'new') { S.flags = {}; S.log = []; closeModal(); startChapter(0, 0); }
    else if (a === 'continue') { const s = store.get(KEY.auto, null); if (s) loadSnap(s); else startChapter(0, 0); }
    else if (a === 'chapters') openChapters();
    else if (a === 'endings') openEndings();
    else if (a === 'settings') openSettings();
    else if (a === 'save') openSave();
    else if (a === 'load') openLoad();
    else if (a === 'log') openLog();
    else if (a === 'menu') { S.running = false; setHud(false); screen('title'); }
    else if (a === 'auto') { S.auto = !S.auto; btn.classList.toggle('on', S.auto); if (S.auto && !S.typing) advance(); }
    else if (a === 'skip') { S.skip = !S.skip; btn.classList.toggle('on', S.skip); if (S.skip) advance(); }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if ($('#modal').classList.contains('on')) closeModal(); return; }
    if ($('#modal').classList.contains('on')) return;
    if (!S.running) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); }
    if (e.key === 'Control') { S.skip = true; advance(); }
  });
  document.addEventListener('keyup', (e) => { if (e.key === 'Control') S.skip = false; });

  // démarrage
  const cont = store.get(KEY.auto, null);
  document.querySelector('[data-act="continue"]').disabled = !cont;
  window.VN = { startChapter, showEnding, CHAPTERS, ENDINGS, flags: () => S.flags };
})();
