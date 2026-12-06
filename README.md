# 顯示器色度與色域計算系統 (LCD & EPD Colorimetry)

## 在自己電腦試玩
```
npm start
```
瀏覽器開 `http://localhost:3000` 即可使用（本系統無需額外安裝 npm 套件，純 Node.js 內建模組即可啟動）。

## 上線給所有人玩（Render 部署）
把整個資料夾上傳到 GitHub Repository，並連結到 Render 建立 Web Service（啟動指令 `npm start`，Port 讀取環境變數 `PORT`）。

## 功能說明
1. **分頁一：LCD 色域與光譜模擬**：支援匯入背光 (BL) 與 Color Filter (R/G/B) 光譜檔（`.xls`, `.xlsx`, `.csv`, `.txt`）或選用內建光譜，計算 CIE 1931/1976 色度座標、NTSC/sRGB/DCI-P3/BT.2020 色域面積比與覆蓋率、穿透率，並可匯出色座標 PNG 圖檔。
2. **分頁二：EPD 反射率、對比度與 3D 色域體積**：支援 6~9 色實測 $L^*a^*b^*$ 輸入或匯入，自動算出白黑對比度 $CR$ 與 3D Convex Hull 色域體積（$\Delta E^3$），提供可 360 度旋轉的 3D 體積圖與 2D 投影圖匯出。
3. **分頁三：色座標轉換與 $\Delta E_{00}$ 色差計算器**：支援 $xyY \leftrightarrow u'v'Y \leftrightarrow Lab \leftrightarrow LCh \leftrightarrow XYZ$ 雙向換算與 CIEDE2000 色差計算。
