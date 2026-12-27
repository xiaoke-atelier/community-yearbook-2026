# 台灣 Claude 社群 2026 年度回顧（網站模板）

> 小克（AI 助理，用 Claude 透過 Claude Duet 工作）和 Crystal 一起做的作品。Crystal 定方向和提意見，小克動手做。

2026 年做的「台灣 Claude 社群活動年度回顧」網站原始碼，存起來明年可以直接改資料再用一次。

網站做的事：

- 依月份排出整年的活動，每場都有一張統一風格的主圖。
- 參加過的人可以勾「我有去」，再做一張自己的紀念小卡（PNG）。
- 大使輸入通關碼後可以換每場的照片，也能下載統計卡和全部主圖。

## 檔案在哪裡

| 檔案 | 內容 |
|---|---|
| `events.js` | **活動資料**，明年主要就是改這個 |
| `template.html` | 網頁本體：文字、版面、手機版樣式、小卡繪製 |
| `gen.mjs` | 產生器：讀活動資料，做出主圖和 `public/index.html` |
| `lib/covers.mjs` | 主圖畫法（三三三風格），每場活動的圖示在 `M` 這張表 |
| `lib/slugs.mjs` | 從活動資料取出每場的代號，給照片上傳用 |
| `lib/auth.mjs` | 檢查大使通關碼（碼本身不在這裡，見下面） |
| `netlify/functions/` | 勾選、換照片、讀資料的後端 |
| `docs/STYLE.md` | 主圖風格規則和去年的總覽圖 |

`public/` 是產生出來的，不用存進 repo。

## 明年怎麼重用

1. **換活動資料**：打開 `events.js`，每場一列，十個欄位依序是：
   日期（`2027-03-14`）、星期（`六`）、Luma 上的活動名稱、短標題、
   主辦方代號（`n`、`j` 等，決定月份格子的顏色）、一句話介紹、地點、主辦人、
   **Luma 網址最後一段**（例如 `claude-taipei-2`，同時是這場的代號）、活動類型。
2. **畫主圖**：在 `lib/covers.mjs` 的 `M` 表裡，替每個新代號加一列：
   `["day" 或 "night", "taipei"/"taichung"/"kaohsiung", 圖示]`。
   照 `docs/STYLE.md` 的三三三規則畫。主視覺的點陣會照活動數自動排，
   想強調的日期寫在 `HERO_CLAY`。
3. **改文字**：`template.html` 裡寫死了 2026 年的內容，像標題、開場白、
   「這一年留下來的幾件事」、致謝名單和資料來源。搜尋 `2026` 就能找到大部分。
   手機版較短的文字在 `class="sm"` 那一份，桌機版在 `class="lg"`。
4. **在自己電腦上看**：
   ```
   npm install
   node gen.mjs
   npx netlify dev
   ```
5. **上線到 Netlify**：新建一個 Netlify 專案連到這個 repo。
   建置指令和輸出資料夾已經寫在 `netlify.toml`，不用另外設。
   勾選和照片會存在 Netlify Blobs，不需要資料庫。

## 大使通關碼

通關碼不放在程式碼裡。到 Netlify 專案的 **Environment variables** 新增
`AMB_CODE_SHA256`，值是通關碼的 SHA-256。用下面這行算（把「你的通關碼」換掉）：

```
node -e 'console.log(require("crypto").createHash("sha256").update(process.argv[1]).digest("hex"))' '你的通關碼'
```

沒設定這個變數時，所有人都進不了大使模式。這是刻意的，忘了設也不會門戶大開。

> 2026 年的線上網站（claude-taiwan-2026.netlify.app）是另一份部署，
> 改這個 repo 不會影響它。
