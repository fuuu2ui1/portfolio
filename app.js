/* =========================================================
   Peter PAN｜庇佑盘 | 前端交互逻辑
   =========================================================
   素材替换说明：
   把下面 CAKES / MEMORIES 里对应项的 image: null
   改成图片路径（例如 'assets/cake-classic.png'）即可替换占位插画。
   ========================================================= */

const CAKES = [
  { id: 'classic', name: 'CLASSIC', desc: '绿色奶油与巧克力装饰。', image: null },
  { id: 'party',   name: 'PARTY',   desc: '彩色糖粒与水果装饰。',   image: null },
  { id: 'dreamy',  name: 'DREAMY',  desc: '柔软奶油与水果装饰。',   image: null },
  { id: 'choco',   name: 'CHOCO',   desc: '紫色奶油与坚果风味。',   image: null },
  { id: 'berry',   name: 'BERRY',   desc: '粉色奶油与莓果。',       image: null },
  { id: 'starry',  name: 'STARRY',  desc: '蓝紫色糖霜与星光。',     image: null },
  { id: 'garden',  name: 'GARDEN',  desc: '粉色奶油与花园水果。',   image: null },
  { id: 'blue',    name: 'BLUE',    desc: '蓝色奶油与彩色糖果。',   image: null }
];

const ICON = (inner) => `<svg viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const MEMORY_ICONS = {
  cartoon: ICON('<path d="M46 20 32 7M74 20 88 7"/><rect x="16" y="20" width="88" height="54" rx="10"/><circle cx="90" cy="58" r="3" fill="currentColor" stroke="none"/><circle cx="90" cy="43" r="3" fill="currentColor" stroke="none"/><path d="M46 84 60 74 74 84"/><path d="M26 34h34M26 44h24" opacity=".45"/>'),
  digital: ICON('<rect x="20" y="10" width="80" height="52" rx="7"/><rect x="27" y="17" width="66" height="36" rx="3"/><path d="M60 62v14M42 82h36"/><path d="M34 24l10 9-10 9M52 44h26" opacity=".5"/>'),
  school:  ICON('<circle cx="96" cy="20" r="9"/><path d="M96 6v4M96 30v4M82 20h4M106 20h4"/><path d="M14 58h92v7H14zM24 65v17M96 65v17"/><rect x="30" y="36" width="36" height="22" rx="2"/><path d="M48 36v22M34 42h9M54 42h8" opacity=".5"/><path d="M78 28l9 30 6-2-9-30z"/>'),
  summer:  ICON('<circle cx="86" cy="24" r="12"/><path d="M86 5v-4M86 47v4M67 24h-4M109 24h4M73 11l-3-3M99 37l3 3M99 11l3-3M73 37l-3 3"/><path d="M16 14v62M74 14v62M16 14h58"/><path d="M34 14v24M56 14v24"/><path d="M34 38h22M34 38v6M56 38v6"/><circle cx="86" cy="68" r="8"/>'),
  music:   ICON('<rect x="12" y="22" width="96" height="50" rx="7"/><circle cx="38" cy="45" r="11"/><circle cx="82" cy="45" r="11"/><circle cx="38" cy="45" r="3" fill="currentColor" stroke="none"/><circle cx="82" cy="45" r="3" fill="currentColor" stroke="none"/><path d="M49 45h22M24 30h72M28 65h64" opacity=".5"/>'),
  bedtime: ICON('<path d="M74 12a28 28 0 1 0 20 46A25 25 0 0 1 74 12z"/><path d="M26 28l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M44 60l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/><path d="M18 84h48M24 74h36M30 64h24" opacity=".5"/>')
};

const MEMORIES = [
  { id: 'horse',    name: 'ROCKING HORSE', cn: '木马',   desc: '摇晃着长大的下午。', image: 'assets/scene-horse.png' },
  { id: 'tv',       name: 'OLD TV',        cn: '电视',   desc: '守在电视机前的动画片时光。', image: 'assets/scene-tv.png' },
  { id: 'bear',     name: 'PINK BEAR',     cn: '小熊',   desc: '抱着入睡的粉色小熊。', image: 'assets/scene-bear.png' },
  { id: 'balloons', name: 'BALLOONS',      cn: '气球',   desc: '飘在梦里的彩色气球。', image: 'assets/scene-balloons.png' }
];

const PREP_CAKE_ART = {
  classic: 'assets/cake-1-1.png',
  party:   'assets/cake-1-2.png',
  dreamy:  'assets/cake-2-1.png',
  choco:   'assets/cake-2-2.png',
  berry:   'assets/cake-3-1.png',
  starry:  'assets/cake-3-2.png',
  garden:  'assets/cake-4-1-clear.png',
  blue:    'assets/cake-4-2.png'
};

const PREP_MEMORY_ART = {
  horse:    'assets/scene-horse.png',
  tv:       'assets/scene-tv.png',
  bear:     'assets/scene-bear.png',
  balloons: 'assets/scene-balloons.png'
};

// EXPERIENCE 页的投影场景。如需增加到 6 个，记得同步 config.json 的 scenes 数组。
const SCENES = [
  { value: 'CARTOON', name: 'CARTOON TIME', cn: '动画片时光', icon: '📺' },
  { value: 'DIGITAL', name: 'DIGITAL WORLD', cn: '电脑与互联网', icon: '🖥️' },
  { value: 'SCHOOL',  name: 'SCHOOL DAYS', cn: '放学后的校园', icon: '✏️' },
  { value: 'SUMMER',  name: 'SUMMER DAYS', cn: '夏日时光', icon: '☀️' }
];

const VIEW_ORDER = ['home', 'cake', 'memory', 'preparation', 'experience', 'end'];
const STORE_KEY = 'peterpan-state-v1';

const state = {
  cake: null,
  memory: null,
  currentScene: null,
  playing: false,
  online: false
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function loadState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || '{}');
    state.cake = CAKES.some((c) => c.id === saved.cake) ? saved.cake : null;
    state.memory = MEMORIES.some((m) => m.id === saved.memory) ? saved.memory : null;
    state.currentScene = SCENES.some((s) => s.value === saved.currentScene) ? saved.currentScene : null;
  } catch (_) { /* 无历史状态 */ }
}

function saveState() {
  sessionStorage.setItem(STORE_KEY, JSON.stringify({
    cake: state.cake,
    memory: state.memory,
    currentScene: state.currentScene
  }));
}

function resetState() {
  state.cake = null;
  state.memory = null;
  state.currentScene = null;
  state.playing = false;
  sessionStorage.removeItem(STORE_KEY);
}

/* ---------- 插画标记 ---------- */

function cakeMarkup(cake) {
  if (!cake) return '';
  if (cake.image) return `<img class="art-img" src="${cake.image}" alt="${cake.name}">`;
  return `<div class="cake cake--${cake.id}">
    <div class="cake__plate"></div>
    <div class="cake__body"></div>
    <div class="cake__top"></div>
    <div class="cake__dollops"><i></i><i></i><i></i><i></i></div>
    <div class="cake__sprinkles"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="cake__cherry"></div>
  </div>`;
}

function memoryMarkup(memory) {
  if (!memory) return '';
  if (memory.image) return `<img class="art-img" src="${memory.image}" alt="${memory.name}">`;
  return MEMORY_ICONS[memory.icon] || '';
}

/* ---------- 静态网格渲染 ---------- */

function buildGrids() {
  const cakeGrid = $('#cakeGrid');
  if (cakeGrid) {
    cakeGrid.innerHTML = CAKES.map((cake) => `
      <div class="cake-card" data-cake="${cake.id}" role="button" tabindex="0" aria-pressed="false">
        <div class="cake-card__mark">✓</div>
        <div class="cake-card__art">${cakeMarkup(cake)}</div>
        <p class="cake-card__name">${cake.name}</p>
        <p class="cake-card__desc">${cake.desc}</p>
      </div>`).join('');
  }

  const memoryGrid = $('#memoryGrid');
  if (memoryGrid) {
    memoryGrid.innerHTML = MEMORIES.map((m) => `
      <div class="memory-card" data-memory="${m.id}" role="button" tabindex="0" aria-pressed="false">
        <div class="memory-card__mark">✓</div>
        <div class="memory-card__art scene--${m.id}">${memoryMarkup(m)}</div>
        <p class="memory-card__name">${m.name}</p>
        <p class="memory-card__desc">${m.cn} · ${m.desc}</p>
      </div>`).join('');
  }

  $('#sceneGrid').innerHTML = SCENES.map((s) => `
    <button class="scene-btn" data-scene="${s.value}" type="button">
      <span class="scene-btn__icon">${s.icon}</span>
      <span class="scene-btn__name">${s.name}</span>
      <span class="scene-btn__cn">${s.cn}</span>
    </button>`).join('');
}

/* ---------- 选择状态更新 ---------- */

function updateCakeUI() {
  $$('.cake-item').forEach((item) => {
    const active = item.dataset.cake === state.cake;
    item.classList.toggle('is-selected', active);
    item.setAttribute('aria-pressed', String(active));
  });
}

function updateMemoryUI() {
  $$('.scene-item').forEach((item) => {
    const active = item.dataset.memory === state.memory;
    item.classList.toggle('is-selected', active);
    item.setAttribute('aria-pressed', String(active));
  });
}

function updateRecapUI() {
  const cake = CAKES.find((c) => c.id === state.cake) || CAKES[0];
  const endArt = $('#endArt');
  if (endArt) endArt.innerHTML = cakeMarkup(cake);
}

function updatePrepUI() {
  const cakeSrc = PREP_CAKE_ART[state.cake] || '';
  const memorySrc = PREP_MEMORY_ART[state.memory] || '';

  const cakeSlot = $('#prepCakeSlot');
  const cakeImg = $('#prepCakeArt');
  if (cakeImg) cakeImg.src = cakeSrc;
  if (cakeSlot) cakeSlot.classList.toggle('is-empty', !cakeSrc);

  const memorySlot = $('#prepMemorySlot');
  const memoryImg = $('#prepMemoryArt');
  if (memoryImg) memoryImg.src = memorySrc;
  if (memorySlot) memorySlot.classList.toggle('is-empty', !memorySrc);
}

function updateExperienceUI() {
  const scene = SCENES.find((s) => s.value === state.currentScene);
  $$('.scene-btn').forEach((btn) => {
    const active = btn.dataset.scene === state.currentScene;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  $('#nowScene').textContent = scene ? scene.name : 'NOT SELECTED';
  $('#nowState').textContent = scene ? (state.playing ? '▶ PLAYING' : '❚❚ PAUSED') : 'STANDBY';
  $('#playIcon').textContent = state.playing ? '❚❚' : '▶';
  $('#playLabel').textContent = state.playing ? 'PAUSE' : 'PLAY';
  $('#playToggle').classList.toggle('is-playing', state.playing);
}

/* ---------- 导航 ---------- */

function navigate(view) {
  if (!VIEW_ORDER.includes(view)) view = 'home';
  if (location.hash.slice(1) === view) render(view);
  else location.hash = view;
}

function render(view) {
  $$('.view').forEach((section) => section.classList.toggle('is-active', section.dataset.view === view));
  document.body.classList.toggle('home-active', view === 'home');
  document.body.classList.toggle('cake-active', view === 'cake');
  document.body.classList.toggle('memory-active', view === 'memory');
  document.body.classList.toggle('prep-active', view === 'preparation');

  if (view === 'cake') updateCakeUI();
  if (view === 'memory') updateMemoryUI();
  if (view === 'preparation') { updateRecapUI(); updatePrepUI(); }
  if (view === 'experience') { updateExperienceUI(); checkStatus(); }
  if (view === 'end') updateRecapUI();

  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ---------- 控制服务通信 ---------- */

function setStatus(kind) {
  const el = $('#connectionStatus');
  el.className = 'status status--' + kind;
  $('#statusText').textContent = ({ connecting: 'CONNECTING', connected: 'CONNECTED', disconnected: 'DISCONNECTED' })[kind];
}

async function checkStatus() {
  setStatus('connecting');
  $('#targetInfo').textContent = 'TARGET: CHECKING…';
  try {
    const res = await fetch('/api/status', { cache: 'no-store' });
    const data = await res.json();
    if (!data.ok) throw new Error('status error');
    state.online = true;
    setStatus('connected');
    $('#targetInfo').textContent = 'TARGET: ' + data.target;
  } catch (_) {
    state.online = false;
    setStatus('disconnected');
    $('#targetInfo').textContent = 'TARGET: OFFLINE · 演示模式';
  }
}

let toastTimer = null;
function showToast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2200);
}

async function sendCommand(action, value) {
  if (!state.online) {
    showToast('演示模式 · 指令未发送（请启动 server.js）');
    return false;
  }
  try {
    const res = await fetch('/api/control', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, value })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || '指令失败');
    return true;
  } catch (err) {
    state.online = false;
    setStatus('disconnected');
    $('#targetInfo').textContent = 'TARGET: OFFLINE · 演示模式';
    showToast('指令发送失败：' + err.message);
    return false;
  }
}

const ACTION_LABEL = {
  scene: (v) => '已切换场景 · ' + v,
  play: () => '已开始播放',
  pause: () => '已暂停',
  replay: () => '已重新播放',
  stop: () => '体验已结束'
};

async function issue(action, value, label) {
  const ok = await sendCommand(action, value);
  if (ok) showToast(label || ACTION_LABEL[action](value));
}

/* ---------- 事件绑定 ---------- */

function bindEvents() {
  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-banner]');
    if (closeBtn) {
      const banner = document.getElementById(closeBtn.dataset.banner);
      if (banner) banner.classList.add('is-hidden');
      return;
    }

    const confirmYes = e.target.closest('[data-confirm-yes]');
    if (confirmYes) {
      const bubble = $('#cakeBubble');
      if (bubble) {
        bubble.classList.add('is-hidden');
        bubble.setAttribute('aria-hidden', 'true');
      }
      navigate('memory');
      return;
    }

    const horseYes = e.target.closest('[data-confirm-horse-yes]');
    if (horseYes) {
      const text = $('#sceneText');
      if (text) {
        text.classList.add('is-hidden');
        text.setAttribute('aria-hidden', 'true');
      }
      navigate('preparation');
      return;
    }

    const go = e.target.closest('[data-go]');
    if (go) { navigate(go.dataset.go); return; }

    const cakeCard = e.target.closest('[data-cake]');
    if (cakeCard) {
      state.cake = cakeCard.dataset.cake;
      saveState();
      updateCakeUI();

      if (cakeCard.hasAttribute('data-confirm-cake')) {
        const bubble = $('#cakeBubble');
        if (!cakeCard.classList.contains('is-clarified')) {
          cakeCard.classList.add('is-clarified');
          if (bubble) {
            bubble.classList.remove('is-hidden');
            bubble.setAttribute('aria-hidden', 'false');
          }
        } else {
          cakeCard.classList.remove('is-clarified');
          if (bubble) {
            bubble.classList.add('is-hidden');
            bubble.setAttribute('aria-hidden', 'true');
          }
        }
        return;
      }

      navigate('memory');
      return;
    }

    const memoryCard = e.target.closest('[data-memory]');
    if (memoryCard) {
      state.memory = memoryCard.dataset.memory;
      saveState();
      updateMemoryUI();

      if (memoryCard.hasAttribute('data-confirm-horse')) {
        const text = $('#sceneText');
        if (!memoryCard.classList.contains('is-white')) {
          memoryCard.classList.add('is-white');
          if (text) {
            text.classList.remove('is-hidden');
            text.setAttribute('aria-hidden', 'false');
          }
        } else {
          memoryCard.classList.remove('is-white');
          if (text) {
            text.classList.add('is-hidden');
            text.setAttribute('aria-hidden', 'true');
          }
        }
        return;
      }

      navigate('preparation');
      return;
    }

    const sceneBtn = e.target.closest('[data-scene]');
    if (sceneBtn) {
      const value = sceneBtn.dataset.scene;
      state.currentScene = value;
      state.playing = true;
      updateExperienceUI();
      issue('scene', value);
      return;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.target.closest('[data-cake], [data-memory]');
    if (target) { e.preventDefault(); target.click(); }
  });

  $('#retryStatus').addEventListener('click', checkStatus);

  $('#playToggle').addEventListener('click', async () => {
    state.playing = !state.playing;
    updateExperienceUI();
    await issue(state.playing ? 'play' : 'pause');
  });

  $('#replayBtn').addEventListener('click', async () => {
    if (!state.currentScene) { showToast('请先选择一个场景'); return; }
    state.playing = true;
    updateExperienceUI();
    await issue('replay');
  });

  $('#endExperience').addEventListener('click', async () => {
    await issue('stop');
    state.playing = false;
    setTimeout(() => navigate('end'), 420);
  });

  $('#replayAll').addEventListener('click', () => {
    state.currentScene = null;
    state.playing = false;
    saveState();
    navigate('experience');
  });

  $$('[data-go="home"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.closest('[data-view="end"]')) resetState();
    });
  });

  window.addEventListener('hashchange', () => render(location.hash.slice(1) || 'home'));
}

/* ---------- 启动 ---------- */

loadState();
buildGrids();
bindEvents();
render(VIEW_ORDER.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home');
