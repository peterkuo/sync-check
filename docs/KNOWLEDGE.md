# sync-check 專案知識庫

> 最後整理日期：2026-12-25
> 本檔只記錄 `sync-check` 專案專屬的關鍵原則、決策與踩坑（壓縮後建議 ≤ 120 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🏛️ 第一層：憲法原則（不可動底線）

- **100% 零後端與隱私優先**：考卷答案與暱稱只編碼於 URL `#fragment`（`#s=` / `#c=`），絕不上傳伺服器，GoatCounter 統計嚴格排除 query 與 hash。
- **防 XSS 鐵律**：來自 URL Hash 的暱稱與自訂題目必須經過長度/範圍夾限，並一律以 DOM `textContent` 安全渲染，禁止拼接進 `innerHTML`。

## ⭐ 第二層：核心重點與現行決策（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜超短 Hash 編碼｜5 題 0–100（各 7 bits）共 35 bits 打包成 6 碼 Base64URL（`#s=<pack><6chars>.<name>`），保留 `packId 0..2` 與 `v001` 相容並擴充 `3..4`；Mix 5 另採 `#m=<5idx><6scores>.<name>`（25+35=60 bits → 11 碼 Base64URL），好友跨語系開啟可自動翻譯；自訂題目降級為 `#c=<Base64URL-JSON>`。
- `2026-12-25`｜18 語系完整化與題庫分離｜`v002 · Beta` 將 5 套題包、Mix 5 與動態吐槽文案獨立拆至 `packs.js`（支援全部 18 語系與 `ar` RTL），保留 `Beta` 標記待實機手機驗收後再由使用者拍板轉正。
- `2026-12-25`｜離線單檔 R042 連結｜`tools/history.mjs` 與 `tools/verify.mjs` 僅放行 `href="https://peterkuo.github.io/webApps/"`，其餘 `href=`/`src=` 仍全面禁止（圖片/下載連結改由 JS `setAttribute` 動態設定）。

### 踩坑與解法（防重踩）
- `2026-12-25`｜原型 `roast()` XSS 漏洞｜原版原型以 `innerHTML` 拼接 `nameA`/`nameB`/`bestQ`/`worstQ`，正式版改為 `replaceChildren` + `textContent` + `<strong>` 徹底消除。
- `2026-12-25`｜原型 Canvas 限動卡英文模式硬編碼中文標題｜正式版全部 Canvas 文字改讀 `messages[state.lang]`，並加入 `truncateCanvasText` 防長字串溢出。
- `2026-12-25`｜極端分數 `0`/`100` 標籤裁切｜結算光譜條 `< 10` 或 `> 90` 時動態加 `.edge-left` / `.edge-right` 對齊，避免數值標籤超出卡片。
- `2026-12-25`｜離線安全掃描誤判 `const src =`｜`verify.mjs` 與 `history.mjs` 以 `/(?:href|src)\s*=/i` 檢查離線檔外部資源，JS 變數不可命名為 `src`（改用 `entry`）。
- `2026-12-25`｜阿拉伯文 RTL 光譜軸方向｜`.slider-wrap`、`.track-wrap`、`.compare-item .poles` 與 Canvas 端點文字統一維持 `0=左, 100=右`（文字節點加 `unicode-bidi: plaintext`），避免與百分比座標軸相反。

## 📥 第三層：近期討論收件區（待壓縮）

（目前無）
