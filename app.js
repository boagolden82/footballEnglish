/* ================= MATCHDAY ENGLISH ================= */
const STORAGE_KEY = 'matchday-english-v1';
const CUSTOM_KEY = 'matchday-english-custom';
const TIME_LIMIT = 25000;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const state = {
  customMatch: null,
  result: null,
  quiz: null,
  readMatch: null,
  importAnalysis: null,
  wordsFilter: 'all',
  wordsSearch: ''
};

let progress = loadProgress();
let timerId = null;
let audioCtx = null;

function defaultProgress() {
  return { xp: 0, streak: 0, lastPlayed: '', matches: {}, learned: [], badges: [], skills: {}, muted: false };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const data = JSON.parse(raw);
    return Object.assign(defaultProgress(), data, {
      matches: data.matches || {},
      learned: Array.isArray(data.learned) ? data.learned : [],
      badges: Array.isArray(data.badges) ? data.badges : [],
      skills: data.skills && typeof data.skills === 'object' ? data.skills : {}
    });
  } catch (err) {
    return defaultProgress();
  }
}

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (err) { /* ignore quota */ }
}

function loadCustomMatch() {
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) { return null; }
}

function saveCustomMatch(match) {
  try {
    if (match) localStorage.setItem(CUSTOM_KEY, JSON.stringify(match));
    else localStorage.removeItem(CUSTOM_KEY);
  } catch (err) { /* ignore */ }
}

/* ---------- helpers ---------- */
function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickRandom(list, count) {
  return shuffle(list).slice(0, count);
}

function dayKey(date = new Date()) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dayKey(d);
}

function dayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now - start) / 86400000);
}

function ballSvg() {
  return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14.6" fill="#FBF8F0" stroke="#151A12" stroke-width="1.7"/><path d="M16 7.4l7.4 5.4-2.8 8.7h-9.2L8.6 12.8Z" fill="#151A12"/><path d="M16 2.2v5.2M4.9 12.4l3.9 1.1M27.1 12.4l-3.9 1.1M9.9 27.2l1.5-5.7M22.1 27.2l-1.5-5.7" stroke="#151A12" stroke-width="1.5" fill="none"/></svg>`;
}

function variantsFor(word) {
  const w = word.toLowerCase();
  if (w.includes(' ') || w.includes('-')) return [w];
  const set = new Set([w, w + 's', w + 'es', w + 'ed', w + 'ing', w + 'd']);
  if (w.endsWith('y')) {
    set.add(w.slice(0, -1) + 'ies');
    set.add(w.slice(0, -1) + 'ied');
  }
  return Array.from(set);
}

function allGlossaryUnique() {
  const seen = new Map();
  MATCHES.forEach(match => {
    match.glossary.forEach(entry => {
      const key = entry.word.toLowerCase();
      if (seen.has(key)) return;
      seen.set(key, Object.assign({}, entry, { matchId: match.id, matchDay: match.day }));
    });
  });
  return Array.from(seen.values());
}

function getMatch(id) {
  if (id === 'custom') return state.customMatch;
  return MATCHES.find(match => match.id === id) || null;
}

function knowledgePoint(id) {
  return KNOWLEDGE_POINTS[id] || null;
}

function matchKnowledge(match) {
  if (!match) return [];
  return (match.knowledge || []).map(knowledgePoint).filter(Boolean);
}

function matchJunior(match) {
  return match ? knowledgePoint(match.junior) : null;
}

function knowledgeUnit(point) {
  if (!point) return null;
  if (point.level === 'junior') {
    return { code: `J${point.grade}`, stage: '初中衔接', book: point.book, title: point.unitTitle, zh: point.unitZh };
  }
  return CURRICULUM_UNITS[point.unit] || null;
}

function domainClass(domain) {
  return { '词汇': 'vocab', '语法': 'grammar', '读写': 'reading', '日常表达': 'speaking', '语音': 'phonics' }[domain] || 'other';
}

function skillStat(id) {
  const raw = (progress.skills || {})[id] || { seen: 0, correct: 0 };
  const seen = raw.seen || 0;
  const correct = raw.correct || 0;
  return { seen, correct, pct: seen ? Math.round((correct / seen) * 100) : 0 };
}

function skillStatus(id) {
  const stat = skillStat(id);
  if (!stat.seen) return { key: 'new', label: '未练', stat };
  const point = knowledgePoint(id);
  const minSeen = point && point.level === 'junior' ? 1 : 2;
  if (stat.seen >= minSeen && stat.pct >= 80) return { key: 'mastered', label: '已掌握', stat };
  return { key: 'practising', label: '练习中', stat };
}

function recordSkill(id, isCorrect) {
  if (!id) return;
  if (!progress.skills) progress.skills = {};
  const raw = progress.skills[id] || { seen: 0, correct: 0 };
  raw.seen = (raw.seen || 0) + 1;
  if (isCorrect) raw.correct = (raw.correct || 0) + 1;
  raw.last = dayKey();
  progress.skills[id] = raw;
}

function highSchoolPoints() {
  return Object.values(KNOWLEDGE_POINTS).filter(point => point.level === 'hs');
}

function juniorPoints() {
  return Object.values(KNOWLEDGE_POINTS).filter(point => point.level === 'junior');
}

function practicedHighSchoolCount() {
  return highSchoolPoints().filter(point => skillStat(point.id).seen > 0).length;
}

function masteredHighSchoolCount() {
  return highSchoolPoints().filter(point => skillStatus(point.id).key === 'mastered').length;
}

function knowledgeSummary(match) {
  return {
    hs: matchKnowledge(match).map(point => Object.assign({}, point, { status: skillStatus(point.id) })),
    junior: matchJunior(match) ? Object.assign({}, matchJunior(match), { status: skillStatus(matchJunior(match).id) }) : null
  };
}

function skillChip(point, extra) {
  if (!point) return '';
  const cls = point.level === 'junior' ? 'junior' : domainClass(point.domain);
  return `<button type="button" class="skill-chip ${cls}${extra ? ' ' + extra : ''}" data-skill="${esc(point.id)}"><span>${esc(point.domain)}</span>${esc(point.name)}</button>`;
}

function findEntry(word) {
  const key = String(word || '').toLowerCase();
  const pools = [];
  if (state.readMatch) pools.push(state.readMatch.glossary || []);
  if (state.customMatch) pools.push(state.customMatch.glossary || []);
  allGlossaryUnique().forEach(entry => pools.push([entry]));
  EXTRA_GLOSSARY.forEach(entry => pools.push([entry]));
  for (const pool of pools) {
    const found = pool.find(entry => entry.word.toLowerCase() === key);
    if (found) return found;
  }
  return null;
}

function rankInfo(xp) {
  let index = 0;
  for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i].xp) index = i;
  const current = RANKS[index];
  const next = RANKS[index + 1] || null;
  const pct = next ? Math.max(0, Math.min(100, ((xp - current.xp) / (next.xp - current.xp)) * 100)) : 100;
  return { current, next, pct, remaining: next ? Math.max(0, next.xp - xp) : 0 };
}

function highlightGlossary(text, glossary) {
  const escaped = esc(text);
  if (!glossary || !glossary.length) return escaped;
  const map = new Map();
  glossary.forEach(entry => {
    variantsFor(entry.word).forEach(variant => map.set(variant, entry));
  });
  const variants = Array.from(map.keys()).sort((a, b) => b.length - a.length).map(escapeRegExp);
  if (!variants.length) return escaped;
  const re = new RegExp(`\\b(${variants.join('|')})\\b`, 'gi');
  return escaped.replace(re, matched => {
    const entry = map.get(matched.toLowerCase());
    if (!entry) return matched;
    return `<button type="button" class="gloss" data-word="${esc(entry.word)}">${matched}</button>`;
  });
}

/* ---------- audio ---------- */
function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, duration, type, start, gain) {
  const ctx = audioCtx;
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain || 0.045, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.03);
}

function sfx(kind) {
  if (progress.muted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime + 0.02;
  if (kind === 'correct') {
    tone(660, 0.12, 'triangle', now, 0.04);
    tone(880, 0.16, 'triangle', now + 0.09, 0.035);
  } else if (kind === 'wrong') {
    tone(210, 0.16, 'sawtooth', now, 0.035);
    tone(160, 0.2, 'sawtooth', now + 0.1, 0.03);
  } else if (kind === 'goal') {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', now + i * 0.1, 0.045));
  } else if (kind === 'click') {
    tone(540, 0.06, 'square', now, 0.02);
  }
}

function speak(text) {
  if (!text || !('speechSynthesis' in window)) {
    toast('当前浏览器不支持语音朗读', 'bad');
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.88;
    window.speechSynthesis.speak(utter);
  } catch (err) {
    toast('朗读失败，请稍后再试', 'bad');
  }
}

/* ---------- toast / modals ---------- */
function toast(message, type) {
  const box = $('#toasts');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast' + (type ? ' ' + type : '');
  el.textContent = message;
  box.appendChild(el);
  setTimeout(() => {
    el.style.transition = 'opacity .25s, transform .25s';
    el.style.opacity = '0';
    el.style.transform = 'translateX(16px)';
    setTimeout(() => el.remove(), 300);
  }, 2800);
}

function openWordSheet(entry) {
  if (!entry) return;
  const sheet = $('#wordSheet');
  sheet.innerHTML = `
    <div class="sheet-card" role="document">
      <div class="sheet-head">
        <span class="sh-label">MATCHDAY DICTIONARY · 足球词典</span>
        <button class="sheet-close" type="button" data-close-sheet aria-label="关闭">✕</button>
      </div>
      <div class="sheet-word">${esc(entry.word)}</div>
      <div class="sheet-meta">
        <span class="sheet-pos">${esc(entry.pos || 'word')}</span>
        ${entry.phonetic ? `<span>${esc(entry.phonetic)}</span>` : ''}
      </div>
      <div class="sheet-zh">${esc(entry.zh || '')}</div>
      ${entry.example ? `<div class="sheet-ex">“${esc(entry.example)}”</div>` : ''}
      <div class="sheet-actions">
        <button class="btn btn-primary btn-small" type="button" data-speak="${esc(entry.word)}">▶ 听发音</button>
      </div>
      <div class="sheet-tip">把这个词放回新闻句子中再读一遍，记忆会更牢。比赛里遇到它，就是你的得分机会。</div>
    </div>`;
  sheet.hidden = false;
  document.body.style.overflow = 'hidden';
}

function openSkillSheet(id) {
  const point = knowledgePoint(id);
  if (!point) return;
  const sheet = $('#wordSheet');
  const unit = knowledgeUnit(point);
  const status = skillStatus(id);
  const related = MATCHES.find(match => (match.knowledge || []).includes(id) || match.junior === id);
  const statusText = status.key === 'new'
    ? '还没练过。去对应比赛，把这道知识踢进脑子。'
    : `已练 ${status.stat.seen} 题 · 答对 ${status.stat.correct} 题 · 正确率 ${status.stat.pct}%`;
  sheet.innerHTML = `
    <div class="sheet-card skill-sheet" role="document">
      <div class="sheet-head">
        <span class="sh-label">KNOWLEDGE POINT · 知识卡</span>
        <button class="sheet-close" type="button" data-close-sheet aria-label="关闭">✕</button>
      </div>
      <div class="skill-kicker">${esc(unit.stage)} · ${esc(unit.book)} · ${esc(unit.title)}</div>
      <div class="sheet-word skill-name" id="wordSheetTitle">${esc(point.name)}</div>
      <div class="sheet-meta">
        <span class="sheet-pos">${esc(point.domain)}</span>
        <span>${esc(point.id)}</span>
        <span>课标 ${esc(point.standard)}</span>
      </div>
      <div class="skill-desc">${esc(point.desc)}</div>
      <div class="skill-mastery">
        <b>掌握标准 / MASTERY</b>
        <ul>${point.mastery.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
      </div>
      <div class="skill-status ${status.key}"><span>${esc(status.label)}</span>${esc(statusText)}</div>
      <div class="sheet-actions">
        ${related ? `<a class="btn btn-primary btn-small" href="#/read/${esc(related.id)}" data-close-sheet>去对应比赛 →</a>` : ''}
        <button class="btn btn-small" type="button" data-close-sheet>继续看知识地图</button>
      </div>
      <div class="sheet-tip">新闻只是语料。先知道这个知识点考什么、怎么算掌握，再去读和练。</div>
    </div>`;
  sheet.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeSheet() {
  const sheet = $('#wordSheet');
  if (!sheet) return;
  sheet.hidden = true;
  sheet.innerHTML = '';
  document.body.style.overflow = '';
}

function openWordByWord(word) {
  openWordSheet(findEntry(word));
}

function confirmAction(opts) {
  return new Promise(resolve => {
    const wrap = $('#confirmWrap');
    wrap.innerHTML = `
      <div class="confirm-card" role="document">
        <h3 id="confirmTitle">${esc(opts.title || '确认操作')}</h3>
        <p>${esc(opts.body || '')}</p>
        <div class="confirm-actions">
          <button class="btn btn-small" type="button" id="confirmCancel">${esc(opts.cancel || '取消')}</button>
          <button class="btn btn-primary btn-small" type="button" id="confirmOk">${esc(opts.ok || '确定')}</button>
        </div>
      </div>`;
    wrap.hidden = false;
    document.body.style.overflow = 'hidden';
    let settled = false;
    const done = value => {
      if (settled) return;
      settled = true;
      wrap.hidden = true;
      wrap.innerHTML = '';
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      resolve(value);
    };
    const onKey = event => { if (event.key === 'Escape') done(false); };
    document.addEventListener('keydown', onKey);
    $('#confirmOk').addEventListener('click', () => done(true));
    $('#confirmCancel').addEventListener('click', () => done(false));
    wrap.addEventListener('click', event => { if (event.target === wrap) done(false); }, { once: true });
  });
}

/* ---------- header / routing ---------- */
function updateHud() {
  $('#hudXp').textContent = progress.xp;
  $('#hudStreak').innerHTML = `${progress.streak}<i>d</i>`;
  const soundBtn = $('#soundBtn');
  soundBtn.setAttribute('aria-pressed', String(!progress.muted));
  soundBtn.setAttribute('aria-label', progress.muted ? '开启音效' : '关闭音效');
}

function setActiveNav(name) {
  document.body.dataset.nav = name || 'focus';
  $$('#siteNav a').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === name);
  });
  $$('#mobileTabbar a').forEach(link => {
    const active = link.dataset.tab === name;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function navigate(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

function route() {
  if (timerId) { clearInterval(timerId); timerId = null; }
  state.readMatch = null;
  const hash = location.hash || '#/';
  if (hash !== '#fixtures') window.scrollTo(0, 0);
  updateHud();

  if (hash === '#fixtures') {
    renderHome();
    setActiveNav('home');
    setTimeout(() => {
      const target = $('#fixtures');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return;
  }
  if (hash.startsWith('#/read/')) {
    renderRead(hash.replace('#/read/', ''));
    setActiveNav('');
    return;
  }
  if (hash.startsWith('#/match/')) {
    startMatch(hash.replace('#/match/', ''));
    setActiveNav('');
    return;
  }
  if (hash === '#/result') {
    renderResult();
    setActiveNav('');
    return;
  }
  if (hash === '#/skills') {
    renderSkills();
    setActiveNav('skills');
    return;
  }
  if (hash === '#/words') {
    renderWords();
    setActiveNav('words');
    return;
  }
  if (hash === '#/import') {
    renderImport();
    setActiveNav('import');
    return;
  }
  renderHome();
  setActiveNav('home');
}

/* ---------- home ---------- */
function fixtureCard(match, index) {
  const previous = index > 0 ? MATCHES[index - 1] : null;
  const prevRecord = previous ? progress.matches[previous.id] : null;
  const locked = !!previous && (!prevRecord || (prevRecord.bestStars || 0) < 1);
  const record = progress.matches[match.id];
  const stars = record ? record.bestStars || 0 : 0;
  const starMarkup = [1, 2, 3].map(n => `<span class="${n <= stars ? '' : 'off'}">★</span>`).join('');
  const unit = CURRICULUM_UNITS[match.unit] || {};
  const skills = matchKnowledge(match).map(point => skillChip(point)).join('');
  const junior = matchJunior(match) ? `<span class="skill-chip junior"><span>初中</span>${esc(matchJunior(match).name)}</span>` : '';
  const best = record && record.bestPoints ? `<span class="fixture-best">✓ CLEARED · BEST <b>${record.bestPoints}</b></span>` : '';
  return `
    <article class="fixture ${locked ? 'locked' : ''}">
      <div class="fixture-top">
        <span>MATCHDAY ${esc(match.day)} / ${esc(unit.code || '')}</span>
        <span class="stars" aria-label="难度">${starMarkup}</span>
      </div>
      <h3 class="fixture-title">${esc(match.title)}</h3>
      <div class="fixture-zh">${esc(match.titleZh)} · ${esc(unit.zh || '')}</div>
      <p class="fixture-deck">${esc(match.deck)}</p>
      <div class="fixture-words">${skills}${junior}</div>
      <div class="fixture-foot">
        <span class="fixture-meta">${match.questions.length} 题 · 3 个高中目标<br>${esc(match.minutes)} · +${match.xp} XP</span>
        ${best}
        ${locked
          ? '<button class="btn btn-small" type="button" disabled>未解锁</button>'
          : `<a class="btn btn-dark btn-small" href="#/read/${esc(match.id)}">开球 <span class="arrow">→</span></a>`}
      </div>
    </article>`;
}

function customFixtureCard() {
  const match = state.customMatch;
  if (!match) return '';
  return `
    <article class="fixture">
      <div class="fixture-top">
        <span>MATCHDAY NEW / YOUR NEWS</span>
        <span class="stars">★</span>
      </div>
      <h3 class="fixture-title">${esc(match.title)}</h3>
      <div class="fixture-zh">${esc(match.titleZh)}</div>
      <p class="fixture-deck">${esc(match.deck)}</p>
      <div class="fixture-words">${match.glossary.slice(0, 3).map(entry => `<span class="chip">${esc(entry.word)}</span>`).join('')}</div>
      <div class="fixture-foot">
        <span class="fixture-meta">${match.questions.length} 题<br>你的导入赛</span>
        <span class="fixture-best">MY MATCH</span>
        <a class="btn btn-dark btn-small" href="#/read/custom">开球 <span class="arrow">→</span></a>
      </div>
    </article>`;
}

function curriculumBand() {
  const units = MATCHES.map(match => {
    const unit = CURRICULUM_UNITS[match.unit];
    if (!unit) return '';
    return `<a class="cb-unit" href="#/read/${esc(match.id)}"><span>${esc(unit.code)}</span><b>${esc(unit.zh)}</b></a>`;
  }).join('');
  return `
    <section class="curriculum-band" aria-label="本季知识地图">
      <div class="cb-copy">
        <span class="cb-kicker">SEASON MAP · 高中英语知识图谱</span>
        <h2>先学知识，再读新闻。</h2>
        <p>6 场新闻赛覆盖 18 个高中知识目标，每个目标都来自高中英语教材单元；另有 6 个初中语法点做衔接。已练 <b>${practicedHighSchoolCount()}</b> / 18。</p>
        <div class="cb-units">${units}</div>
      </div>
      <a class="btn btn-dark" href="#/skills">打开知识地图 <span class="arrow">→</span></a>
    </section>`;
}

function renderHome() {
  const rank = rankInfo(progress.xp);
  const bank = allGlossaryUnique();
  const word = bank[dayOfYear() % bank.length];
  const cards = MATCHES.map((match, index) => fixtureCard(match, index)).join('');
  const app = $('#app');
  app.innerHTML = `
  <div class="wrap">
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow"><span class="dot"></span>SEASON 2026 · 高中英语 · 新闻即教材</div>
        <h1>读懂<span class="hl">足球</span>，<br><span class="outline">踢好英语</span>。</h1>
        <p class="lede">把足球头条变成高中英语训练场：每场锁定 3 个高中知识目标，用新闻语料练词汇、语法和阅读。像踢球一样，把知识练成本能。</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#fixtures">今日开球 <span class="arrow">→</span></a>
          <a class="btn" href="#/skills">先看知识地图</a>
        </div>
        <p class="hero-note">6 场新闻赛 · 18 个高中知识目标 · 6 个初中衔接点 · 进度自动保存</p>
      </div>
      <div class="hero-art">
        <div class="programme">
          <div class="prog-top"><span>MATCHDAY PROGRAMME</span><span>ISSUE 06 / 2026</span></div>
          <div class="prog-pitch">
            <div class="prog-goal"></div>
            <div class="prog-num">90<small>'</small></div>
            <div class="prog-ball">${ballSvg()}</div>
            <div class="prog-label">THE LEARNING PITCH</div>
          </div>
          <div class="prog-word">
            <div class="pw-label"><span>WORD OF THE DAY</span><span>今日一词</span></div>
            <div class="pw-main">
              <b>${esc(word.word)}</b>
              <span>${esc(word.phonetic || '')}</span>
              <span>${esc(word.zh)}</span>
              <button class="pw-speak" type="button" data-speak="${esc(word.word)}" aria-label="朗读 ${esc(word.word)}">▶</button>
            </div>
          </div>
          <div class="prog-stamp">FREE KICK</div>
        </div>
      </div>
    </section>

    <section class="scoreboard" aria-label="学习数据">
      <div class="sb-cell">
        <span class="sb-label">TOTAL XP</span>
        <span class="sb-value">${progress.xp}<small>XP</small></span>
        <span class="sb-sub">累积经验值</span>
      </div>
      <div class="sb-cell">
        <span class="sb-label">STREAK</span>
        <span class="sb-value">${progress.streak}<small>天</small></span>
        <span class="sb-sub">连续完成比赛</span>
      </div>
      <div class="sb-cell">
        <span class="sb-label">SKILLS / 知识</span>
        <span class="sb-value">${practicedHighSchoolCount()}<small>/18</small></span>
        <span class="sb-sub">已练高中知识目标</span>
      </div>
      <div class="sb-cell">
        <span class="sb-label">RANK / 段位</span>
        <span class="sb-value">${esc(rank.current.zh)}</span>
        <span class="sb-sub">${rank.next ? `距 ${esc(rank.next.zh)} 还差 ${rank.remaining} XP` : '已达最高段位'}</span>
        <div class="rank-bar"><i style="width:${rank.pct.toFixed(1)}%"></i></div>
      </div>
    </section>

    ${curriculumBand()}

    <section id="fixtures">
      <div class="section-head">
        <span class="sec-no">01</span>
        <h2>FIXTURES<span>赛程</span></h2>
        <p>每场新闻 = 3 个高中知识目标 + 1 个初中衔接点 + 8 道题。新闻只是语料，先把知识踢进脑子。上一场至少拿到 1 星，就能解锁下一场。</p>
      </div>
      <div class="fixtures-grid">
        ${cards}
        ${customFixtureCard()}
      </div>
    </section>

    <section class="how">
      <div class="how-item">
        <div class="how-num">01</div>
        <h3>CHECK THE TARGET / 看目标</h3>
        <p>每场先看 3 个高中知识目标和 1 个初中衔接点。点开知识卡，能看到课标条目和掌握标准。</p>
      </div>
      <div class="how-item">
        <div class="how-num">02</div>
        <h3>READ FOR LANGUAGE / 读语料</h3>
        <p>新闻是语料，不是考试重点。带着目标词和句型去读，点高亮词查释义、听发音。</p>
      </div>
      <div class="how-item">
        <div class="how-num">03</div>
        <h3>PLAY TO MASTER / 练到掌握</h3>
        <p>8 道题都标注对应知识点。答完看知识提示，结算页会记录每个目标是“练习中”还是“已掌握”。</p>
      </div>
    </section>
  </div>`;
  updateHud();
}

/* ---------- read screen ---------- */
function glossaryRail(match) {
  const items = match.glossary.map(entry => `
    <div class="rail-item">
      <div class="ri-main">
        <div class="ri-word">
          <b>${esc(entry.word)}</b>
          ${entry.phonetic ? `<span>${esc(entry.phonetic)}</span>` : ''}
          <span class="chip" style="font-size:8px;padding:1px 4px">${esc(entry.pos || '')}</span>
        </div>
        <div class="ri-zh">${esc(entry.zh)}</div>
      </div>
      <button class="rail-speak" type="button" data-speak="${esc(entry.word)}" aria-label="朗读 ${esc(entry.word)}">▶</button>
    </div>`).join('');
  return `
    <aside class="glossary-rail">
      <div class="rail-head"><span>MATCH GLOSSARY</span><b>本场词汇 ${match.glossary.length}</b></div>
      <div class="rail-list">${items}</div>
      <div class="rail-foot">
        <div class="rail-note">点正文里高亮的词，可以看中文释义和例句，也能听发音。</div>
        <a class="btn btn-dark btn-small" href="#/match/${esc(match.id)}">开始比赛 <span class="arrow">→</span></a>
      </div>
    </aside>`;
}

function knowledgeBrief(match) {
  const unit = CURRICULUM_UNITS[match.unit];
  if (!unit) return '';
  const junior = matchJunior(match);
  return `
    <section class="knowledge-brief">
      <div class="kb-top"><span class="kb-label">本场知识目标 / TARGETS</span><a href="#/skills">知识地图 →</a></div>
      <div class="kb-unit"><span>${esc(unit.code)}</span><b>${esc(unit.title)}</b>${esc(unit.zh)} · ${esc(unit.stage)} · ${esc(unit.book)}</div>
      <div class="kb-chips">
        ${matchKnowledge(match).map(point => skillChip(point)).join('')}
        ${junior ? `<button type="button" class="skill-chip junior" data-skill="${esc(junior.id)}"><span>初中</span>${esc(junior.book)} · ${esc(junior.name)}</button>` : ''}
      </div>
      <p class="kb-focus">${esc(match.focus)}。<span>新闻只是语料，题目会直接检查这些知识。</span></p>
    </section>`;
}

function renderRead(id) {
  const match = getMatch(id);
  if (!match) { navigate('#/'); return; }
  state.readMatch = match;
  const paragraphs = match.paragraphs.map(p => `<p>${highlightGlossary(p, match.glossary)}</p>`).join('');
  const questionCount = match.questions.length;
  const hasTargets = matchKnowledge(match).length > 0;
  const targetLine = hasTargets ? '3 个高中目标 + 1 个初中衔接' : '自定义新闻 · 自动出题';
  $('#app').innerHTML = `
    <div class="wrap subpage">
      <a class="back-link" href="#/">← 返回赛程</a>
      ${knowledgeBrief(match)}
      <div class="read-grid">
        <div>
          <article class="article">
            <div class="article-meta">
              <span class="live">● NEWSROOM</span>
              <span>MATCHDAY ${esc(match.day)} · ${esc((CURRICULUM_UNITS[match.unit] || {}).code || '')}</span>
              <span>${esc(match.date)}</span>
              <span>${esc(match.tag)}</span>
            </div>
            <h1>${esc(match.title)}</h1>
            <div class="article-zh">${esc(match.titleZh)}</div>
            <p class="deck">${esc(match.deck)}</p>
            <div class="article-body">${paragraphs}</div>
            <div class="read-tip">
              <span class="tip-mark">TIP</span>
              <div><b>读法：</b>${hasTargets ? '先看上方知识目标，再带着目标词和句型通读。点高亮词看释义、听发音；读懂了再开球，题目会直接检查这些知识。' : '先通读全文抓大意，再点开高亮词看释义、听发音。读懂了再开球。'}</div>
            </div>
            <div class="read-cta">
              <div class="rc-meta"><b>${questionCount} 道题</b> · ${targetLine}<br>${esc(match.minutes)} · 最高 +${match.xp} XP</div>
              <a class="btn btn-dark" href="#/match/${esc(match.id)}">开始比赛 <span class="arrow">→</span></a>
            </div>
          </article>
        </div>
        ${glossaryRail(match)}
      </div>
      <div class="mobile-read-bar">
        <div class="mrb-meta"><b>${questionCount} 道题</b><span>${hasTargets ? '3 高中目标 · ' : ''}${esc(match.minutes)}</span></div>
        <a class="btn btn-primary" href="#/match/${esc(match.id)}">开始比赛 <span class="arrow">→</span></a>
      </div>
    </div>`;
  updateHud();
}

/* ---------- match screen ---------- */
function prepareQuestion(question) {
  const opts = shuffle(question.options.map((text, index) => ({ text, correct: index === question.answer })));
  const correctIndex = opts.findIndex(option => option.correct);
  const correctText = opts[correctIndex].text;
  let learnWord = null;
  if (question.type === 'meaning') learnWord = question.word;
  else if (question.type === 'cloze') {
    const entry = findEntry(correctText);
    if (entry) learnWord = entry.word;
  }
  return Object.assign({}, question, { opts, correctIndex, correctText, learnWord });
}

function startMatch(id) {
  const match = getMatch(id);
  if (!match) { navigate('#/'); return; }
  state.readMatch = match;
  state.quiz = {
    match,
    questions: shuffle(match.questions.map(prepareQuestion)),
    index: 0,
    points: 0,
    correctCount: 0,
    attempted: 0,
    combo: 0,
    maxCombo: 0,
    lives: 3,
    results: [],
    wrong: [],
    answered: false,
    selected: null,
    timeLeft: TIME_LIMIT
  };
  renderMatchShell();
  showQuestion();
}

function renderMatchShell() {
  const quiz = state.quiz;
  const match = quiz.match;
  const total = quiz.questions.length;
  const peek = match.paragraphs.map(p => `<p>${highlightGlossary(p, match.glossary)}</p>`).join('');
  $('#app').innerHTML = `
    <div class="wrap match-wrap">
      <div class="match-topbar">
        <button class="quit-btn" type="button" id="quitMatch">← 退出比赛</button>
        <span class="mt-label">KICK-OFF · ${total} QUESTIONS${matchKnowledge(match).length ? ` · ${matchKnowledge(match).length} TARGETS` : ''}</span>
      </div>

      <div class="match-scoreboard">
        <div class="ms-match">
          <div class="ms-day">MATCHDAY ${esc(match.day)} / ${esc((CURRICULUM_UNITS[match.unit] || {}).code || match.tag)} · ${esc(match.tag)}</div>
          <div class="ms-title">${esc(match.title)}</div>
        </div>
        <div class="ms-score" id="msScore">
          <b id="scoreVal">0</b><span>PTS</span>
        </div>
        <div class="ms-right">
          <div class="ms-qcount">Q <b id="qNow">1</b> / ${total}<br>${esc(match.tag)}</div>
          <div class="ms-lives" id="msLives" aria-label="剩余机会"></div>
        </div>
      </div>

      <div class="pitch-wrap">
        <div class="pitch">
          <div class="pitch-box"></div>
          <div class="pitch-goal"></div>
          <div class="pitch-defenders"><i style="left:31%">✕</i><i style="left:53%">✕</i><i style="left:71%">✕</i></div>
          <div class="ball" id="ball" style="left:7%">${ballSvg()}</div>
          <div class="pitch-goal-flash" id="goalFlash">GOAL!</div>
        </div>
        <div class="pitch-caption"><span>KICK-OFF</span><span>YOUR PROGRESS / 进攻进度</span><span>GOAL</span></div>
      </div>

      <div class="match-grid">
        <div class="q-card" id="qCard"></div>
        <aside class="match-side">
          <div class="side-card map-side">
            <div class="side-head"><b>QUESTION MAP</b><span>答题进度</span></div>
            <div class="side-body"><div class="q-map" id="qMap"></div></div>
          </div>
          <div class="side-card knowledge-side">
            <div class="side-head"><b>KNOWLEDGE</b><span>本场知识</span></div>
            <div class="side-body">
              <div class="side-skills">
                ${matchKnowledge(match).map(point => `<span class="skill-mini ${domainClass(point.domain)}"><span>${esc(point.domain)}</span>${esc(point.name)}</span>`).join('')}
                ${matchJunior(match) ? `<span class="skill-mini junior"><span>初中</span>${esc(matchJunior(match).name)}</span>` : ''}
              </div>
              <div class="side-skill-note">${matchKnowledge(match).length ? '每道题都对应一个目标；答完看知识提示。' : '自定义新闻赛：系统自动识别核心词，题目以词义和填空为主。'}</div>
            </div>
          </div>

          <div class="side-card combo-side">
            <div class="side-head"><b>COMBO</b><span>连击</span></div>
            <div class="side-body">
              <div class="combo-box">
                <div class="combo-num" id="comboNum">0</div>
                <div class="combo-label">连续答对<br><b>+2</b> 分 / 连击</div>
              </div>
            </div>
          </div>
          <div class="side-card report-side">
            <div class="side-head"><b>MATCH REPORT</b><span>原文</span></div>
            <div class="side-body">
              <div class="side-note">卡住了？回看原文找线索，点高亮词还能查释义。</div>
              <div class="article-peek" id="peek"><div class="peek-inner">${peek}</div></div>
              <button class="peek-toggle" type="button" id="peekToggle">展开原文 ↓</button>
            </div>
          </div>
        </aside>
      </div>
    </div>`;

  $('#quitMatch').addEventListener('click', async () => {
    const ok = await confirmAction({
      title: '要提前离场吗？',
      body: '本场进度不会保存，已答对的词汇也不会进入词库。',
      ok: '离场',
      cancel: '继续比赛'
    });
    if (ok) navigate('#/');
  });

  $('#peekToggle').addEventListener('click', () => {
    const peekEl = $('#peek');
    const open = peekEl.classList.toggle('open');
    $('#peekToggle').textContent = open ? '收起原文 ↑' : '展开原文 ↓';
  });

  $('#qCard').addEventListener('click', event => {
    const option = event.target.closest('.option');
    if (option && !option.disabled) {
      handleAnswer(Number(option.dataset.index), false);
      return;
    }
    const next = event.target.closest('.fb-next');
    if (next) nextQuestion();
  });

  updateScoreboard();
  updatePitch();
}

function updateScoreboard() {
  const quiz = state.quiz;
  if (!quiz) return;
  const total = quiz.questions.length;
  const scoreEl = $('#scoreVal');
  if (scoreEl) scoreEl.textContent = quiz.points;
  const qNow = $('#qNow');
  if (qNow) qNow.textContent = Math.min(quiz.index + 1, total);
  const lives = $('#msLives');
  if (lives) lives.innerHTML = [0, 1, 2].map(i => `<span class="life ${i < quiz.lives ? '' : 'lost'}">${ballSvg()}</span>`).join('');
  const combo = $('#comboNum');
  if (combo) combo.textContent = quiz.combo;
  const map = $('#qMap');
  if (map) {
    map.innerHTML = quiz.questions.map((_, i) => {
      const result = quiz.results[i];
      let cls = '';
      if (result === 'correct') cls = 'done-correct';
      else if (result === 'wrong') cls = 'done-wrong';
      else if (i === quiz.index && !quiz.answered) cls = 'current';
      return `<span class="${cls}">${i + 1}</span>`;
    }).join('');
  }
}

function updatePitch() {
  const quiz = state.quiz;
  if (!quiz) return;
  const ball = $('#ball');
  if (!ball) return;
  const total = quiz.questions.length;
  const left = 7 + (quiz.correctCount / total) * 77;
  ball.style.left = left.toFixed(2) + '%';
  ball.classList.remove('kick');
  void ball.offsetWidth;
  ball.classList.add('kick');
}

function showGoalFlash() {
  const flash = $('#goalFlash');
  if (!flash) return;
  flash.classList.remove('show');
  void flash.offsetWidth;
  flash.classList.add('show');
}

function startTimer() {
  clearInterval(timerId);
  const startedAt = Date.now();
  updateTimerUI(TIME_LIMIT);
  timerId = setInterval(() => {
    const quiz = state.quiz;
    if (!quiz || quiz.answered) {
      clearInterval(timerId);
      timerId = null;
      return;
    }
    const remaining = Math.max(0, TIME_LIMIT - (Date.now() - startedAt));
    quiz.timeLeft = remaining;
    updateTimerUI(remaining);
    if (remaining <= 0) {
      clearInterval(timerId);
      timerId = null;
      handleAnswer(null, true);
    }
  }, 100);
}

function updateTimerUI(remaining) {
  const num = $('#timerNum');
  const fill = $('#timerFill');
  if (!num || !fill) return;
  const seconds = Math.ceil(remaining / 1000);
  num.textContent = seconds + 's';
  fill.style.width = ((remaining / TIME_LIMIT) * 100).toFixed(2) + '%';
  const low = remaining <= 10000;
  num.classList.toggle('low', low);
  fill.classList.toggle('low', low);
}

function showQuestion() {
  const quiz = state.quiz;
  if (!quiz) return;
  const q = quiz.questions[quiz.index];
  const total = quiz.questions.length;
  const typeLabel = { meaning: '词义 · MEANING', cloze: '填空 · CLOZE', reading: '理解 · READING' }[q.type] || 'QUESTION';
  const skill = knowledgePoint(q.skillId);
  const skillLabel = skill ? `${skill.level === 'junior' ? '初中 · ' : ''}${skill.domain} · ${skill.name}` : '';
  let body = '';
  if (q.type === 'meaning') {
    body = `<div class="q-prompt">“${esc(q.word)}” 在新闻里是什么意思？</div>
      <div class="q-hint">选出最接近的中文释义</div>`;
  } else if (q.type === 'cloze') {
    body = `<div class="q-playing">${esc(q.text).split('___').join('<span class="blank"></span>')}</div>
      <div class="q-hint">选出最合适的词补全句子</div>`;
  } else {
    body = `<div class="q-reading-en">${esc(q.prompt)}</div>
      <div class="q-reading-zh">${esc(q.promptZh || '根据新闻内容作答')}</div>
      <div class="q-hint">回到新闻里找依据</div>`;
  }
  const options = q.opts.map((option, i) => `
    <button class="option" type="button" data-index="${i}">
      <span class="key">${String.fromCharCode(65 + i)}</span>
      <span class="option-text">${esc(option.text)}</span>
    </button>`).join('');
  $('#qCard').innerHTML = `
    <div class="q-head">
      <div class="q-head-tags">
        <span class="q-type">${typeLabel}</span>
        ${skill ? `<span class="q-skill ${skill.level === 'junior' ? 'junior' : domainClass(skill.domain)}">${esc(skillLabel)}</span>` : ''}
      </div>
      <span class="q-index">Q ${quiz.index + 1} / ${total}</span>
      <div class="q-timer"><span class="q-timer-num" id="timerNum">25s</span></div>
    </div>
    <div class="timer-track"><div class="timer-fill" id="timerFill"></div></div>
    <div class="q-body">${body}</div>
    <div class="q-options">${options}</div>
    <div id="feedbackSlot"></div>`;
  quiz.answered = false;
  quiz.selected = null;
  quiz.timeLeft = TIME_LIMIT;
  updateScoreboard();
  updatePitch();
  startTimer();
  if (quiz.index > 0 && window.matchMedia('(max-width: 640px)').matches) {
    const card = $('#qCard');
    if (card) setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  }
}

function nextQuestion() {
  const quiz = state.quiz;
  if (!quiz) return;
  if (quiz.lives <= 0 || quiz.index >= quiz.questions.length - 1) {
    finishMatch();
    return;
  }
  quiz.index += 1;
  showQuestion();
}

function handleAnswer(selected, timedOut) {
  const quiz = state.quiz;
  if (!quiz || quiz.answered) return;
  quiz.answered = true;
  quiz.selected = selected;
  if (timerId) { clearInterval(timerId); timerId = null; }

  const q = quiz.questions[quiz.index];
  const isCorrect = selected !== null && selected === q.correctIndex;
  recordSkill(q.skillId, isCorrect);
  quiz.attempted += 1;
  let gained = 0;

  if (isCorrect) {
    quiz.correctCount += 1;
    quiz.combo += 1;
    quiz.maxCombo = Math.max(quiz.maxCombo, quiz.combo);
    gained = 10 + Math.min(quiz.combo, 5) * 2 + (quiz.timeLeft >= 15000 ? 3 : 0);
    quiz.points += gained;
    quiz.results.push('correct');
    if (q.learnWord) {
      const word = q.learnWord.toLowerCase();
      if (!progress.learned.includes(word)) progress.learned.push(word);
    }
    sfx('correct');
    showPointsPop(gained);
    if (quiz.correctCount === quiz.questions.length) {
      setTimeout(() => { sfx('goal'); showGoalFlash(); }, 300);
    }
  } else {
    quiz.combo = 0;
    quiz.lives = Math.max(0, quiz.lives - 1);
    quiz.results.push('wrong');
    quiz.wrong.push({
      question: q,
      selectedText: selected === null ? null : q.opts[selected].text,
      timedOut: !!timedOut,
      correctText: q.correctText
    });
    sfx('wrong');
  }

  markOptions(quiz, q, selected);
  updateScoreboard();
  updatePitch();
  showFeedback(quiz, q, isCorrect, timedOut, gained);
}

function markOptions(quiz, question, selected) {
  $$('.option').forEach((button, index) => {
    button.disabled = true;
    if (index === question.correctIndex) {
      button.classList.add('correct');
      button.insertAdjacentHTML('beforeend', '<span class="mark">✓</span>');
    } else if (index === selected) {
      button.classList.add('wrong');
      button.insertAdjacentHTML('beforeend', '<span class="mark">✕</span>');
    } else {
      button.classList.add('dim');
    }
    button.removeAttribute('data-index');
  });
}

function showPointsPop(gained) {
  const parent = $('#msScore');
  if (!parent) return;
  const span = document.createElement('span');
  span.className = 'points-pop';
  span.textContent = '+' + gained;
  parent.appendChild(span);
  setTimeout(() => span.remove(), 1100);
}

function showFeedback(quiz, question, isCorrect, timedOut, gained) {
  const slot = $('#feedbackSlot');
  if (!slot) return;
  const titles = ['球进了！', '漂亮的推进！', '世界波！', '教科书式答案！'];
  const title = isCorrect ? titles[Math.min(quiz.combo - 1, titles.length - 1)] : (timedOut ? '时间到！' : '被断了！');
  const speakText = question.type === 'meaning' ? question.word : (question.type === 'cloze' ? question.correctText : '');
  const isLast = quiz.lives <= 0 || quiz.index >= quiz.questions.length - 1;
  slot.innerHTML = `
    <div class="feedback ${isCorrect ? '' : 'bad'}" role="status" aria-live="polite">
      <span class="fb-icon">${isCorrect ? '✓' : '!'}</span>
      <div class="fb-main">
        <div class="fb-title">${title}${isCorrect ? ` · +${gained} 分` : ''}</div>
        <div class="fb-text">正确：<b>${esc(question.correctText)}</b> · ${esc(question.explain)}</div>
        ${knowledgePoint(question.skillId) ? `<div class="fb-skill"><span>${knowledgePoint(question.skillId).level === 'junior' ? '初中衔接' : '本场知识'} · ${esc(knowledgePoint(question.skillId).domain)}</span><b>${esc(knowledgePoint(question.skillId).name)}</b>${question.note ? `<em>${esc(question.note)}</em>` : ''}</div>` : ''}
      </div>
      <div class="fb-actions">
        ${speakText ? `<button class="fb-speak" type="button" data-speak="${esc(speakText)}" aria-label="朗读">▶</button>` : ''}
        <button class="fb-next" type="button">${isLast ? '查看结果 →' : '下一题 →'}</button>
      </div>
    </div>`;
  if (window.matchMedia('(max-width: 640px)').matches) {
    setTimeout(() => slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }
}

function finishMatch() {
  if (timerId) { clearInterval(timerId); timerId = null; }
  const quiz = state.quiz;
  if (!quiz) return;
  const total = quiz.questions.length;
  const attempted = Math.max(1, quiz.attempted);
  const accuracy = quiz.correctCount / attempted;
  const completion = quiz.correctCount / total;
  let stars = 0;
  if (completion >= 0.9 && accuracy >= 0.9) stars = 3;
  else if (completion >= 0.7 && accuracy >= 0.7) stars = 2;
  else if (completion >= 0.5 && accuracy >= 0.5) stars = 1;
  const xpEarned = quiz.points + (accuracy >= 0.7 ? 20 : 0) + (stars >= 2 ? 15 : 0);
  progress.xp += xpEarned;

  const id = quiz.match.id;
  const prev = progress.matches[id] || { bestStars: 0, bestPoints: 0, plays: 0, bestAccuracy: 0 };
  progress.matches[id] = {
    bestStars: Math.max(prev.bestStars || 0, stars),
    bestPoints: Math.max(prev.bestPoints || 0, quiz.points),
    plays: (prev.plays || 0) + 1,
    bestAccuracy: Math.max(prev.bestAccuracy || 0, accuracy)
  };

  const today = dayKey();
  if (progress.lastPlayed !== today) {
    progress.streak = progress.lastPlayed === yesterdayKey() ? progress.streak + 1 : 1;
    progress.lastPlayed = today;
  }

  const newBadges = [];
  const earn = badgeId => {
    if (!progress.badges.includes(badgeId)) {
      progress.badges.push(badgeId);
      newBadges.push(badgeId);
    }
  };
  if (stars >= 1) earn('first_win');
  if (quiz.correctCount === total && quiz.attempted === total) earn('perfect');
  if (quiz.maxCombo >= 5) earn('combo5');
  if (progress.learned.length >= 20) earn('collector');
  if (MATCHES.every(match => progress.matches[match.id] && progress.matches[match.id].bestStars >= 1)) earn('all_matches');
  if (progress.streak >= 3) earn('streak3');

  saveProgress();
  state.result = {
    matchId: id,
    title: quiz.match.title,
    day: quiz.match.day,
    tag: quiz.match.tag,
    points: quiz.points,
    correct: quiz.correctCount,
    total,
    attempted: quiz.attempted,
    accuracy: Math.round(accuracy * 100),
    completion: Math.round(completion * 100),
    maxCombo: quiz.maxCombo,
    xpEarned,
    stars,
    wrong: quiz.wrong,
    newBadges,
    knowledge: knowledgeSummary(quiz.match),
    lives: quiz.lives
  };
  state.quiz = null;
  navigate('#/result');
}

/* ---------- result ---------- */
function questionLabel(question) {
  if (question.type === 'meaning') return `“${question.word}” 在新闻里是什么意思？`;
  if (question.type === 'cloze') return question.text;
  return question.prompt || '';
}

function renderResult() {
  const result = state.result;
  if (!result) { navigate('#/'); return; }
  const stars = [1, 2, 3].map(n => `<span class="${n <= result.stars ? 'on' : ''}">★</span>`).join('');
  const newBadges = (result.newBadges || []).map(id => {
    const badge = BADGES[id];
    if (!badge) return '';
    return `<div class="badge"><span class="b-icon">${badge.icon}</span>${esc(badge.name)}</div>`;
  }).join('');
  const wrongItems = (result.wrong || []).map(item => `
    <div class="wrong-item">
      <div class="wi-q">${esc(questionLabel(item.question))}</div>
      <div class="wi-a">你选：<b>${item.timedOut ? '超时未答' : esc(item.selectedText)}</b> · 正确：<b>${esc(item.correctText)}</b></div>
      <div class="wi-ex">${esc(item.question.explain)}</div>
    </div>`).join('');
  const nextIndex = MATCHES.findIndex(match => match.id === result.matchId);
  const nextMatch = nextIndex >= 0 ? MATCHES[nextIndex + 1] : null;
  const nextUnlocked = nextMatch && result.stars >= 1;
  const nextNote = nextMatch && !nextUnlocked
    ? `<span class="chip">下一场需本场至少 1 星解锁</span>`
    : '';

  $('#app').innerHTML = `
    <div class="wrap">
      <div class="result-wrap">
        <div class="fulltime-label">FULL TIME · MATCHDAY ${esc(result.day)}</div>
        <h1 class="result-title">比赛结束</h1>
        <div class="result-sub">${esc(result.title)} · ${esc(result.tag)}</div>

        <div class="result-card">
          <div class="result-main">
            <div class="ring" style="--p:${result.accuracy}">
              <div class="ring-inner"><b>${result.accuracy}%</b><span>ACCURACY / 正确率</span></div>
            </div>
            <div class="result-stats">
              <div class="rs-item">
                <div class="rs-label">SCORE / 本场得分</div>
                <div class="rs-value">${result.points}<small> pts</small></div>
              </div>
              <div class="rs-item">
                <div class="rs-label">GOALS / 答对</div>
                <div class="rs-value">${result.correct}<small> / ${result.total}</small></div>
              </div>
              <div class="rs-item">
                <div class="rs-label">MAX COMBO / 最高连击</div>
                <div class="rs-value">${result.maxCombo}<small> x</small></div>
              </div>
              <div class="rs-item">
                <div class="rs-label">XP EARNED / 经验值</div>
                <div class="rs-value">+${result.xpEarned}<small> XP</small></div>
              </div>
            </div>
          </div>

          <div class="result-section" style="text-align:center">
            <div class="result-stars" aria-label="获得 ${result.stars} 星">${stars}</div>
            <div class="fulltime-label" style="margin-top:6px">${result.stars >= 3 ? 'PERFECT MATCH · 完美比赛' : result.stars === 2 ? 'STRONG PERFORMANCE · 表现稳健' : result.stars === 1 ? 'MATCH CLEARED · 完成比赛' : 'KEEP TRAINING · 继续训练'}</div>
          </div>

          ${newBadges ? `<div class="result-section"><h3>NEW BADGES / 本场新徽章</h3><div class="badge-row">${newBadges}</div></div>` : ''}

          ${result.knowledge && (result.knowledge.hs.length || result.knowledge.junior) ? `<div class="result-section"><h3>KNOWLEDGE / 本场知识</h3><div class="result-skills">${result.knowledge.hs.map(point => `<button class="result-skill ${domainClass(point.domain)}" type="button" data-skill="${esc(point.id)}"><span>${esc(point.domain)}</span><b>${esc(point.name)}</b><i class="us-status ${point.status.key}">${esc(point.status.label)}${point.status.stat.seen ? ` · ${point.status.stat.correct}/${point.status.stat.seen}` : ''}</i></button>`).join('')}${result.knowledge.junior ? `<button class="result-skill junior" type="button" data-skill="${esc(result.knowledge.junior.id)}"><span>初中衔接</span><b>${esc(result.knowledge.junior.name)}</b><i class="us-status ${result.knowledge.junior.status.key}">${esc(result.knowledge.junior.status.label)}${result.knowledge.junior.status.stat.seen ? ` · ${result.knowledge.junior.status.stat.correct}/${result.knowledge.junior.status.stat.seen}` : ''}</i></button>` : ''}</div><p class="result-knowledge-note">新闻只是语料。点知识卡看掌握标准；高中目标至少 2 题、初中衔接 1 题，正确率 80% 以上才算“已掌握”。</p></div>` : ''}

          ${wrongItems ? `<div class="result-section"><h3>REVIEW / 错题复盘</h3><div class="wrong-list">${wrongItems}</div></div>` : ''}
        </div>

        <div class="result-actions">
          <a class="btn" href="#/">返回赛程</a>
          <a class="btn btn-primary" href="#/match/${esc(result.matchId)}">再赛一场 ↻</a>
          ${nextUnlocked ? `<a class="btn btn-dark" href="#/read/${esc(nextMatch.id)}">下一场 →</a>` : ''}
          ${nextNote}
        </div>
        <p class="fulltime-label" style="margin-top:20px">${result.newBadges && result.newBadges.length ? '新徽章已收入收藏。' : '每天踢一场，词汇和语感都会长出来。'}</p>
      </div>
    </div>`;

  updateHud();
  if (result.stars >= 2) launchConfetti();
}

function launchConfetti() {
  const canvas = $('#confetti');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.hidden = false;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#D9F45B', '#0C3B2A', '#F4552A', '#F2EDE1', '#14563C'];
  const particles = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.5,
    w: 6 + Math.random() * 7,
    h: 8 + Math.random() * 8,
    vx: -1.5 + Math.random() * 3,
    vy: 2 + Math.random() * 4,
    rot: Math.random() * Math.PI,
    vr: -0.12 + Math.random() * 0.24,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  const start = performance.now();
  function frame(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.03;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (now - start < 2800) requestAnimationFrame(frame);
    else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.hidden = true;
    }
  }
  requestAnimationFrame(frame);
}

/* ---------- word bank ---------- */
function wordBank() {
  const map = new Map();
  MATCHES.forEach(match => {
    match.glossary.forEach(entry => {
      const key = entry.word.toLowerCase();
      if (!map.has(key)) map.set(key, Object.assign({}, entry, { sources: [], sourceIds: [] }));
      const item = map.get(key);
      if (!item.sources.includes(match.day)) {
        item.sources.push(match.day);
        item.sourceIds.push(match.id);
      }
    });
  });
  return Array.from(map.values()).sort((a, b) => a.word.localeCompare(b.word));
}

function renderSkills() {
  const hs = highSchoolPoints();
  const juniors = juniorPoints();
  const practiced = practicedHighSchoolCount();
  const mastered = masteredHighSchoolCount();
  const unitCards = MATCHES.map((match, index) => {
    const unit = CURRICULUM_UNITS[match.unit];
    const junior = matchJunior(match);
    const juniorStatus = junior ? skillStatus(junior.id) : null;
    const skills = matchKnowledge(match).map(point => {
      const status = skillStatus(point.id);
      return `<button class="unit-skill ${domainClass(point.domain)}" type="button" data-skill="${esc(point.id)}">
        <span class="us-domain">${esc(point.domain)}</span>
        <b>${esc(point.name)}</b>
        <i class="us-status ${status.key}">${esc(status.label)}${status.stat.seen ? ` · ${status.stat.pct}%` : ''}</i>
      </button>`;
    }).join('');
    return `
      <article class="unit-card">
        <div class="unit-top"><span>MATCHDAY ${esc(match.day)} · ${esc(unit.code)}</span><span>${esc(unit.stage)} · ${esc(unit.book)}</span></div>
        <h2>${esc(unit.title)}<span>${esc(unit.zh)}</span></h2>
        <p class="unit-focus">${esc(match.focus)}</p>
        <div class="unit-skills">${skills}</div>
        ${junior ? `<div class="unit-junior"><span>初中衔接</span><button type="button" class="junior-link" data-skill="${esc(junior.id)}">${esc(junior.book)} · ${esc(junior.name)}</button><i class="us-status ${juniorStatus.key}">${esc(juniorStatus.label)}${juniorStatus.stat.seen ? ` · ${juniorStatus.stat.pct}%` : ''}</i></div>` : ''}
        <div class="unit-foot">
          <span>${match.questions.length} 题 · ${esc(match.minutes)}</span>
          <a class="btn btn-dark btn-small" href="#/read/${esc(match.id)}">用这场新闻练 →</a>
        </div>
      </article>`;
  }).join('');

  $('#app').innerHTML = `
    <div class="wrap subpage">
      <div class="words-head">
        <h1>KNOWLEDGE MAP<span>高中英语知识地图 · 新闻只是语料</span></h1>
        <div class="words-count">${hs.length} 个高中目标 · ${juniors.length} 个初中衔接</div>
      </div>
      <div class="skill-overview">
        <div class="so-cell"><span>高中目标</span><b>${hs.length}</b><small>覆盖 6 个教材单元</small></div>
        <div class="so-cell"><span>已练目标</span><b>${practiced}</b><small>至少做过 1 道题</small></div>
        <div class="so-cell"><span>已掌握</span><b>${mastered}</b><small>高中 ≥2 题 / 初中 1 题，正确率 80%</small></div>
        <div class="so-cell"><span>初中衔接</span><b>${juniors.length}</b><small>每场 1 个语法复习点</small></div>
      </div>
      <p class="skills-source">知识目标、册次与掌握标准参考 <a href="${esc(KNOWLEDGE_SOURCE.url)}" target="_blank" rel="noopener">${esc(KNOWLEDGE_SOURCE.name)}</a>（${esc(KNOWLEDGE_SOURCE.license)}）。足球新闻、题目与解析为本站原创；点任意知识点可看课标条目和掌握标准。</p>
      <div class="unit-list">${unitCards}</div>
    </div>`;
  updateHud();
}

function renderWords() {
  const bank = wordBank();
  const filters = [{ id: 'all', label: 'ALL / 全部' }].concat(MATCHES.map(match => ({ id: match.id, label: `MD ${match.day}` })));
  $('#app').innerHTML = `
    <div class="wrap subpage">
      <div class="words-head">
        <h1>WORD BANK<span>足球英语词库 · 边看球边记词</span></h1>
        <div class="words-count" id="wordsCount">${bank.length} 个核心词</div>
      </div>
      <div class="words-toolbar">
        <div class="search-box">
          <span class="s-icon">⌕</span>
          <input id="wordSearch" type="search" placeholder="搜索英文或中文释义…" autocomplete="off" />
        </div>
        <div class="filter-row">
          ${filters.map(filter => `<button class="filter-chip ${filter.id === state.wordsFilter ? 'active' : ''}" type="button" data-filter="${filter.id}">${filter.label}</button>`).join('')}
        </div>
      </div>
      <div class="words-grid" id="wordGrid"></div>
    </div>`;
  const input = $('#wordSearch');
  if (input) {
    input.value = state.wordsSearch;
    input.addEventListener('input', () => {
      state.wordsSearch = input.value;
      renderWordGrid();
    });
  }
  renderWordGrid();
}

function renderWordGrid() {
  const grid = $('#wordGrid');
  if (!grid) return;
  const query = state.wordsSearch.trim().toLowerCase();
  let list = wordBank();
  if (state.wordsFilter !== 'all') {
    list = list.filter(entry => entry.sourceIds.includes(state.wordsFilter));
  }
  if (query) {
    list = list.filter(entry =>
      entry.word.toLowerCase().includes(query) ||
      String(entry.zh || '').toLowerCase().includes(query) ||
      String(entry.pos || '').toLowerCase().includes(query)
    );
  }
  const count = $('#wordsCount');
  if (count) count.textContent = `${list.length} 个核心词 · 已收集 ${progress.learned.length}`;
  if (!list.length) {
    grid.innerHTML = '<div class="empty-state">没有找到匹配的词。换一个关键词，或者去踢一场比赛收集新词。</div>';
    return;
  }
  grid.innerHTML = list.map(entry => {
    const got = progress.learned.includes(entry.word.toLowerCase());
    return `
      <div class="word-card" data-word="${esc(entry.word)}">
        <div class="wc-top">
          <div class="wc-word">${esc(entry.word)}</div>
          <span class="wc-pos">${esc(entry.pos || '')}</span>
          <button class="wc-speak" type="button" data-speak="${esc(entry.word)}" aria-label="朗读 ${esc(entry.word)}">▶</button>
        </div>
        ${entry.phonetic ? `<div class="wc-phon">${esc(entry.phonetic)}</div>` : ''}
        <div class="wc-zh">${esc(entry.zh)}</div>
        ${entry.example ? `<div class="wc-ex">“${esc(entry.example)}”</div>` : ''}
        <div class="wc-foot">
          <span class="wc-src">MATCHDAY ${entry.sources.join(' · ')}</span>
          ${got ? '<span class="wc-got">✓ 已收集</span>' : ''}
        </div>
      </div>`;
  }).join('');
}

/* ---------- import news ---------- */
function buildDictionary() {
  const map = new Map();
  allGlossaryUnique().forEach(entry => map.set(entry.word.toLowerCase(), entry));
  EXTRA_GLOSSARY.forEach(entry => {
    if (!map.has(entry.word.toLowerCase())) map.set(entry.word.toLowerCase(), entry);
  });
  return Array.from(map.values());
}

function detectVocabulary(text) {
  const sentences = (text.match(/[^.!?\n]+[.!?]?/g) || [])
    .map(sentence => sentence.trim())
    .filter(sentence => sentence.split(/\s+/).length >= 5);
  const dictionary = buildDictionary();
  const found = [];
  const seen = new Set();
  dictionary.forEach(entry => {
    if (entry.word.length < 3 || seen.has(entry.word.toLowerCase())) return;
    const variants = variantsFor(entry.word).sort((a, b) => b.length - a.length).map(escapeRegExp);
    const re = new RegExp(`\\b(${variants.join('|')})\\b`, 'i');
    for (const sentence of sentences) {
      const match = sentence.match(re);
      if (match) {
        found.push({ entry, form: match[0], sentence });
        seen.add(entry.word.toLowerCase());
        break;
      }
    }
  });
  const lower = text.toLowerCase();
  found.sort((a, b) => lower.indexOf(a.form.toLowerCase()) - lower.indexOf(b.form.toLowerCase()));
  return found.slice(0, 10);
}

function buildImportQuestions(detected) {
  const dictionary = buildDictionary();
  const uniqueZh = list => Array.from(new Set(list.filter(Boolean)));
  const questions = [];

  detected.slice(0, 8).forEach((item, index) => {
    const entry = item.entry;
    const answer = item.form.toLowerCase();
    const samePos = dictionary.filter(other =>
      other.pos === entry.pos && other.word.toLowerCase() !== entry.word.toLowerCase()
    );
    let distractors = pickRandom(samePos, 3).map(other => other.word.toLowerCase());
    if (distractors.length < 3) {
      const extra = dictionary.filter(other =>
        other.word.toLowerCase() !== entry.word.toLowerCase() &&
        !distractors.includes(other.word.toLowerCase())
      );
      distractors = distractors.concat(pickRandom(extra, 3 - distractors.length).map(other => other.word.toLowerCase()));
    }
    const wordOptions = shuffle([answer].concat(distractors.slice(0, 3)));
    const text = item.sentence.replace(new RegExp(`\\b${escapeRegExp(item.form)}\\b`, 'i'), '___');
    const cloze = {
      type: 'cloze',
      text,
      options: wordOptions,
      answer: wordOptions.indexOf(answer),
      explain: `“${item.form}” 是 ${entry.pos}，意思是“${entry.zh}”。这是足球新闻里的常见关键词。`
    };

    const zhPool = uniqueZh(dictionary
      .filter(other => other.pos === entry.pos && other.zh !== entry.zh)
      .map(other => other.zh));
    let zhOptions = pickRandom(zhPool, 3);
    if (zhOptions.length < 3) {
      const more = uniqueZh(dictionary.map(other => other.zh))
        .filter(zh => zh !== entry.zh && !zhOptions.includes(zh));
      zhOptions = zhOptions.concat(pickRandom(more, 3 - zhOptions.length));
    }
    const meaningOptions = shuffle([entry.zh].concat(zhOptions.slice(0, 3)));
    const meaning = {
      type: 'meaning',
      word: entry.word,
      options: meaningOptions,
      answer: meaningOptions.indexOf(entry.zh),
      explain: `${entry.word} 的意思是“${entry.zh}”。新闻中的原句：“${item.sentence}”`
    };

    questions.push(index % 2 === 0 ? cloze : meaning);
  });

  return shuffle(questions);
}

function splitParagraphs(body) {
  const blocks = body.split(/\n{2,}|\n/).map(block => block.trim()).filter(Boolean);
  const paragraphs = [];
  blocks.forEach(block => {
    if (block.length <= 420) {
      paragraphs.push(block);
      return;
    }
    const sentences = block.match(/[^.!?]+[.!?]+/g) || [block];
    let chunk = '';
    sentences.forEach(sentence => {
      if ((chunk + ' ' + sentence).length > 320) {
        if (chunk.trim()) paragraphs.push(chunk.trim());
        chunk = sentence;
      } else {
        chunk += ' ' + sentence;
      }
    });
    if (chunk.trim()) paragraphs.push(chunk.trim());
  });
  return paragraphs.length ? paragraphs : [body];
}

function makeDeck(body) {
  const first = (body.match(/[^.!?]+[.!?]?/) || [body])[0].trim();
  return first.length > 150 ? first.slice(0, 147) + '…' : first;
}

function analyzeImport() {
  const body = ($('#newsBody') || {}).value ? $('#newsBody').value.trim() : '';
  const headline = ($('#newsHeadline') || {}).value ? $('#newsHeadline').value.trim() : '';
  const preview = $('#importPreview');
  if (!preview) return;

  const revealPreview = () => {
    if (window.matchMedia('(max-width: 640px)').matches) {
      const target = preview.closest('.panel') || preview;
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  };
  if (body.length < 60) {
    preview.innerHTML = '<div class="preview-empty">正文太短了。粘贴至少 60 个字符的英文新闻（建议 80–250 词），再点“分析词汇”。</div>';
    state.importAnalysis = null;
    revealPreview();
    return;
  }
  const detected = detectVocabulary(body);
  if (detected.length < 3) {
    preview.innerHTML = `<div class="preview-empty">只找到 ${detected.length} 个核心词，出不了完整的一场比赛。<br>换一段更完整的比赛战报或转会新闻试试（最好包含 striker、midfielder、victory 这类词）。</div>`;
    state.importAnalysis = null;
    revealPreview();
    return;
  }
  const questions = buildImportQuestions(detected);
  state.importAnalysis = { body, headline, detected, questions };
  preview.innerHTML = `
    <div class="detected-list">
      ${detected.map(item => `
        <div class="detected-item">
          <div>
            <div class="di-word">${esc(item.entry.word)}</div>
            <div class="di-zh">${esc(item.entry.zh)}</div>
          </div>
          <span class="di-pos">${esc(item.entry.pos || '')}</span>
        </div>`).join('')}
    </div>
    <p class="import-status">发现 ${detected.length} 个核心词 · 可生成 ${questions.length} 道题 · 约 5 分钟</p>
    <button class="btn btn-dark" type="button" id="generateMatch" style="width:100%">生成训练赛 <span class="arrow">→</span></button>`;
  revealPreview();
}

function createCustomMatch() {
  const body = ($('#newsBody') || {}).value ? $('#newsBody').value.trim() : '';
  const headline = ($('#newsHeadline') || {}).value ? $('#newsHeadline').value.trim() : '';
  if (body.length < 60) { toast('新闻太短，先粘贴完整正文', 'bad'); return; }
  const detected = detectVocabulary(body);
  const questions = buildImportQuestions(detected);
  if (questions.length < 2) { toast('没有找到足够的核心词汇，换一段新闻试试', 'bad'); return; }
  const match = {
    id: 'custom',
    day: 'NEW',
    difficulty: 2,
    tag: 'YOUR NEWS',
    title: headline || 'My Football News',
    titleZh: '我导入的足球新闻',
    deck: makeDeck(body),
    date: dayKey(),
    minutes: '约 5 分钟',
    xp: 100,
    paragraphs: splitParagraphs(body),
    glossary: detected.map(item => ({
      word: item.entry.word,
      pos: item.entry.pos,
      zh: item.entry.zh,
      example: item.sentence
    })),
    questions
  };
  state.customMatch = match;
  saveCustomMatch(match);
  toast(`训练赛已生成：${detected.length} 个词，${questions.length} 道题`, 'good');
  navigate('#/read/custom');
}

function renderImport() {
  $('#app').innerHTML = `
    <div class="wrap subpage">
      <div class="words-head">
        <h1>IMPORT NEWS<span>导入真实足球新闻 · 自动生成训练赛</span></h1>
        <div class="words-count">CURATED NEWS + YOUR OWN HEADLINES</div>
      </div>
      <div class="import-grid">
        <div class="panel">
          <div class="panel-head"><span>STEP 01 / PASTE THE NEWS</span><b>粘贴新闻</b></div>
          <div class="panel-body">
            <div class="field">
              <label for="newsHeadline">HEADLINE / 标题（可选）</label>
              <input id="newsHeadline" type="text" placeholder="e.g. City Sign Young Midfielder from Spain" />
            </div>
            <div class="field">
              <label for="newsBody">ARTICLE / 正文（英文）</label>
              <textarea id="newsBody" placeholder="Paste a football news story here...&#10;&#10;Tip: 80–250 words works best."></textarea>
              <div class="field-hint">系统会扫描正文里的高中核心词，自动生成词义题和填空题。建议从 BBC Sport、ESPN、The Guardian 等网站复制一段完整报道。</div>
            </div>
            <div class="sample-row">
              ${SAMPLE_NEWS.map((sample, index) => `<button class="sample-btn" type="button" data-sample="${index}">${esc(sample.label)}</button>`).join('')}
            </div>
            <div class="import-actions">
              <button class="btn btn-primary" type="button" id="analyzeNews">分析词汇 <span class="arrow">→</span></button>
              <button class="btn" type="button" id="clearNews">清空</button>
            </div>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><span>STEP 02 / DETECTED WORDS</span><b>词汇扫描</b></div>
          <div class="panel-body" id="importPreview">
            <div class="preview-empty">
              粘贴新闻后点“分析词汇”。<br>
              这里会列出命中的高中核心词，并自动出题。<br><br>
              建议先用示例新闻试一场。
            </div>
          </div>
        </div>
      </div>
      <ul class="import-tips">
        <li><b>怎么选新闻：</b>优先选带完整句子的比赛战报、转会消息、教练采访，不要只贴标题。</li>
        <li><b>为什么能出题：</b>系统内置了本网站 6 场新闻赛的核心词 + 60 个足球高频词，会在正文里自动匹配。</li>
        <li><b>学习建议：</b>先读一遍原文，把不认识的词点开听发音，再开球；赛后在错题复盘里回看句子。</li>
        <li><b>版权提示：</b>导入内容仅供个人学习使用，请保留原媒体署名，不要二次发布。</li>
      </ul>
    </div>`;

  $$('[data-sample]').forEach(button => {
    button.addEventListener('click', () => {
      const sample = SAMPLE_NEWS[Number(button.dataset.sample)];
      if (!sample) return;
      $('#newsHeadline').value = sample.headline;
      $('#newsBody').value = sample.body;
      analyzeImport();
    });
  });
  const analyzeBtn = $('#analyzeNews');
  if (analyzeBtn) analyzeBtn.addEventListener('click', analyzeImport);
  const clearBtn = $('#clearNews');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      $('#newsHeadline').value = '';
      $('#newsBody').value = '';
      $('#importPreview').innerHTML = '<div class="preview-empty">已清空。粘贴一段新的英文足球新闻吧。</div>';
      state.importAnalysis = null;
    });
  }
  const preview = $('#importPreview');
  if (preview) {
    preview.addEventListener('click', event => {
      if (event.target.closest('#generateMatch')) createCustomMatch();
    });
  }
}

/* ---------- global events / init ---------- */
function bindGlobalEvents() {
  document.addEventListener('click', event => {
    const speakBtn = event.target.closest('[data-speak]');
    if (speakBtn) {
      speak(speakBtn.dataset.speak);
      return;
    }
    const gloss = event.target.closest('.gloss');
    if (gloss) {
      openWordByWord(gloss.dataset.word);
      return;
    }
    const skillBtn = event.target.closest('[data-skill]');
    if (skillBtn) {
      openSkillSheet(skillBtn.dataset.skill);
      return;
    }
    const card = event.target.closest('.word-card');
    if (card && card.dataset.word) {
      openWordByWord(card.dataset.word);
      return;
    }
    if (event.target.closest('[data-close-sheet]')) {
      closeSheet();
      return;
    }
    const sheet = $('#wordSheet');
    if (sheet && event.target === sheet) {
      closeSheet();
      return;
    }
    const filter = event.target.closest('.filter-chip');
    if (filter && filter.dataset.filter && $('#wordGrid')) {
      state.wordsFilter = filter.dataset.filter;
      $$('.filter-chip').forEach(chip => chip.classList.toggle('active', chip === filter));
      renderWordGrid();
      return;
    }
    const brand = event.target.closest('.brand');
    if (brand && location.hash === '#/') window.scrollTo({ top: 0, behavior: 'smooth' });
    const tab = event.target.closest('.mobile-tabbar a');
    if (tab && tab.getAttribute('href') === location.hash) window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.addEventListener('keydown', event => {
    const sheet = $('#wordSheet');
    if (sheet && !sheet.hidden) {
      if (event.key === 'Escape') closeSheet();
      return;
    }
    const confirmWrap = $('#confirmWrap');
    if (confirmWrap && !confirmWrap.hidden) return;
    const tag = (event.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;

    const quiz = state.quiz;
    if (!quiz || !$('#qCard')) return;
    if (!quiz.answered) {
      const numberIndex = ['1', '2', '3', '4'].indexOf(event.key);
      const letterIndex = ['a', 'b', 'c', 'd'].indexOf(event.key.toLowerCase());
      const pick = numberIndex >= 0 ? numberIndex : letterIndex;
      if (pick >= 0 && pick < quiz.questions[quiz.index].opts.length) {
        handleAnswer(pick, false);
      }
    } else if (event.key === 'Enter') {
      const next = $('.fb-next');
      if (next) nextQuestion();
    }
  });

  const soundBtn = $('#soundBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      progress.muted = !progress.muted;
      saveProgress();
      updateHud();
      if (!progress.muted) sfx('click');
    });
  }

  window.addEventListener('hashchange', route);
}

function init() {
  state.customMatch = loadCustomMatch();
  bindGlobalEvents();
  updateHud();
  route();
}

init();
