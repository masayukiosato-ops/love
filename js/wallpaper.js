/* wallpaper.js — エンディング待ち受けPNG生成（1080×1920）
   画像解決: エンディング画像（BEST/SWEET/NORMAL）→ NORMAL画像 → 卒業式/合格発表CG
   → キービジュアル → キャラ単体 → グラデーション背景。
   Git LFSポインタのまま配信されている画像は読み込みエラーになるため、自動で次候補へ落ちる。
   BEST/SWEET画像が通常ファイルとして再配置されれば、そのまま使われる。 */
(function () {
  'use strict';

  var W = 1080;
  var H = 1920;

  /* engine.js の ENDINGS と同期させること */
  var ENDING_TITLES = {
    yu:    { BEST: '恋も合格も満開エンド', NORMAL: '堅実合格エンド', SWEET: 'ときめき絆エンド' },
    toka:  { BEST: '恋も合格も満開エンド', NORMAL: '堅実合格エンド', SWEET: 'ときめき絆エンド' },
    banso: { BEST: '伝説の見守りエンド',   NORMAL: '見守りエンド',   SWEET: '絆の見守りエンド' }
  };
  var AXES = {
    yu:    { a: 'トーカちゃんの好感度', b: '看護力（合格ライン）' },
    toka:  { a: 'ゆうくんへのときめき', b: '心の余裕（無理防止）' },
    banso: { a: '指導者としての信頼',   b: '見守る距離感' }
  };

  function candidates(routeId, rank) {
    var r = String(rank || 'NORMAL').toLowerCase();
    var list = ['images/ending_' + routeId + '_' + r + '.jpg'];
    if (r !== 'normal') list.push('images/ending_' + routeId + '_normal.jpg');
    list.push('images/event_graduation.jpg');
    list.push('images/event_exam_result.jpg');
    list.push('images/keyvisual.jpeg');
    list.push('images/keyvisual.jpg');
    list.push('images/' + routeId + 'SD.png');
    list.push('images/' + routeId + '.png');
    return list;
  }

  /* object-fit: cover 相当の描画矩形 */
  function coverRect(imgW, imgH, boxW, boxH) {
    var scale = Math.max(boxW / imgW, boxH / imgH);
    var w = imgW * scale;
    var h = imgH * scale;
    return { x: (boxW - w) / 2, y: (boxH - h) / 2, w: w, h: h };
  }

  function loadImage(src, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var timer = setTimeout(function () { reject(new Error('timeout: ' + src)); }, timeoutMs || 20000);
      img.onload = function () {
        clearTimeout(timer);
        if (img.naturalWidth > 0) resolve(img);
        else reject(new Error('empty: ' + src));
      };
      img.onerror = function () { clearTimeout(timer); reject(new Error('load failed: ' + src)); };
      img.src = src;
    });
  }

  function loadFirstAvailable(list, onTry) {
    var i = 0;
    function next() {
      if (i >= list.length) return Promise.resolve(null);
      var src = list[i++];
      if (onTry) onTry(src);
      return loadImage(src).catch(next);
    }
    return next();
  }

  function wrapText(ctx, text, maxWidth) {
    var lines = [];
    var line = '';
    String(text).split('').forEach(function (ch) {
      if (ctx.measureText(line + ch).width > maxWidth && line) {
        lines.push(line);
        line = ch;
      } else {
        line += ch;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function draw(canvas, opts, img) {
    var ctx = canvas.getContext('2d');
    canvas.width = W;
    canvas.height = H;

    if (img) {
      var r = coverRect(img.naturalWidth, img.naturalHeight, W, H);
      ctx.drawImage(img, r.x, r.y, r.w, r.h);
    } else {
      var bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#dbeafe');
      bg.addColorStop(0.55, '#fce7f3');
      bg.addColorStop(1, '#ede9fe');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
    }

    /* 下部グラデーション（文字の可読性確保） */
    var grad = ctx.createLinearGradient(0, H * 0.52, 0, H);
    grad.addColorStop(0, 'rgba(10,20,40,0)');
    grad.addColorStop(0.55, 'rgba(10,20,40,0.55)');
    grad.addColorStop(1, 'rgba(10,20,40,0.88)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, H * 0.52, W, H * 0.48);

    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 3;

    /* 上部タイトル */
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 44px sans-serif';
    ctx.fillText('看護実習 恋愛シミュレーション', W / 2, 110);

    var hero = window.LoveSimAssets.CHARACTERS[opts.routeId];
    var title = ENDING_TITLES[opts.routeId][opts.rank];
    var axes = AXES[opts.routeId];
    var y = H - 560;

    /* ランクバッジ */
    ctx.font = '800 52px sans-serif';
    var badge = opts.rank + ' END';
    var bw = ctx.measureText(badge).width + 72;
    ctx.shadowBlur = 0;
    ctx.fillStyle = opts.rank === 'BEST' ? '#ec4899' : (opts.rank === 'SWEET' ? '#f59e0b' : '#1d6fd6');
    if (ctx.roundRect) {
      ctx.beginPath();
      ctx.roundRect((W - bw) / 2, y - 64, bw, 88, 44);
      ctx.fill();
    } else {
      ctx.fillRect((W - bw) / 2, y - 64, bw, 88);
    }
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(badge, W / 2, y);
    y += 110;

    /* エンディング名 */
    ctx.font = '800 76px sans-serif';
    wrapText(ctx, title, W - 140).forEach(function (line) {
      ctx.fillText(line, W / 2, y);
      y += 96;
    });
    y += 10;

    /* 主人公・モットー */
    ctx.font = '700 52px sans-serif';
    ctx.fillText(hero.name + '編', W / 2, y);
    y += 76;
    ctx.font = '500 44px sans-serif';
    ctx.fillText(hero.motto, W / 2, y);
    y += 96;

    /* パラメータ */
    ctx.font = '500 40px sans-serif';
    ctx.fillText(axes.a + ' ' + opts.a + ' ／ ' + axes.b + ' ' + opts.b, W / 2, y);
    y += 84;

    ctx.font = '500 38px sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText('入学式から合格発表まで', W / 2, y);

    return canvas;
  }

  function generate(canvas, opts, onStatus) {
    var list = candidates(opts.routeId, opts.rank);
    return loadFirstAvailable(list, function (src) {
      if (onStatus) onStatus('画像を読み込んでいます…');
    }).then(function (img) {
      draw(canvas, opts, img);
      return { usedImage: img ? img.src : null };
    });
  }

  window.LoveSimWallpaper = {
    W: W, H: H,
    candidates: candidates,
    coverRect: coverRect,
    wrapText: wrapText,
    draw: draw,
    generate: generate,
    ENDING_TITLES: ENDING_TITLES
  };
})();
