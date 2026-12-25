# SyncCheck 專案交接

## 目標與使用情境
- **一句話定位**：零後端、免註冊的「URL 心電感應光譜考卷」。出題者 A 從 5 套題包（或「隨機抽 5 題」Mix 5）拖動 5 題 0–100 光譜滑桿後，分數直接位元壓縮進超短 URL Hash（`#s=...` 或 `#m=...`）；好友 B 開連結逐題盲猜（跨語系開啟 Mix 5 會自動翻譯成好友語言），30 秒揭曉總默契度、重疊光譜條、毒舌評語、9:16 IG 限動 PNG 圖卡，並可一鍵「反殺出題考他」。
- **使用情境與目標裝置**：一般全裝置工具（行動裝置優先，完整支援桌面滑鼠與鍵盤）。無特殊硬體需求；支援離線單檔 HTML 與加入主畫面。
- **目前版本**：`v002 · Beta`（2026-12-25 擴充題包、Mix 5、補齊全部 18 語系與 RTL；保留 `Beta` 標記待實機手機驗收後再評估轉正）。

## 使用者已確認的偏好、專案例外及原因
- **專案識別一致**：資料夾、GitHub 儲存庫、Pages 路徑皆為 `sync-check`。
- **轉正評估結論（暫留 `v002 · Beta`）**：雖已完成 18 語系、5 套題包與 Mix 5 且自動化驗收全過，但 iPhone/iPad Safari 動態島安全區、虛擬鍵盤遮擋捲動、長按存圖與 Android Chrome Web Share 仍待實機驗收；且 `publishing.md` 規定移除 `Beta` 應經作者拍板並同步更新 `webApps` 標籤（`data-beta`）。因此本輪採 `v002 · Beta` 發布，實機過關後即可移除 `.beta-tag` 升 `v003` 正式版（GA）。
- **18 語系完整支援**：UI、5 套題包、Mix 5、動態吐槽文案、分享戰績與 Canvas 9:16 圖卡已補齊全部 18 語系（含 `ar` RTL 版面）；`#language` 下拉開放「自動偵測 + 全部 18 語系」；`tools/directory-names.json` 維持 18 語系名稱完整。
- **R053 分享動機歸類**：互動／成果／帶參數連結型 App，因此複製考卷連結、複製戰績、9:16 IG 限動 PNG 匯出與反殺出題皆配置於主流程。
- **捷徑與多份安裝評估**：不適用 Siri 捷徑與多份主畫面獨立安裝（核心傳遞媒介本身即為可分享的 URL Hash 考卷連結）。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：主介面、雙角色流程、URL Hash 編解碼（`#s=` / `#m=` / `#c=`）、WebAudio 輕量合成音、1080×1920 Canvas 限動圖卡匯出、無害彩帶效果、RTL 光譜軸一致化。
- `locales.js`：全部 18 語系 UI 與共用殼層翻譯（並修正 `pt` `Ver todas as versões` 與 `ko` 句號）。
- `packs.js`：5 套內建題包（ID `0..4`，保留 `0..2` 與 `v001` 完全相容）、Mix 5 元資料與 18 語系動態文案／吐槽／分享文案（`PACK_META` / `MIX_META` / `GAME_I18N` / `PACK_I18N`）。
- `site.js`：Service Worker 註冊、安裝版手動更新（`window.syncCheckCanUpdate` 保護作答中不重整）、GoatCounter 統計（限定 `/sync-check/`，絕不送出 `#fragment`）。
- `download.js` / `versions.js` / `sw.js` / `manifest.webmanifest`：離線下載（`Ctrl+S`/`⌘S`）、歷史版本按需載入（已封存 `history/v001.html`）、雙模式快取隔離（`browser` vs `manual`，`sw.js` 已納入 `./packs.js`）。
- **`localStorage` 鍵**：`sync-check.language`（手動語系）、`sync-check.sound`（音效開關）、`sync-check.draft`（出題者 A 草稿，含 `isMix` / `mixIndices`；開啟外來連結時不覆寫草稿）。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/offline.mjs` 產生完全自包含的 `offline.html`（303,253 bytes，無外部 CDN／字型／圖片）。
- `history.mjs` 與 `verify.mjs` 僅放行 R042 說明頁底部的 `https://peterkuo.github.io/webApps/` 外部連結，其餘 `href=`/`src=` 一律禁止出現在離線檔（注意 JS 變數命名避免使用 `src`，以免觸發正則誤判）。
- 授權：MIT License（`© 2026 TaiOne`），圖示為 `tools/icons.mjs` 程式化自製 PNG，字型為系統字型，詳見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-25：`webapp-kit` 規範核對完成（規則摘要 `b580bef6604c`）；`sync-check` 未納入 audit/dispatch 登記（`App not enrolled`）。已維持 R034 說明分段粗體、R042 純文字 `by TaiOne` 與底部清單連結、R053 分享歸類、`--top-gap` 安全區留白、18 語系（含 `ar` RTL）與 GoatCounter `/sync-check/` 隔離。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 測試清單（`webapp-kit/catalog.local` / `webApps.html`）**：已執行 `node tools/catalog.mjs --refresh` 完成更新，確認 `sync-check` 列顯示 `v002`（Local `http://192.168.1.25:4417/sync-check/`，GitHub `https://peterkuo.github.io/sync-check/` 標記 `未能核對` 因本機 DNS 問題）。
- **GitHub 公開目錄（`peterkuo/webApps`）**：**待同步（`v001 → v002`）**。目前 `webApps/index.html` 仍為 `v001`（`app43` / `data-beta` / `v109`）；本輪因 (1) `webApps` 寫入鎖正由其他平行發布任務持有與排隊中，且 (2) 本機 DNS 將 `peterkuo.github.io` 解析至 `202.39.62.156` 導致 `curl` 與 `public-directory.mjs` 的 HTTPS 讀回逾時。待 DNS/網路恢復且 `webApps` 鎖釋放後，於 `webapp-kit` 執行 `node tools/publish-app.mjs sync-check --sync` 補同步（不需重發 `sync-check`）。
- **主站 Sitemap 同步（R044）**：`pending`（同上，因本機 `*.github.io` DNS 解析至 `202.39.62.156` 導致連線逾時）。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
- 發布：於乾淨 `main` 執行 `node tools/publish.mjs`（或從共用庫協調鎖內執行 `node tools/publish-app.mjs sync-check --sync` 補同步 `webApps`）。

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/sync-check`（Public，分支 `main`）
- 本輪版本提交：`71d00bf`（`feat: SyncCheck v002 Beta (5 packs, Mix 5, 18 locales & RTL)`）、`8563b0c4d5065a3e6e3a1a96412bfa1bb80ac707`（`release: v002`，含 `history/v001.html` 封存）
- Pages 來源：`main` / `/`（`https_enforced: true`）
- 正式網址：`https://peterkuo.github.io/sync-check/`
- GitHub Pages Deployment API：`id: 8834198455`，`state: success`，`updated_at: 2026-12-25T01:44:56Z`（`sha: 8563b0c4d5065a3e6e3a1a96412bfa1bb80ac707`）

## 如何查核線上版本與本機待發布內容
- 正式站比對 `version.js`（`v002`）與 `index.html`（`v002 · Beta by TaiOne`），確認與 `git rev-parse HEAD` / `git ls-remote origin refs/heads/main` 一致。
- **本機驗證備註**：2026-12-25 本機 DNS 將 `peterkuo.github.io` 解析至 `202.39.62.156`（`2001:b000:1a0:3505:202:39:62:15d`），直連 HTTPS 逾時（`curl: (28) Connection timed out`）；請於手機或正常網路環境開啟正式網址覆核實機畫面。

## 統計、搜尋驗證及索引狀態
- GoatCounter 端點：`https://taione.goatcounter.com/count`，固定路徑 `/sync-check/`，排除 URL query 與 hash（後台收件須獨立查驗）。
- Google Search Console：尚未設定個別驗證碼。

## 已測項目與結果、實機待測項目
- **2026-12-25 自動化驗收（`v002 · Beta`）**：
  - `node --check`（`version.js`, `locales.js`, `packs.js`, `app.js`, `site.js`, `download.js`, `versions.js`, `sw.js`）：PASS
  - `node tools/directory-names.mjs` 驗證：PASS（18 語系名稱齊全）
  - `node --test tools/verify.mjs`：**19 / 19 PASS**（含全部 18 語系 UI／5 套題包／Mix 5／動態文案完整性、`#s=` 0–4 / `#m=` Mix 5 / `#c=` XSS 編解碼測試、零 `innerHTML`、離線單檔一致性、R042 連結、`history/v001.html` 封存 CSP/隔離/MIT 授權驗證、SW 雙模式快取隔離、`--top-gap` 安全區）
  - 無頭 Microsoft Edge CDP 端對端煙霧測試（測畢已移除暫存腳本）：PASS（`console.error=0`、`pageerror=0`、`failedReq=0`；桌面 `1280×800` 與手機 `390×844` 在 `en`/`zh-TW`/`de`/`th`/`id`/`ar` 均 `overflow=0`、`langW=152px/140px`、`gridH=253–298px`；`#m=` Mix 5 含中文暱稱僅 24 字元；`localStorage` Mix 5 草稿重整還原；跨語系 `?lang=ja` 開啟 `#m=` 自動翻譯＋`1080×1920` 9:16 PNG 匯出；`Counter-Quiz` 角色互換；阿拉伯文 `ar` `dir=rtl` 且 `.url-preview` 維持 `ltr`＋PNG 匯出；「？」說明頁 R034/R042；XSS `#c=` 負載防禦 `injectedImgs=0`；`file://` 離線單檔開啟）
- **實機待測項目**：iPhone/iPad Safari 主畫面安裝與頂端動態島安全區留白、長按 9:16 圖卡儲存至相簿、iOS 虛擬鍵盤遮擋與捲動、Android Chrome 安裝與 Web Share 檔案分享。

## 已知限制與下一步
1. **待網路/DNS 恢復且 `webApps` 鎖釋放後**：在 `webapp-kit` 執行 `node tools/publish-app.mjs sync-check --sync` 補同步公開目錄 `v001 → v002`（以及 R044 Sitemap 同步）。
2. **實機手機驗收後評估轉正（GA）**：確認 iOS/Android 實機無異常後，由作者拍板移除 `Beta` 標記，升版為 `v003` 正式版並同步移除 `webApps` 的 `data-beta`。
