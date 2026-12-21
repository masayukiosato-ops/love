/* assets.js — 画像パス・フォールバック・localStorage管理
   画像解決の優先順位（HANDOFF.md §3）:
   localStorage のカスタム画像 → images/ 相対パス → 内蔵SVGフォールバック */
(function () {
  'use strict';

  var STORAGE_KEY = 'nursing_sim_images_v1';

  function readCustomImages() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  var customImages = readCustomImages();

  var CHARACTERS = {
    yu: {
      id: 'yu',
      name: 'ゆうくん',
      role: '看護学生・熱血',
      motto: '『全力で頑張ります！』',
      file: 'images/yuSD.png',
      fileAlt: 'images/yu.png',
      fallbackLabel: 'ゆ',
      fallbackColor: '#3b82f6'
    },
    toka: {
      id: 'toka',
      name: 'トーカちゃん',
      role: '看護学生・優等生',
      motto: '『寄り添う看護を大切に』',
      file: 'images/tokaSD.png',
      fileAlt: 'images/toka.png',
      fallbackLabel: 'ト',
      fallbackColor: '#ec4899'
    },
    banso: {
      id: 'banso',
      name: 'ばんそうさん',
      role: '指導教員・循環器',
      motto: '『考えろ。選べ。動け。』',
      file: 'images/bansoSD.png',
      fileAlt: 'images/banso.png',
      fallbackLabel: 'ば',
      fallbackColor: '#6366f1'
    }
  };

  function fallbackSvg(label, color) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
      '<rect width="400" height="500" fill="' + color + '"/>' +
      '<text x="200" y="285" text-anchor="middle" font-size="150" ' +
      'font-family="sans-serif" font-weight="bold" fill="#ffffff">' +
      label + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  /* key: 'keyvisual' | 'yu' | 'toka' | 'banso'（旧試作版の 'kv' も互換で受ける）
     キービジュアルは配置先により .jpg / .jpeg 両方あり得るため候補を順に試す。 */
  function candidates(key, expr) {
    if (customImages[key]) return [customImages[key]];
    if (key === 'keyvisual') {
      if (customImages.kv) return [customImages.kv];
      return ['images/keyvisual.jpg', 'images/keyvisual.jpeg'];
    }
    var c = CHARACTERS[key];
    if (!c) return [fallbackSvg('？', '#94a3b8')];
    /* 表情差分（yu_smile.png等）→ SD版（yuSD.png等）→ 通常版（yu.png等）の順。
       未配置・LFSポインタ等で読み込めなければ次候補へ落とす */
    var list = [];
    if (expr) list.push('images/' + key + '_' + expr + '.png');
    list.push(c.file, c.fileAlt);
    return list;
  }

  function resolve(key) {
    return candidates(key)[0];
  }

  function fallbackFor(key) {
    if (key === 'keyvisual') return fallbackSvg('看', '#1d6fd6');
    var c = CHARACTERS[key];
    return c ? fallbackSvg(c.fallbackLabel, c.fallbackColor)
             : fallbackSvg('？', '#94a3b8');
  }

  /* img要素に画像を設定し、読み込めなければSVGフォールバックへ落とす。
     白単色背景の差分・未配置でもレイアウトが潰れないための保険。 */
  function setImage(img, key, expr) {
    if (!img) return;
    var list = candidates(key, expr);
    var i = 0;
    img.onerror = function () {
      i += 1;
      if (i < list.length) {
        img.src = list[i];
      } else {
        img.onerror = null;
        img.src = fallbackFor(key);
      }
    };
    img.src = list[0];
  }

  window.LoveSimAssets = {
    CHARACTERS: CHARACTERS,
    STORAGE_KEY: STORAGE_KEY,
    resolve: resolve,
    fallbackFor: fallbackFor,
    setImage: setImage
  };
})();
