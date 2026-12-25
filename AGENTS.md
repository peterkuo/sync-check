# sync-check 專案規則

此為獨立的 GitHub Pages 靜態 Web App（產品顯示名稱：**SyncCheck**，試作期標記：`v001 · Beta`）。先讀全域指示指定的共用庫，或相鄰的 `../webapp-kit/AGENTS.md` 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes sync-check`，核對收件匣和適用範圍。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。
- 討論定案、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮（留憲法與正解、清過時與誤會）。
- App 交付內容修改後先核對 `origin/main`，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置 `offline.html`，再跑 `node --test tools/verify.mjs` 與瀏覽器煙霧驗收。發布時於乾淨 `main` 使用 `node tools/publish.mjs`（沿用預覽版號，不重複加號）。
- 發布前填妥 `tools/directory-names.json` 的 18 個當地名稱，並同步公開清單 `webApps` 與 Local 測試清單。

## 本專案特有需求與 Beta 例外

- **零後端 URL Hash 編碼**：內建題包 5 題 0–100 光譜分數採 35-bit 位元壓縮成 6 碼 Base64URL（`#s=<packId><6chars>.<nameToken>`）；自訂題目自動降級為 `#c=<Base64URL-JSON>`。絕不依賴後端資料庫，絕不把 URL `#fragment` 送往 GoatCounter 或任何伺服器。
- **Beta 語系範圍（`v001 · Beta`）**：試作期 UI 與題庫完整支援 **繁體中文（台灣）(`zh-TW`) + 英文 (`en`)**，`#language` 下拉僅列「自動偵測 / English / 繁體中文」，其餘語言依規範退回英文。`locales.js` 保留共用殼層 18 語系字串，且 `tools/directory-names.json` 已填妥全部 18 語系名稱；待轉正時再補齊完整 18 語系題庫。
- **R053 分享歸類**：屬「互動／成果／帶參數連結型」App，分享連結、複製戰績、9:16 IG 限動 PNG 匯出與「反殺出題」均置於主流程（出題者分享卡與結算頁）。
- **XSS 防護與離線單檔**：所有 URL Hash 解碼欄位均經過範圍與長度限制並以純文字 DOM 節點（`textContent`）渲染；`history.mjs` 與 `verify.mjs` 僅放行 R042 說明頁底部的 `https://peterkuo.github.io/webApps/` 外部連結，其餘 `href=` / `src=` 一律禁止出現在 `offline.html`。
