# SyncCheck 專案交接

## 目標與使用情境
- **一句話定位**：零後端、免註冊的「URL 心電感應光譜考卷」。出題者 A 拖動 5 題 0–100 光譜滑桿後，分數直接位元壓縮進超短 URL Hash（`#s=...`，約 15–28 字元）；好友 B 開連結逐題盲猜，30 秒揭曉總默契度、重疊光譜條、毒舌評語、9:16 IG 限動 PNG 圖卡，並可一鍵「反殺出題考他」。
- **使用情境與目標裝置**：一般全裝置工具（行動裝置優先，完整支援桌面滑鼠與鍵盤）。無特殊硬體需求；支援離線單檔 HTML 與加入主畫面。
- **目前版本**：`v001 · Beta`（試作首發，由使用者明確授權一條龍建置、驗收並公開發布）。

## 使用者已確認的偏好、專案例外及原因
- **專案識別一致**：資料夾、GitHub 儲存庫、Pages 路徑皆為 `sync-check`。
- **Beta 發表標記**：`version.js` 維持嚴格格式 `const RELEASE = 'v001';`，頁首以純文字顯示 `SyncCheck v001 · Beta by TaiOne`（可選取複製、不可點擊）。
- **Beta 語系範圍**：UI 與題庫完整支援繁體中文（台灣）`zh-TW` ＋英文 `en`；其他瀏覽器語言依規範退回英文。`locales.js` 保留共用殼層 18 語系字串；`tools/directory-names.json` 已填妥全部 18 語系名稱。完整 18 語系題庫待轉正時補齊。
- **移除原型返回連結**：已移除原型專用的「← 總覽看板」連結。
- **R053 分享動機歸類**：互動／成果／帶參數連結型 App，因此複製考卷連結、複製戰績、9:16 IG 限動 PNG 匯出與反殺出題皆配置於主流程。
- **捷徑與多份安裝評估**：不適用 Siri 捷徑與多份主畫面獨立安裝（核心傳遞媒介本身即為可分享的 URL Hash 考卷連結）。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：主介面、雙角色流程、URL Hash 編解碼（`#s=` / `#c=`）、WebAudio 輕量合成音、1080×1920 Canvas 限動圖卡匯出、無害彩帶效果。
- `locales.js`：中英完整遊戲與介面翻譯＋18 語系共用殼層字串。
- `site.js`：Service Worker 註冊、安裝版手動更新（`window.syncCheckCanUpdate` 保護作答中不重整）、GoatCounter 統計（限定 `/sync-check/`，絕不送出 `#fragment`）。
- `download.js` / `versions.js` / `sw.js` / `manifest.webmanifest`：離線下載（`Ctrl+S`/`⌘S`）、歷史版本按需載入、雙模式快取隔離（`browser` vs `manual`）。
- **`localStorage` 鍵**：`sync-check.language`（手動語系）、`sync-check.sound`（音效開關）、`sync-check.draft`（出題者 A 草稿；開啟 `#s=` / `#c=` 連結時不覆寫草稿）。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/offline.mjs` 產生完全自包含的 `offline.html`（無外部 CDN／字型／圖片）。
- `history.mjs` 與 `verify.mjs` 僅放行 R042 說明頁底部的 `https://peterkuo.github.io/webApps/` 外部連結，其餘 `href=`/`src=` 一律禁止出現在離線檔。
- 授權：MIT License（`© 2026 TaiOne`），圖示為 `tools/icons.mjs` 程式化自製 PNG，字型為系統字型，詳見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-25：依 `webapp-kit` 最新範本建立（含 `.webapp-kit` 基準、`docs/WEBAPP-RULES.md` 快照）。已套用 R034 說明分段粗體、R042 純文字 `by TaiOne` 與底部清單連結、R053 分享歸類、`--top-gap` 安全區留白、Beta 標記與 GoatCounter `/sync-check/` 隔離。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 測試清單（`webapp-kit/catalog.local` / `webApps.html`）**：已執行 `node tools/catalog.mjs --add sync-check "SyncCheck"` 並完成 `--refresh` 登記。
- **GitHub 公開目錄（`peterkuo/webApps`）**：已於 **`v109`**（收錄提交 `bf87123`、發布提交 `f11be06`）新增 `sync-check`（`app43` / 第 44 款、`Beta` 標記、分類 `fun`、18 語系簡介、中英展示頁與 `sitemap.xml`），`webApps/tools/verify.mjs` **36/36 PASS**。
- **主站 Sitemap 同步（R044）**：`pending`（因本機 DNS 目前將 `*.github.io` 解析至 `202.39.62.156` 導致連線逾時，無法完成 HTTP 內容比對與觸發）。恢復正常 DNS/網路後可於乾淨的 `webApps` `main` 重跑 `node tools/publish.mjs` 補齊，不重複升版。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
- 發布：於乾淨 `main` 執行 `node tools/publish.mjs`（或從共用庫協調鎖內推送與同步 `webApps`）。

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/sync-check`（Public，分支 `main`，首發交付提交 `c7f0ce7f083f042f486d2a8febb77fe3f591bc55`）
- Pages 來源：`main` / `/`（`https_enforced: true`）
- 正式網址：`https://peterkuo.github.io/sync-check/`
- GitHub Pages Deployment API：`id: 8833069006`，`state: success`，`updated_at: 2026-12-25T00:25:38Z`

## 如何查核線上版本與本機待發布內容
- 正式站比對 `version.js`（`v001`）與 `index.html`（`v001 · Beta by TaiOne`），確認與 `git rev-parse HEAD` / `git ls-remote origin refs/heads/main` 一致。
- **本機驗證備註**：2026-12-25 本機 DNS 將 `peterkuo.github.io` 解析至 `202.39.62.156`（非 GitHub Pages 標準 IP `185.199.108-111.153`），直連 HTTPS 逾時；請於手機或正常網路環境開啟正式網址覆核實機畫面。

## 統計、搜尋驗證及索引狀態
- GoatCounter 端點：`https://taione.goatcounter.com/count`，固定路徑 `/sync-check/`，排除 URL query 與 hash（後台收件須獨立查驗）。
- Google Search Console：尚未設定個別驗證碼。

## 已測項目與結果、實機待測項目
- **2026-12-25 自動化驗收（`v001 · Beta`）**：
  - `node --check`（`app.js`, `locales.js`, `site.js`, `download.js`, `versions.js`, `sw.js`）：PASS
  - `node --test tools/verify.mjs`：**18 / 18 PASS**（離線單檔一致性、R042 連結、18 語系殼層與中英完整翻譯、18 語系目錄名稱、GoatCounter 隱私隔離、SW 雙模式快取隔離、`history.mjs` 封存安全檢查、安全區 `--top-gap`）
  - 無頭 Microsoft Edge CDP 端對端煙霧測試：PASS（`console.error=0`、`pageerror=0`、`failedReq=0`；桌面 `1280×800` 與手機 `390×844` 無水平溢位、主按鈕可見、`langW=118px`；`#c=` 與 `#s=` 編解碼 `< 40` 字元（中文暱稱實測 20 字元）；`localStorage` 草稿重整還原；5 題盲猜計分 `90%` 與極端 `0`/`100` 邊界防裁切；Canvas `1080×1920` 9:16 PNG 匯出；反殺出題角色互換；「？」說明頁 R034/R042；中英切換；XSS 惡意 `#c=` 負載防禦 `injectedImgs=0`；`file://` 離線單檔開啟）
- **實機待測項目**：iPhone/iPad Safari 主畫面安裝與頂端動態島安全區留白、長按 9:16 圖卡儲存至相簿、iOS 虛擬鍵盤遮擋與捲動、Android Chrome 安裝與 Web Share 檔案分享。

## 已知限制與下一步
- Beta 期僅提供繁體中文（台灣）＋英文介面與題庫；轉正前可補齊 18 語系題庫、新增更多辛辣題包與依使用者回饋微調視覺細節。
