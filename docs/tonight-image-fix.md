# 今夜の作業：LFSポインタ画像の置き直し（自宅PC）

対象は21ファイル（SD版3・表情差分12・エンディングBEST/SWEET6）。
GitHub PagesはLFSの実ファイルを配信しないため、通常ファイルとして再コミットする。

## 手順（コマンド）
自宅PCでクローン済みの `love` フォルダで、順番に実行する。

```bat
cd love
git pull
git lfs pull
```

ここで `images\yuSD.png` のサイズが132バイトでなく、約1.2MBになっていることを確認する
（エクスプローラーで images フォルダを開いて確認）。

```bat
git lfs untrack "yuSD.png" "tokaSD.png" "bansoSD.png"
git lfs untrack "yu_smile.png" "yu_shy.png" "yu_serious.png" "yu_troubled.png"
git lfs untrack "toka_smile.png" "toka_shy.png" "toka_serious.png" "toka_troubled.png"
git lfs untrack "banso_smile.png" "banso_shy.png" "banso_serious.png" "banso_troubled.png"
git lfs untrack "ending_yu_best.jpg" "ending_yu_sweet.jpg" "ending_toka_best.jpg" "ending_toka_sweet.jpg" "ending_banso_best.jpg" "ending_banso_sweet.jpg"
git add .gitattributes images
git status
```

`git status` で21ファイルが変更として出ていればOK。

```bat
git commit -m "Store SD/expression/ending images as regular files for GitHub Pages"
git push
```

## ついでに軽量化（任意）
通常版キャラ画（yu.png等）は各約4MBある。Muse側で最適化済み（720×720・各約0.39MB）を
`love-sim/images-optimized/` に用意したので、同名で上書きして一緒にコミットすると
主人公選択画面の読み込みが大幅に軽くなる。キービジュアルも `keyvisual.jpeg`（約250KB）あり。

## 確認
push後、数分待って以下を開く。画像が表示されれば成功。
- https://masayukiosato-ops.github.io/love/images/yuSD.png
- https://masayukiosato-ops.github.io/love/ （主人公選択でSD版になる）
- 待ち受け生成でBEST画像が使われること

## 注意
- `.gitattributes` には `ending_*_nomal.jpg`（typo）の行も残っているが、NORMAL画像は
  実ファイルなので影響なし。気になれば行ごと削除してよい。
- イベントCGは entrance / exam_result / graduation の3枚のみリポジトリにある
  （capping / festival / practicum は未配置）。使う場合は同じ手順で追加する。
