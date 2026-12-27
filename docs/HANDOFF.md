# SyncCheck 專案交接

## 目標與使用情境
- **一句話定位**：零後端、免註冊的「URL 心電感應光譜考卷」。出題者 A 從 5 套題包（或「隨機抽 5 題」Mix 5）拖動 5 題 0–100 光譜滑桿後，分數直接位元壓縮進超短 URL Hash（`#s=...` 或 `#m=...`）；好友 B 開連結逐題盲猜（跨語系開啟 Mix 5 會自動翻譯成好友語言），30 秒揭曉總默契度、重疊光譜條、毒舌評語、9:16 IG 限動 PNG 圖卡，並可一鍵「反殺出題考他」。
- **使用情境與目標裝置**：一般全裝置工具（行動裝置優先，完整支援桌面滑鼠與鍵盤）。無特殊硬體需求；支援離線單檔 HTML 與加入主畫面。
- **目前版本**：`v005`（2026-12-26 依 `docs/REVIEW.md` 完成 Top 3 與關鍵 Bug 修繕：去主頁工程師腔與測試鍵、手機首屏直出題包與滑桿、`#shareBox` 改以原生 `navigator.share` 為主鈕、Top Layer Toast（R098）＋切題包／重設 Undo 復原防呆（R099）、修復自訂題目留白靜默退回內建題庫 Bug、外部來賓返回文案改「換我出題考朋友」、全站去系統 Emoji 改細線 SVG 與暖紙單一主色質感升級、雙點重疊防遮蔽、9:16 IG 限動圖卡補上毒舌總評金句，並同步 18 語系與重建 `offline.html`）。

## 使用者已確認的偏好、專案例外及原因
- **專案識別一致**：資料夾、GitHub 儲存庫、Pages 路徑皆為 `sync-check`。
- **轉正評估結論（暫留 `v003 · Beta`）**：雖已完成 18 語系、5 套題包、Mix 5 與 R2 規範全面升級且自動化驗收全過，但 iPhone/iPad Safari 動態島安全區、虛擬鍵盤遮擋捲動、長按存圖與 Android Chrome Web Share 仍待實機驗收；依規定維持既有 `Beta` 標記不擅自轉正，實機過關後再由使用者拍板升正式版（GA）。
- **18 語系完整支援**：UI（93 個鍵，含 R053 分享與錯誤逃生出口）、5 套題包、Mix 5、動態吐槽文案、分享戰績與 Canvas 9:16 圖卡全部支援 18 語系（含 `ar` RTL 版面）；`#language` 下拉開放「自動偵測 + 全部 18 語系」；`tools/directory-names.json` 維持 18 語系名稱完整。
- **R053 分享動機歸類（雙軌並行）**：於「？」說明頁頂端新增 **Share SyncCheck**（`#shareAppBtn`），優先呼叫 `navigator.share`，不支援時降級複製乾淨官方網址 `https://peterkuo.github.io/sync-check/`（絕不含 `#hash` 答案或暱稱）並於 `<dialog>` 頂層內嵌固定高度 1.8 秒淡出回饋（兼送全域 Toast）；同時保留主流程原有的考卷連結、複製戰績、9:16 IG 限動 PNG 匯出與反殺出題。
- **捷徑與多份安裝評估**：不適用 Siri 捷徑與多份主畫面獨立安裝（核心傳遞媒介本身即為可分享的 URL Hash 考卷連結）。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：主介面、雙角色流程、URL Hash 編解碼（`#s=` / `#m=` / `#c=`）、WebAudio 輕量合成音、1080×1920 Canvas 限動圖卡匯出、無害彩帶效果、RTL 光譜軸一致化、全域 `error` / `unhandledrejection` 逃生橫幅、統一微互動（1.8s Toast、`?` 開說明、`Esc` 關彈窗並還原焦點、`prefers-reduced-motion`）與 Open Graph 標籤。
- `locales.js`：全部 18 語系 UI 與共用殼層翻譯（共 93 個鍵，含 R053 說明頁分享與錯誤逃生出口文案）。
- `packs.js`：5 套內建題包（ID `0..4`，保留 `0..2` 與 `v001` 完全相容）、Mix 5 元資料與 18 語系動態文案／吐槽／分享文案（`PACK_META` / `MIX_META` / `GAME_I18N` / `PACK_I18N`）。
- `site.js`：Service Worker 註冊、安裝版手動更新（`window.syncCheckCanUpdate` 保護作答中不重整）、GoatCounter 統計（限定 `/sync-check/`，絕不送出 `#fragment`）。
- `download.js` / `versions.js` / `sw.js` / `manifest.webmanifest`：離線下載（`Ctrl+S`/`⌘S`）、歷史版本按需載入（已封存 `history/v001.html`、`history/v002.html`）、雙模式快取隔離（`browser` vs `manual`）。
- `.github/workflows/verify.yml` / `tools/smoke.mjs`：GitHub Actions CI（自動跑 `tools/verify.mjs`、Playwright 桌機／手機煙霧測試與公開 `main` 部署後線上檢查）。
- **`localStorage` 鍵**（全部 `try/catch` 安全包裝，無 `localStorage.clear()`）：`sync-check.language`（手動語系）、`sync-check.sound`（音效開關）、`sync-check.draft`（含 `schemaVersion: 1`，相容 v0 舊草稿，損毀 JSON 安全降級；開啟外來連結時不覆寫草稿）。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/offline.mjs` 產生完全自包含的 `offline.html`（零外部 CDN／字型／圖片，`og:url` 與 `og:image` 置於 `<!-- web:head -->` 內不洩入離線檔）。
- `history.mjs` 與 `verify.mjs` 僅放行 R042 說明頁底部的 `https://peterkuo.github.io/webApps/` 外部連結，其餘 `href=`/`src=` 一律禁止出現在離線檔。
- 錯誤逃生出口的重載與重設採 `history.go(0)` 與逐鍵 `localStorage.removeItem()`，完全相容離線單檔限制與 `history.mjs` 儲存隔離機制。
- 授權：MIT License（`© 2026 TaiOne`），圖示為 `tools/icons.mjs` 程式化自製 PNG，字型為系統字型，詳見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-25（R2 升級）：依 `webapp-kit` `d6540e5` 完成升級：
  - 四層 `docs/KNOWLEDGE.md`（≤ 150 行，保留既有憲法／決策／踩坑，補齊第二層技術真相）。
  - 防禦性前端：`schemaVersion: 1`、損毀 JSON 降級、全域 `error` / `unhandledrejection` 逃生橫幅、零外部執行期 CDN。
  - 共用 CSS Design Tokens（`--bg`、`--surface`、`--ink`、`--accent`、`--line`、`--radius`、`--tap-min: 44px`）、主要觸控目標全面 ≥ 44×44px（含 `.p-dot` 隱形點擊區）、WCAG AA 對比度（≥ 4.6:1）、`:focus-visible`、`prefers-reduced-motion` 含 `scroll-behavior: auto`。
  - 統一微互動契約：Toast 1.8 秒自動淡出、`<dialog>` 內嵌 1.8 秒分享回饋、`?` 開說明、`Esc` 關彈窗並還原焦點、`Ctrl/⌘+S` 下載離線檔、Open Graph meta、R053 說明頁頂端分享鍵。
  - GitHub Actions CI：`.github/workflows/verify.yml` ＋ `tools/smoke.mjs`。
  - 封存 `history/v002.html`（對應 `1a4e7462cb5ca766a80502520f1db9adf44bfac7`）。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 測試清單（`webapp-kit/catalog.local` / `webApps.html`）**：本輪依協調者指示未變動，待協調者統一批次刷新。
- **GitHub 公開目錄（`peterkuo/webApps`）**：**待協調者統一批次同步**（本輪嚴格未讀取／未修改 `webApps`，避免跨專案鎖衝突）。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
- CI 煙霧測試（需 Playwright）：`node tools/smoke.mjs`（或 `--url https://peterkuo.github.io/sync-check/`）。

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/sync-check`（Public，分支 `main`）
- 上一發布版：`v002`（`8563b0c` / 文件 `1a4e746`，已封存至 `history/v002.html`）
- 本輪版本：`v003 · Beta`（見本輪 `git log -1`；推送狀態以實際執行結果為準）
- Pages 來源：`main` / `/`（`https_enforced: true`）
- 正式網址：`https://peterkuo.github.io/sync-check/`

## 如何查核線上版本與本機待發布內容
- 正式站比對 `version.js`（`v003`）與 `index.html`（`v003 · Beta by TaiOne`），確認與 `git rev-parse HEAD` / `git ls-remote origin refs/heads/main` 一致。

## 統計、搜尋驗證及索引狀態
- GoatCounter 端點：`https://taione.goatcounter.com/count`，固定路徑 `/sync-check/`，排除 URL query 與 hash（後台收件須獨立查驗）。
- Google Search Console：尚未設定個別驗證碼。

## 已測項目與結果、實機待測項目
- **2026-12-26 自動化驗收（`v005`）**：
  - `node --check`（`app.js`、`locales.js`、`site.js`）：PASS
  - `node --test tools/verify.mjs`：**20 / 20 PASS**（含 18 語系完整鍵值、`#s=`/`#m=`/`#c=` XSS 編解碼、零 `innerHTML`、離線單檔一致性、R2 基線）
  - `stability-lint.mjs sync-check`：**0 error(s), 0 warn(s)**（R098 Top Layer Toast 通過）
  - `stability-smoke.mjs sync-check`：**5 / 5 gates PASS**
- **2026-12-25 自動化驗收（`v003 · Beta`）**：
  - `node --check`（全部 JS 與 `tools/smoke.mjs`）：PASS
  - `node --test tools/verify.mjs`：**20 / 20 PASS**（含 18 語系 93 鍵／5 套題包／Mix 5／動態文案、`#s=`/`#m=`/`#c=` XSS 編解碼、零 `innerHTML`、離線單檔一致性、R042 連結、`history/v001.html` + `history/v002.html` 封存 CSP／隔離／MIT 授權、SW 雙模式快取隔離、`--top-gap` 安全區、R2 基線 OG/Tokens/schemaVersion/逃生橫幅/R053/CI）
  - 無頭 Microsoft Edge CDP 端對端煙霧測試（測畢已移除暫存腳本）：PASS
    - 桌機 `1280×800` 與手機 `390×844` × 6 語系（`en`, `zh-TW`, `de`, `th`, `id`, `ar`）：0 水平溢位、0 頂欄溢位、全部主要觸控目標 ≥ 44×44px、`ar` `dir=rtl`、顯示 `v003`
    - Mix 5 草稿寫入 `schemaVersion: 1` 且重整完整還原
    - 損毀 `sync-check.draft` JSON 重整不白屏、無錯誤橫幅
    - `?` 開說明、`Esc` 關說明／限動彈窗並還原焦點、R053 說明頁頂端分享鍵降級複製乾淨官方網址 `https://peterkuo.github.io/sync-check/`（不含 `#hash`）並顯示 1.8 秒內嵌狀態
    - 好友 B 盲猜 5 題 → 結算 → 9:16 PNG 圖卡匯出（`data:image/png;base64,...`）
    - `offline.html` `file://` 開啟正常（`v003`、`#shareAppBtn`、`#errorBanner` 皆存在且隱藏）
    - `0 console.error`、`0 pageerror`、`0 HTTP>=400`
- **實機待測項目**：iPhone/iPad Safari 主畫面安裝與頂端動態島安全區留白、長按 9:16 圖卡儲存至相簿、iOS 虛擬鍵盤遮擋與捲動、Android Chrome 安裝與 Web Share（文字與 PNG 檔案分享）。

## 已知限制與下一步
1. **由協調者統一批次同步**：公開目錄 `peterkuo/webApps`（`v003 · Beta`）與 Local 清單（及視需要同步 R044 Sitemap）。
2. **實機手機驗收後評估轉正（GA）**：確認 iOS/Android 實機無異常後，由作者拍板移除 `Beta` 標記升正式版並同步移除 `webApps` 的 `data-beta`。
3. **觀察 GitHub Actions 首次執行**：推送 `main` 後可確認 `.github/workflows/verify.yml` 三個步驟（靜態測試、Playwright 煙霧測試、線上頁面檢查）結果。

- 2026-12-27 (v006): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
