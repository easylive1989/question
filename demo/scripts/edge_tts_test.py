"""試聽 Edge TTS 台灣聲音的中英夾雜效果。
用法：python3 -m pip install edge-tts && python3 edge_tts_test.py
輸出：./edge_tts_samples/<聲音>/*.mp3
"""
import asyncio, os
import edge_tts

VOICES = ["zh-TW-HsiaoChenNeural", "zh-TW-HsiaoYuNeural", "zh-TW-YunJheNeural"]

SENTENCES = {
    "01_平台名": "二零二四年美國大選，光是 Polymarket 這一個平台，押在誰會當選上的錢，就超過三十六億美元。",
    "02_縮寫": "美國商品期貨交易委員會，也就是 CFTC，一開始否決了 Kalshi 的選舉合約。",
    "03_論文名": "經濟學家 Rhode 和 Strumpf 在 Journal of Economic Perspectives 發表的論文指出，早期的選舉賭盤預測相當準確。",
    "04_整句英文": "他們的結論很簡單：markets are useful, but they are not magic.",
    "05_常見字": "這個 AI 模型的 API 很便宜，YouTube 上的 YouTuber 都在用 ChatGPT 寫稿。",
    "06_數字單位": "候選人在 Kalshi 的勝率從 50% 變成 67%，大約是 +17 個百分點。",
}

# 示範影片的整段旁白，用來比較「整段合成」的順暢度
DEMO = (
    "二零二四年美國總統大選，光是一個預測市場平台，押在誰會當選上的錢，就超過三十六億美元。"
    "但在台灣，網路賭選舉，最重可以關六個月。放眼全世界，真正開放大家合法下注的國家，其實不多。"
)

async def main():
    for v in VOICES:
        out = os.path.join("edge_tts_samples", v)
        os.makedirs(out, exist_ok=True)
        items = dict(SENTENCES, **{"00_示範段落": DEMO})
        for name, text in items.items():
            path = os.path.join(out, f"{name}.mp3")
            try:
                await edge_tts.Communicate(text, v).save(path)
                print("ok  ", path)
            except Exception as e:
                print("fail", path, e)

asyncio.run(main())
