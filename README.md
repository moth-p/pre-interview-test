# 面試前測 解題

本專案提供兩種解法，畫面與 RWD 行為相同。

## 啟動方式

### A. HTML + Tailwind

直接在檔案總管中雙擊 `index.html`，用瀏覽器開啟即可，不需安裝或建置。

> Tailwind 透過 Play CDN 載入，需要連網。

### B. React + Tailwind

需要 Node.js

```bash
cd react
npm install
npm run dev
```

開啟終端機顯示的網址（預設 http://localhost:5173/）

## 兩種解法的差異

### A. HTML + Tailwind：求快、簡單

- 單一 `index.html`，用 Tailwind Play CDN，不寫 JS、不需建置
- 6 張卡片的 markup 與資料直接寫在 HTML，大卡、小卡只差幾個 class

### B. React + Tailwind：適合大型開發

透過**定義元件**與**導入資料**來解題：

- **元件**：卡片樣式只寫一次，6 張卡共用同一個 `ProductCard`
- **資料**：資料只放內容（出發地、到達地、日期、價格），不含版面資訊，之後改接 API 只需替換資料來源
