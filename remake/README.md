# 重做版：為什麼全世界很少國家開放賭選舉？

1. 稿子與分鏡：`script/script.json`（每段旁白＋場景模板與資料）
2. 配音：`python3 script/tts_edge.py script/script.json audio`（Edge TTS 曉臻，以段落為單位，含逐詞時間點）
3. 對齊：`python3 script/build_timeline.py script/script.json public/audio src/timeline.json`
4. 渲染：`npx remotion render src/index.ts Main out/video.mp4`
5. 說明欄與資料來源：`script/youtube_description.md`

public/ 需要：huninn.ttf（jf open 粉圓）、broll/*.mp4 與 still/*.jpg（從舊版影片截出的 Mixkit 示意畫面）、audio/、sfx/。
