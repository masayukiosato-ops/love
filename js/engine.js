/* engine.js — チャット進行・パラメータ計算・分岐（Step 1: 1年生編）
   TODO(Step 2): year2.js / year3.js とエンディング判定（BEST/NORMAL/SWEET）を接続する。
   TODO(Step 3): ending.html / js/wallpaper.js（1080×1920待ち受けPNG）を接続する。 */
(function () {
  'use strict';

  var SAVE_KEY = 'nursing_love_sim_save_v1';
  var INITIAL = 50;

  var assets = window.LoveSimAssets;
  var year1 = window.LoveSimYear1;

  var el = {
    headerTitle: document.getElementById('header-title'),
    btnReset: document.getElementById('btn-reset'),
    screenTitle: document.getElementById('screen-title'),
    screenSelect: document.getElementById('screen-select'),
    screenPlay: document.getElementById('screen-play'),
    imgKeyvisual: document.getElementById('img-keyvisual'),
    btnToSelect: document.getElementById('btn-to-select'),
    charGrid: document.getElementById('char-grid'),
    btnBackTitle: document.getElementById('btn-back-title'),
    statusBar: document.getElementById('status-bar'),
    imgSpeaker: document.getElementById('img-speaker'),
    sceneLabel: document.getElementById('scene-label'),
    speakerName: document.getElementById('speaker-name'),
    dialogueText: document.getElementById('dialogue-text'),
    choicesBox: document.getElementById('choices-box'),
    logBox: document.getElementById('log-box')
  };

  var state = null; // { routeId, sceneIndex, a, b, log: [string], finished: bool }

  function clamp(v) { return Math.max(0, Math.min(100, v)); }

  function showScreen(screen) {
    [el.screenTitle, el.screenSelect, el.screenPlay].forEach(function (s) {
      s.classList.toggle('active', s === screen);
    });
    window.scrollTo(0, 0);
  }

  function save() {
    try {
      if (state) localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) { /* 保存できなくても進行は止めない */ }
  }

  function loadSave() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !year1.routes[s.routeId]) return null;
      if (typeof s.sceneIndex !== 'number') return null;
      s.log = Array.isArray(s.log) ? s.log : [];
      return s;
    } catch (e) {
      return null;
    }
  }

  function clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  }

  /* ---------- タイトル / 主人公選択 ---------- */

  function renderTitle() {
    assets.setImage(el.imgKeyvisual, 'keyvisual');
    // キービジュアルは縦長画像のため、16:9枠では上寄せで顔まわりを残す
    el.imgKeyvisual.style.objectPosition = 'center 22%';

    var old = document.getElementById('btn-continue');
    if (old) old.remove();
    var saved = loadSave();
    if (saved && !saved.finished) {
      var btn = document.createElement('button');
      btn.id = 'btn-continue';
      btn.type = 'button';
      btn.className = 'btn';
      btn.textContent = 'つづきから（' + assets.CHARACTERS[saved.routeId].name + '編）';
      btn.addEventListener('click', function () {
        state = saved;
        showScreen(el.screenPlay);
        renderScene();
      });
      el.screenTitle.appendChild(btn);
    }
    showScreen(el.screenTitle);
  }

  function renderSelect() {
    el.charGrid.innerHTML = '';
    Object.keys(assets.CHARACTERS).forEach(function (id) {
      var c = assets.CHARACTERS[id];
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'char-card';
      card.setAttribute('aria-label', c.name + '編を選ぶ');

      var thumb = document.createElement('div');
      thumb.className = 'thumb';
      var img = document.createElement('img');
      img.alt = c.name;
      assets.setImage(img, id);
      thumb.appendChild(img);

      var name = document.createElement('div');
      name.className = 'char-name';
      name.textContent = c.name;

      var role = document.createElement('div');
      role.className = 'char-role';
      role.textContent = c.role;

      var motto = document.createElement('div');
      motto.className = 'char-role';
      motto.textContent = c.motto;

      card.appendChild(thumb);
      card.appendChild(name);
      card.appendChild(role);
      card.appendChild(motto);
      card.addEventListener('click', function () { startRoute(id); });
      el.charGrid.appendChild(card);
    });
    showScreen(el.screenSelect);
  }

  /* ---------- 進行 ---------- */

  function startRoute(routeId) {
    state = {
      routeId: routeId,
      sceneIndex: 0,
      a: INITIAL,
      b: INITIAL,
      log: [],
      finished: false
    };
    save();
    showScreen(el.screenPlay);
    renderScene();
  }

  function scenes() { return year1.routes[state.routeId]; }

  function renderStatus() {
    var axes = year1.axes[state.routeId];
    var hero = assets.CHARACTERS[state.routeId];
    el.statusBar.innerHTML = '';
    [
      { label: '主人公', value: hero.name },
      { label: axes.a, value: clamp(state.a) },
      { label: axes.b, value: clamp(state.b) }
    ].forEach(function (item) {
      var cell = document.createElement('div');
      var label = document.createElement('div');
      label.style.color = 'var(--muted)';
      label.style.fontSize = '11px';
      label.textContent = item.label;
      var value = document.createElement('div');
      value.style.fontWeight = '700';
      value.textContent = item.value;
      cell.appendChild(label);
      cell.appendChild(value);
      el.statusBar.appendChild(cell);
    });
  }

  function renderLog() {
    el.logBox.innerHTML = '';
    if (!state.log.length) {
      el.logBox.textContent = '（ここに進行ログが残ります）';
      return;
    }
    state.log.forEach(function (line) {
      var div = document.createElement('div');
      div.textContent = line;
      el.logBox.appendChild(div);
    });
    el.logBox.scrollTop = el.logBox.scrollHeight;
  }

  function setDialogue(speakerId, label, text) {
    el.sceneLabel.textContent = label || '';
    el.speakerName.textContent = assets.CHARACTERS[speakerId]
      ? assets.CHARACTERS[speakerId].name : '';
    el.dialogueText.textContent = text;
    assets.setImage(el.imgSpeaker, speakerId);
  }

  function renderScene() {
    renderStatus();
    renderLog();
    el.choicesBox.innerHTML = '';

    if (state.sceneIndex >= scenes().length) {
      renderYear1End();
      return;
    }

    var scene = scenes()[state.sceneIndex];
    setDialogue(scene.speaker, scene.label, scene.text);

    scene.choices.forEach(function (choice) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = choice.text;
      btn.addEventListener('click', function () { choose(scene, choice); });
      el.choicesBox.appendChild(btn);
    });
  }

  function choose(scene, choice) {
    state.a = clamp(state.a + (choice.a || 0));
    state.b = clamp(state.b + (choice.b || 0));
    state.log.push(scene.label + '｜' + choice.text);
    save();
    renderStatus();
    renderLog();

    setDialogue(choice.replySpeaker, scene.label, choice.reply);
    el.choicesBox.innerHTML = '';

    var isLast = state.sceneIndex >= scenes().length - 1;
    var next = document.createElement('button');
    next.type = 'button';
    next.className = 'btn primary';
    next.textContent = isLast ? '1年生編を終える' : 'つぎへ';
    next.addEventListener('click', function () {
      state.sceneIndex += 1;
      save();
      renderScene();
    });
    el.choicesBox.appendChild(next);
  }

  function renderYear1End() {
    state.finished = true;
    save();
    var axes = year1.axes[state.routeId];
    var hero = assets.CHARACTERS[state.routeId];
    setDialogue(
      state.routeId,
      '1年生編・完',
      hero.name + 'の1年生が終わりました。' +
      axes.a + ' ' + clamp(state.a) + '／' + axes.b + ' ' + clamp(state.b) + '。' +
      '2年生編（領域別実習〜学園祭〜春休み）は Step 2 で接続します。'
    );
    el.choicesBox.innerHTML = '';

    var again = document.createElement('button');
    again.type = 'button';
    again.className = 'btn primary';
    again.textContent = '主人公を選び直す';
    again.addEventListener('click', renderSelect);
    el.choicesBox.appendChild(again);

    var toTitle = document.createElement('button');
    toTitle.type = 'button';
    toTitle.className = 'btn';
    toTitle.textContent = 'タイトルへ戻る';
    toTitle.addEventListener('click', renderTitle);
    el.choicesBox.appendChild(toTitle);
  }

  /* ---------- 初期化 ---------- */

  el.btnToSelect.addEventListener('click', renderSelect);
  el.btnBackTitle.addEventListener('click', renderTitle);
  el.btnReset.addEventListener('click', function () {
    state = null;
    clearSave();
    renderTitle();
  });

  renderTitle();
})();
