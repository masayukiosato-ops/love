/* engine.js — チャット進行・パラメータ計算・分岐（Step 2: 1〜3年生編＋エンディング判定）
   エンディング判定（docs/schedule.md §4）:
   BEST END: A軸+B軸 合計150以上 / NORMAL END: B軸≧A軸 / SWEET END: 上記以外
   Step 3: エンディングから ending.html（1080×1920待ち受けPNG）へ接続済み。 */
(function () {
  'use strict';

  var SAVE_KEY = 'nursing_love_sim_save_v1';
  /* 初期値40: 合計80から、バランスの良い選択を重ねてBEST（合計150）に届く設計。
     A寄り/B寄りの選択は反対軸が少し下がるため、片方だけではBESTに届かない。 */
  var INITIAL = 40;

  var assets = window.LoveSimAssets;
  var year1 = window.LoveSimYear1;
  var year2 = window.LoveSimYear2;
  var year3 = window.LoveSimYear3;

  /* 1〜3年生編を1本のシナリオ列として接続する（場面数: 6+7+8=21） */
  var ROUTES = {};
  Object.keys(year1.routes).forEach(function (id) {
    ROUTES[id] = year1.routes[id]
      .concat(year2 ? year2.routes[id] : [])
      .concat(year3 ? year3.routes[id] : []);
  });
  var YEAR_BOUNDARIES = [6, 13]; // sceneIndex <6:1年生 / <13:2年生 / 以降:3年生

  function schoolYearOf(sceneIndex) {
    if (sceneIndex < YEAR_BOUNDARIES[0]) return 1;
    if (sceneIndex < YEAR_BOUNDARIES[1]) return 2;
    return 3;
  }

  function judgeEnding(a, b) {
    if (a + b >= 150) return 'BEST';
    if (b >= a) return 'NORMAL';
    return 'SWEET';
  }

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
    imgBg: document.getElementById('img-bg'),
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
      if (!s || !ROUTES[s.routeId]) return null;
      if (typeof s.sceneIndex !== 'number') return null;
      s.log = Array.isArray(s.log) ? s.log : [];
      if (!s.v) {
        /* Step 1時代のセーブ（初期値50・旧スケール）を新スケールへ換算する */
        s.a = clamp(Math.round(INITIAL + (clamp(s.a) - 50) * 0.6));
        s.b = clamp(Math.round(INITIAL + (clamp(s.b) - 50) * 0.6));
        s.v = 2;
      }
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
    /* Step 1時代の「1年生編・完」セーブも、続き（2年生編）から再開できるようにする */
    if (saved && saved.finished && saved.sceneIndex < ROUTES[saved.routeId].length) {
      saved.finished = false;
    }
    if (saved && !saved.finished) {
      var btn = document.createElement('button');
      btn.id = 'btn-continue';
      btn.type = 'button';
      btn.className = 'btn';
      btn.textContent = 'つづきから（' + assets.CHARACTERS[saved.routeId].name + '編・' +
        schoolYearOf(saved.sceneIndex) + '年生）';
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
      v: 2,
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

  function scenes() { return ROUTES[state.routeId]; }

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

  function bgFor(label) {
    var l = label || '';
    if (/入学式|戴帽式/.test(l)) return 'images/bg_entrance.jpg';
    if (/演習/.test(l)) return 'images/bg_practice.jpg';
    if (/実習|オリエンテーション/.test(l)) return 'images/bg_ward.jpg';
    if (/国家試験・本番/.test(l)) return 'images/bg_exam.jpg';
    if (/卒業式|合格発表|学園祭|春休み|修了|激励会/.test(l)) return 'images/bg_graduation.jpg';
    if (/試験|模試|勉強会|研究|ケーススタディ|総括/.test(l)) return 'images/bg_library.jpg';
    return 'images/bg_classroom.jpg';
  }

  function setDialogue(speakerId, label, text, expr) {
    if (el.imgBg) el.imgBg.src = bgFor(label);
    el.sceneLabel.textContent = label || '';
    el.speakerName.textContent = assets.CHARACTERS[speakerId]
      ? assets.CHARACTERS[speakerId].name : '';
    el.dialogueText.textContent = text;
    assets.setImage(el.imgSpeaker, speakerId, expr);
  }

  function renderScene() {
    renderStatus();
    renderLog();
    el.choicesBox.innerHTML = '';

    if (state.sceneIndex >= scenes().length) {
      renderEnding();
      return;
    }

    var scene = scenes()[state.sceneIndex];
    setDialogue(scene.speaker, scene.label, scene.text, scene.expr);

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

    setDialogue(choice.replySpeaker, scene.label, choice.reply, choice.replyExpr);
    el.choicesBox.innerHTML = '';

    var isLast = state.sceneIndex >= scenes().length - 1;
    var next = document.createElement('button');
    next.type = 'button';
    next.className = 'btn primary';
    next.textContent = isLast ? 'エンディングへ' : 'つぎへ';
    next.addEventListener('click', function () {
      state.sceneIndex += 1;
      save();
      renderScene();
    });
    el.choicesBox.appendChild(next);
  }

  var ENDINGS = {
    yu: {
      BEST:   { title: 'BEST END｜恋も合格も満開エンド',
                text: '合格発表の帰り道、ゆうくんはトーカちゃんに真っ先に想いを伝えた。看護師1年目も、2人で支え合って進んでいく。' },
      NORMAL: { title: 'NORMAL END｜堅実合格エンド',
                text: '看護力を積み重ねて、ゆうくんは無事に合格した。トーカちゃんとの距離は、現場で少しずつ縮めていく。' },
      SWEET:  { title: 'SWEET END｜ときめき絆エンド',
                text: '合格の喜びを分かち合う2人。看護師としての課題は山ほどあるけれど、絆は誰にも負けない。' }
    },
    toka: {
      BEST:   { title: 'BEST END｜恋も合格も満開エンド',
                text: '弱音を見せられる相手と、自分を大切にする余裕を手に入れて、トーカちゃんは合格した。寄り添う看護は、まず自分から。' },
      NORMAL: { title: 'NORMAL END｜堅実合格エンド',
                text: '心の余裕を守りながら、トーカちゃんは堅実に合格した。ゆうくんとの関係は、現場でゆっくり育てていく。' },
      SWEET:  { title: 'SWEET END｜ときめき絆エンド',
                text: '合格の喜びを分かち合う2人。抱え込みすぎないことは、これからの課題。それでも絆は本物だ。' }
    },
    banso: {
      BEST:   { title: 'BEST END｜伝説の見守りエンド',
                text: '信頼と距離感、その両方を守り切った。旅立つ2人の背中を見送るばんそうさんの姿は、学生たちの間で語り継がれる。' },
      NORMAL: { title: 'NORMAL END｜見守りエンド',
                text: '2人は無事に合格し、旅立っていった。ばんそうさんは静かに次の学生を迎える。それが指導者の日常だ。' },
      SWEET:  { title: 'SWEET END｜絆の見守りエンド',
                text: '少し踏み込みすぎた日もあったけれど、2人との絆は確かに残った。卒業後も、便りが届く関係が続いていく。' }
    }
  };

  function renderEnding() {
    state.finished = true;
    var rank = judgeEnding(clamp(state.a), clamp(state.b));
    state.ending = rank;
    save();
    var axes = year1.axes[state.routeId];
    var ending = ENDINGS[state.routeId][rank];
    setDialogue(
      state.routeId,
      ending.title,
      ending.text + '（' + axes.a + ' ' + clamp(state.a) + '／' + axes.b + ' ' + clamp(state.b) +
      '／合計 ' + (clamp(state.a) + clamp(state.b)) + '）'
    );
    el.choicesBox.innerHTML = '';

    var wallpaper = document.createElement('a');
    wallpaper.className = 'btn primary';
    wallpaper.style.textAlign = 'center';
    wallpaper.style.textDecoration = 'none';
    wallpaper.textContent = '待ち受け画像を作る（1080×1920）';
    wallpaper.href = 'ending.html?route=' + encodeURIComponent(state.routeId) +
      '&rank=' + encodeURIComponent(rank) +
      '&a=' + clamp(state.a) + '&b=' + clamp(state.b);
    el.choicesBox.appendChild(wallpaper);

    var retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'btn';
    retry.textContent = '同じ主人公で最初から';
    retry.addEventListener('click', function () { startRoute(state.routeId); });
    el.choicesBox.appendChild(retry);

    var again = document.createElement('button');
    again.type = 'button';
    again.className = 'btn';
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

  window.LoveSimEngine = { judgeEnding: judgeEnding, schoolYearOf: schoolYearOf };

  renderTitle();
})();
