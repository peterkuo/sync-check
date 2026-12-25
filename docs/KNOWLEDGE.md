# sync-check 專案知識庫

> 最後壓縮日期：2026-12-25
> 本檔為 `sync-check` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

- 尚待實機手機（iPhone/iPad Safari、Android Chrome）驗收後，由使用者拍板是否移除 `Beta` 標記並轉正。
- `webApps` 公開目錄同步狀態待協調者於網路／鎖條件就緒時批次補齊。

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 讓朋友、情侶或同事免註冊、零後端，只需一條超短 URL 就能完成 5 題光譜心電感應測驗，並在裝置端產生 9:16 IG 限動 PNG 圖卡與一鍵反殺出題。

### 🏛️ 不可動憲法原則
- **100% 零後端與隱私優先**：考卷答案與暱稱只編碼於 URL `#fragment`（`#s=` / `#m=` / `#c=`），絕不上傳伺服器，GoatCounter 統計嚴格排除 query 與 hash。
- **防 XSS 鐵律**：來自 URL Hash 的暱稱與自訂題目必須經過長度/範圍夾限，並一律以 DOM `textContent` 安全渲染，禁止拼接進 `innerHTML`。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- （截至 `v003 · Beta`，本專案公開文件尚未收錄獨立真人原話引句；後續討論若有定位、品味或底線原話，請原汁原味追加於此。）

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

> 專門用白話記錄「AI 知道、但真人未必清楚」的平台限制、隱藏假設、技術取捨代價與未來升級選項，供使用者隨時據以下決定。

- `2026-12-25`｜URL `#fragment` 隱私邊界與長度限制｜瀏覽器不會把 `#` 後面的字送給伺服器，所以零後端也能藏答案；代價是網址長度會受自訂文字影響，因此內建題採位元壓縮（6 或 11 碼），只有自訂題目才降級成較長的 `#c=` JSON。
- `2026-12-25`｜離線單檔永遠不會自己更新｜下載後的 `sync-check.html` 與歷史版本快照完全切斷連線與更新機制，好處是數年後斷網仍能開啟，代價是需要新版時必須手動重新下載。
- `2026-12-25`｜主畫面安裝版與瀏覽器版快取分開｜iOS/Android 主畫面版採用手動「檢查更新並安裝」，不會在你作答到一半強制重整；代價是使用者若沒去點更新，就會一直停在安裝時的版本。
- `2026-12-25`｜`Beta` 標記為何暫留｜自動化與無頭瀏覽器已全過，但 iOS 動態島安全區、虛擬鍵盤捲動、長按存圖與 Android Web Share 仍需實機確認，因此先保留 `Beta` 等作者實測拍板轉正。
- `2026-12-25`｜`<dialog>` 原生頂層與 Toast 可見性｜瀏覽器原生 `<dialog>.showModal()` 會蓋住頁面其餘 `fixed` 元素，因此在說明頁按複製分享時，除了全域 Toast，還要在說明頁分享卡內保留固定高度的 1.8 秒內嵌狀態提示。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜超短 Hash 編碼｜5 題 0–100（各 7 bits）共 35 bits 打包成 6 碼 Base64URL（`#s=<pack><6chars>.<name>`），保留 `packId 0..2` 與 `v001` 相容並擴充 `3..4`；Mix 5 另採 `#m=<5idx><6scores>.<name>`（25+35=60 bits → 11 碼 Base64URL），跨語系自動翻譯；自訂題目降級為 `#c=<Base64URL-JSON>`。
- `2026-12-25`｜18 語系完整化與題庫分離｜`v002 · Beta` 將 5 套題包、Mix 5 與動態吐槽文案獨立拆至 `packs.js`（支援全部 18 語系與 `ar` RTL）；`v003 · Beta` 同步補齊 18 語系 R053 分享與錯誤逃生文案。
- `2026-12-25`｜R053 雙軌分享配置｜主流程保留出題連結、戰績文字與 9:16 圖卡分享；「？」說明頁頂端另設乾淨官方網址分享鍵（`#shareAppBtn`），只分享 `https://peterkuo.github.io/sync-check/`，絕不洩漏 `#hash` 答案。
- `2026-12-25`｜離線單檔 R042 連結｜`tools/history.mjs` 與 `tools/verify.mjs` 僅放行 `href="https://peterkuo.github.io/webApps/"`，其餘 `href=`/`src=` 仍全面禁止（圖片/下載連結改由 JS `setAttribute` 動態設定）。
- `2026-12-25`｜R2 防禦性前端與 Design Tokens｜`sync-check.draft` 加上 `schemaVersion: 1`（相容 v0 舊草稿）；加入 `window.error`/`unhandledrejection` 逃生橫幅（重載／逐鍵清除設定，不用 `localStorage.clear()`）；統一 `--bg`/`--surface`/`--ink`/`--accent`/`--line`/`--radius`/`--tap-min: 44px`、WCAG AA 對比、1.8s Toast、`?`/`Esc`/`Ctrl+S` 快捷鍵與 OG 標籤。
- `2026-12-25`｜GitHub Actions CI｜補上 `.github/workflows/verify.yml` 與 `tools/smoke.mjs`，自動驗證靜態規則、桌機／手機無頭瀏覽器與部署後頁面可用性。

### 踩坑與解法（防重踩）
- `2026-12-25`｜原型 `roast()` XSS 漏洞｜原版以 `innerHTML` 拼接欄位，正式版改 `replaceChildren` + `textContent` + `<strong>` 徹底消除。
- `2026-12-25`｜原型 Canvas 限動卡英文模式硬編碼中文標題｜全部 Canvas 文字改讀 `messages[state.lang]`，並加 `truncateCanvasText` 防長字串溢出。
- `2026-12-25`｜極端分數 `0`/`100` 標籤裁切｜結算光譜條 `< 10` 或 `> 90` 時動態加 `.edge-left` / `.edge-right` 對齊。
- `2026-12-25`｜離線安全掃描誤判 `const src =`｜`verify.mjs`/`history.mjs` 以 `/(?:href|src)\s*=/i` 檢查，JS 變數不可命名為 `src`（改用 `entry`）。
- `2026-12-25`｜`history.mjs` 禁止 `localStorage.clear()`｜封存隔離會自動替換 `getItem`/`setItem`/`removeItem`，若出現 `localStorage.clear()` 會拒絕封存；重設設定改逐鍵 `removeItem`。
- `2026-12-25`｜阿拉伯文 RTL 光譜軸方向｜`.slider-wrap`、`.track-wrap`、`.compare-item .poles` 與 Canvas 端點統一維持 `0=左, 100=右`（加 `unicode-bidi: plaintext`）。
- `2026-12-25`｜白字配亮粉 `#ec4899` 與亮青 `#06b6d4` 對比不足｜R2 調深為 `#be185d`、`#6d28d9`、`#0e7490`、`#047857` 及 `--text-muted: #5f5a7e`，全站達 WCAG AA（≥ 4.6:1）。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
