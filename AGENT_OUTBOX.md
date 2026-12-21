# AGENT_OUTBOX.md — Step 1 完了報告

## 1. 作成・変更・退避したファイル一覧
- 作成: `index.html`（ユーザー提示版をそのまま採用）, `js/assets.js`, `js/engine.js`, `js/scenarios/year1.js`
- 作成: `docs/characters.md`, `docs/schedule.md`（HANDOFF.md §2・年表から起こした実ファイル）
- 配置: `images/yu.png`, `images/toka.png`, `images/banso.png`（旧試作版 `love-test/images/` から）
- 変更: `images/keyvisual.jpg` をWeb用に差し替え（1512×2688・2.57MB → 900×1600・251KB、同一画像の縮小版）
- 退避: テストURLの旧単一HTML（36,508B）を `archive/old-single-html-index.html` に退避してから `index.html` を差し替え
- 反映対象外: `docs/characters.md` / `docs/schedule.md` はテスト側リポジトリに既により詳しい版があるため上書きしない（ローカル版は要約）。画像はバイナリのためコネクタでは送らず、リポジトリ既存の `images/yu.png` 等を使う。キービジュアルはリポジトリ側が `keyvisual.jpeg` のため、`assets.js` が `.jpg` → `.jpeg` の順に試す

## 実装内容（Step 1）
- タイトル → 主人公選択（3ルート）→ 1年生編6場面（4月入学式・6月バイタルサイン演習・7月前期試験・10月学園祭・2月戴帽式・3月春休み）→ 1年生編・完
- A軸/B軸（初期値50、0〜100）、進行ログ、リセット、途中保存（localStorage `nursing_love_sim_save_v1`、「つづきから」表示）
- 画像解決: localStorageカスタム（`nursing_sim_images_v1`、旧キー `kv` 互換）→ `images/` 相対パス → 内蔵SVGフォールバック
- ライトテーマ固定（`color-scheme: light`）、最大幅430px、セーフエリア余白（index.html側）

## 検証（2026-12-22、ローカル）
- `node --check` 3ファイルともOK
- DOMスタブで全3ルート×（先頭選択／末尾選択）を完走：全て1年生編・完に到達、ログ6件、リセットで保存消去、画像フォールバック動作を確認
- ローカル静的サーバーで全ファイル・画像がHTTP 200
- 未確認: 実機（iPhone）での見た目、390px実ブラウザ表示

## 2. 未解決のTODO・リスク
- 画像未配置・白単色背景のままの差分は `assets.js` のフォールバックで表示維持中（透過PNG化・差し替えは別途 `review/` 管理）。
- 2軸パラメータ（A軸/B軸）の加算値はStep 1仮置き。1年生だけで上限100に張り付かないよう小刻み（最大+6）に調整済みだが、Step 2で3年分の累計とエンディング閾値を整合させる必要あり。
- `docs/characters.md` / `docs/schedule.md` は作成済み（上記）。表情差分キーとイベント時期の確定はTODOとして各ファイルに明記。
- 表情差分・エンディング画像の一部はGit LFSポインタ（132B）のままGitHub Pagesで配信されており、画像として表示されない（2026-12-22確認）。Step 1では未使用のため影響なし。Step 2/3で使う前に、通常ファイルとして再配置するか、表示側で回避する必要がある。
- キャラ単体画像（yu/toka/banso.png）は各約4MBと重い。Web用縮小版への差し替えは別途検討。

## 3. ブラウザでの確認手順
1. 静的サーバーで `index.html` を開く（DevToolsで幅 `390px`、ライトテーマ固定を確認）。
2. 「主人公を選ぶ」→ `ゆうくん` / `トーカちゃん` / `ばんそうさん` のいずれかを選択。
3. 1年生編（4月入学式〜3月春休み）の選択肢を最後まで進め、A軸・B軸とログが更新されコンソールエラーがないことを確認。
