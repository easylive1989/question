# 新風格 demo（賭選舉開頭 38 秒）

- 渲染：`npm i && npx remotion render src/index.ts Demo out/demo.mp4`
- 配音：`scripts/synth.py`，以「整段」為單位用免費開源 TTS（sherpa-onnx + MeloTTS）合成，段落間 0.8 秒停頓；字幕切點由音檔內的停頓自動對齊（`src/timeline.json`）。
- 色票：`src/theme.ts`；字體：jf open 粉圓（標題）、Noto Sans TC（內文）。
