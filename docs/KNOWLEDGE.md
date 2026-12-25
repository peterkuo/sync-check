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
- `2026-12-25`｜超短 Hash 編碼｜5 題 0–100（各 7 bits）共 35 bits 打包成 6 碼 Base64URL（`#s=<pack><6chars>.<name>`），LINE/IG 貼連結不折行；自訂題目自動降級為 `#c=<Base64URL-JSON>`｜捨棄需要資料庫的短網址服務。
- `2026-12-25`｜Beta 語系範圍｜`v001 · Beta` UI 與題庫完整支援繁中（`zh-TW`）與英文（`en`），`#language` 僅列兩語避免中英混雜；`tools/directory-names.json` 填妥 18 語系名稱。
- `2026-12-25`｜離線單檔 R042 連結｜`tools/history.mjs` 與 `tools/verify.mjs` 僅放行 `href="https://peterkuo.github.io/webApps/"`，其餘 `href=`/`src=` 仍全面禁止（圖片/下載連結改由 JS `setAttribute` 動態設定）。

### 踩坑與解法（防重踩）
- `2026-12-25`｜原型 `roast()` XSS 漏洞｜原版原型以 `innerHTML` 拼接 `nameA`/`nameB`/`bestQ`/`worstQ`，正式版改為 `replaceChildren` + `textContent` + `<strong>` 徹底消除。
- `2026-12-25`｜原型 Canvas 限動卡英文模式硬編碼中文標題｜正式版全部 Canvas 文字改讀 `messages[state.lang]`，並加入 `truncateCanvasText` 防長字串溢出。
- `2026-12-25`｜極端分數 `0`/`100` 標籤裁切｜結算光譜條 `< 10` 或 `> 90` 時動態加 `.edge-left` / `.edge-right` 對齊，避免數值標籤超出卡片。

## 📥 第三層：近期討論收件區（待壓縮）

（目前無）
