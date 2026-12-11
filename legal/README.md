# 為什麼法律不按收入決定罰金？

沿用 remake/ 的流程與畫面元件，另外新增 `src/scenes2.tsx`（罰單、公式、歐洲地圖）與右下角浮水印。

1. 稿子與分鏡：`script/script.json`
2. 配音：`python3 script/tts_edge.py script/script.json public/audio`（Edge TTS 曉臻；雲端環境連不到時在本機跑）
3. 對齊：`python3 script/build_timeline.py script/script.json public/audio src/timeline.json`
4. 渲染：`npx remotion render src/index.ts Main out/video.mp4`
5. 說明欄與資料來源：`script/youtube_description.md`

public/ 需要：huninn.ttf、watermark.png（branding/watermark_A_彩色.png）、audio/、sfx/whoosh.wav。不需要 b-roll。
