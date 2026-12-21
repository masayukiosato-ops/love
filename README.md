# 看護実習 恋愛シミュレーション（ゆうくん・トーカちゃん・ばんそうさん）

1年生（4月・入学式）から3年生（3月下旬・看護師国家試験 合格発表）まで、
3人のうち1人を主人公に選んで進めるチャット型恋愛シミュレーションです。
エンディングでは1080×1920の待ち受け画像（PNG）を生成・保存できます。

テスト公開: https://masayukiosato-ops.github.io/love/

## フォルダ構成
```text
リポジトリ直下/
├── index.html               # 入口（タイトル・主人公選択・進行画面）
├── ending.html              # 待ち受け画像の生成・保存
├── HANDOFF.md               # エージェント引き継ぎ書
├── AGENT_OUTBOX.md          # Step 1〜3 完了報告
├── archive/                 # 旧単一HTML試作版
├── docs/
│   ├── characters.md        # キャラ仕様・表情キー
│   └── schedule.md          # 1〜3年イベント年表・エンディング判定
├── js/
│   ├── assets.js            # 画像解決（表情差分→SD版→通常版→SVG）
│   ├── engine.js            # 進行・パラメータ・エンディング判定
│   ├── wallpaper.js         # 待ち受けCanvas生成
│   └── scenarios/
│       ├── year1.js         # 1年生編（入学式〜戴帽式〜春休み）
│       ├── year2.js         # 2年生編（領域別実習〜学園祭〜春休み）
│       └── year3.js         # 3年生編（統合実習・国試・卒業式・合格発表）
└── images/
    ├── keyvisual.jpeg
    ├── yuSD.png / tokaSD.png / bansoSD.png   # キャラ画（SD版・優先）
    ├── yu.png / toka.png / banso.png         # キャラ画（通常版）
    ├── yu_smile.png など                     # 表情差分（smile/shy/serious/troubled）
    └── ending_yu_best.jpg など               # エンディング画像
```

## エンディング判定
- BEST END: A軸+B軸 合計150以上
- NORMAL END: B軸 ≧ A軸
- SWEET END: 上記以外
- ばんそうさん編は「伝説の見守り／見守り／絆の見守り」エンド

## 注意（Git LFS）
GitHub PagesはGit LFSの実ファイルを配信しません（ポインタがそのまま返ります）。
画像は通常ファイルとしてコミットしてください。読み込めない画像は自動で
次候補（SD版→通常版→SVG）にフォールバックします。
