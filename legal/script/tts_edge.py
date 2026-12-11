"""用 Edge TTS 以「段落」為單位合成旁白，並輸出每個字詞的時間點。
用法：python3 tts_edge.py script.json out_dir
輸出：out_dir/<id>.mp3、out_dir/<id>.json（say 文字與 boundaries，時間單位秒）
"""
import asyncio, json, os, re, sys
import edge_tts

ZH = dict(zip("0123456789", "零一二三四五六七八九"))

def to_say(text: str) -> str:
    t = text.replace("「", "").replace("」", "")
    # 年份逐字念：2024 年、1868 到 1940 年
    t = re.sub(r"(\d{4})(?=\s*(年|到|至))", lambda m: "".join(ZH[c] for c in m.group(1)), t)
    t = re.sub(r"(?<=[一-鿿，。、：；？！])\s+|\s+(?=[一-鿿，。、：；？！])", "", t)
    return t

async def synth(text, voice, mp3, js, rate):
    audio = bytearray(); bounds = []
    try:
        comm = edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary")
    except TypeError:
        comm = edge_tts.Communicate(text, voice, rate=rate)
    async for ch in comm.stream():
        if ch["type"] == "audio":
            audio += ch["data"]
        elif ch["type"] in ("WordBoundary", "SentenceBoundary"):
            bounds.append({"type": ch["type"], "t": ch["offset"] / 1e7, "d": ch["duration"] / 1e7, "text": ch["text"]})
    if not audio:
        raise RuntimeError("no audio")
    open(mp3, "wb").write(audio)
    json.dump({"say": text, "boundaries": bounds}, open(js, "w"), ensure_ascii=False, indent=1)

async def main():
    script = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
    voice = script.get("voice", "zh-TW-HsiaoChenNeural"); rate = script.get("rate", "+0%")
    fails = []
    for seg in script["segments"]:
        mp3 = os.path.join(out, seg["id"] + ".mp3"); js = os.path.join(out, seg["id"] + ".json")
        if os.path.exists(mp3) and os.path.getsize(mp3) > 1000 and os.path.exists(js):
            continue
        say = seg.get("say") or to_say(seg["text"])
        for attempt in range(5):
            try:
                await synth(say, voice, mp3, js, rate); print("ok  ", seg["id"]); break
            except Exception as e:
                print("retry", seg["id"], attempt, e); await asyncio.sleep(2 + attempt * 3)
        else:
            fails.append(seg["id"])
    print("FAILED:", fails if fails else "none")

asyncio.run(main())
