"""把 script.json + 配音時間點 轉成 Remotion 用的 src/timeline.json。
沒有音檔時用每秒 4.4 字估算，方便先做畫面。
用法：python3 build_timeline.py script.json audio_dir out.json
"""
import json, os, re, subprocess, sys

FPS = 30
GAP_IN = 0.45      # 同一章節段落之間
GAP_CH = 0.6       # 章節卡之前
CHAPTER_CARD = 1.8  # 章節卡長度（無旁白）
LEAD = 0.3
TAIL = 1.5

ZH = dict(zip("0123456789", "零一二三四五六七八九"))

def to_say(text):
    t = text.replace("「", "").replace("」", "")
    t = re.sub(r"(\d{4})(?=\s*(年|到|至))", lambda m: "".join(ZH[c] for c in m.group(1)), t)
    t = re.sub(r"(?<=[一-鿿，。、：；？！])\s+|\s+(?=[一-鿿，。、：；？！])", "", t)
    return t

def dur(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], capture_output=True, text=True).stdout
    return float(out.strip())

def char_times(say, bounds, total):
    """每個字元的開始時間（秒）。用 boundaries 依序對到 say 裡的位置，中間線性內插。"""
    n = len(say)
    anchors = [(0, 0.0)]
    pos = 0
    for b in bounds:
        txt = b["text"].strip()
        if not txt:
            continue
        i = say.find(txt, pos)
        if i < 0:
            # 數字或英文可能被正規化成不同文字，略過
            continue
        anchors.append((i, b["t"]))
        if b["type"] == "WordBoundary":
            anchors.append((i + len(txt), b["t"] + b["d"]))
        pos = i + len(txt)
    anchors.append((n, total))
    anchors = sorted(set(anchors))
    # 保證單調
    clean = []
    for c, t in anchors:
        if clean and t < clean[-1][1]:
            t = clean[-1][1]
        clean.append((c, t))
    times = []
    j = 0
    for c in range(n + 1):
        while j < len(clean) - 2 and clean[j + 1][0] <= c:
            j += 1
        (c0, t0), (c1, t1) = clean[j], clean[min(j + 1, len(clean) - 1)]
        times.append(t0 if c1 == c0 else t0 + (t1 - t0) * (c - c0) / (c1 - c0))
    return times

def display_from_say_index(text, say):
    """display 文字的每個字元對應到 say 的 index（用標點對齊切塊）"""
    return None

PUNCT = "，。；：？！、"

def chunks(text, say):
    """依標點切字幕；回傳 [(display_chunk, say_start, say_end)]，太短的併到下一塊。"""
    def split(s):
        parts, cur = [], ""
        for ch in s:
            cur += ch
            if ch in PUNCT:
                parts.append(cur); cur = ""
        if cur:
            parts.append(cur)
        return parts
    dp, sp = split(text.replace("「", "").replace("」", "") if False else text), split(say)
    if len(dp) != len(sp):
        return [(text, 0, len(say))]
    out, pos = [], 0
    for d, s in zip(dp, sp):
        out.append([d, pos, pos + len(s)]); pos += len(s)
    # 合併太短（<5 字）的片段
    merged = []
    for c in out:
        if merged and len(merged[-1][0].strip(PUNCT)) < 5 and merged[-1][0][-1] in "，、":
            merged[-1] = [merged[-1][0] + c[0], merged[-1][1], c[2]]
        else:
            merged.append(c)
    # 太長（>22 字）的字幕再切一半
    final = []
    for d, a, b in merged:
        final.append((d, a, b))
    return final

def main():
    script = json.load(open(sys.argv[1])); adir = sys.argv[2]; outp = sys.argv[3]
    chapters = {c["id"]: c for c in script["chapters"]}
    t = LEAD
    segs = []
    prev_ch = None
    for seg in script["segments"]:
        say = to_say(seg["text"])
        mp3 = os.path.join(adir, seg["id"] + ".mp3"); js = os.path.join(adir, seg["id"] + ".json")
        real = os.path.exists(mp3) and os.path.exists(js)
        if real:
            d = dur(mp3); bounds = json.load(open(js))["boundaries"]; say_used = json.load(open(js))["say"]
            if say_used != say:
                say = say_used
        else:
            d = len(say) / 4.4; bounds = []
        ch = seg["ch"]
        card = None
        if ch != prev_ch and prev_ch is not None:
            t += GAP_CH
            if seg.get("chapterCard"):
                card = {"start": round(t, 3), "end": round(t + CHAPTER_CARD, 3), "chapter": ch}
                t += CHAPTER_CARD
        elif prev_ch is not None:
            t += GAP_IN
        prev_ch = ch
        ct = char_times(say, bounds, d)
        # 字幕
        cues = []
        for dtext, a, b in chunks(seg["text"], say):
            cues.append({"text": dtext.rstrip("，。；、").strip(), "start": round(t + ct[a], 3), "end": round(t + ct[min(b, len(ct) - 1)], 3)})
        # 關鍵字時間
        keys = {}
        def find_key(kw):
            k = to_say(kw)
            i = say.find(k)
            if i < 0:
                i = say.find(kw)
            if i < 0:
                print("WARN keyword not found", seg["id"], kw, file=sys.stderr)
                return 0.0
            return round(ct[i], 3)
        def walk(o):
            if isinstance(o, dict):
                for k, v in o.items():
                    if isinstance(v, str) and (k == "at" or k.endswith("At")):
                        keys[v] = find_key(v)
                    else:
                        walk(v)
            elif isinstance(o, list):
                for v in o:
                    walk(v)
        walk(seg["scene"])
        segs.append({"id": seg["id"], "ch": ch, "start": round(t, 3), "audioDur": round(d, 3), "audio": f"audio/{seg['id']}.mp3" if real else None,
                     "cues": cues, "keys": keys, "scene": seg["scene"], "card": card})
        t += d
    total = t + TAIL
    # 每段畫面延長到下一段開始
    for i, s in enumerate(segs):
        nxt = segs[i + 1] if i + 1 < len(segs) else None
        s["end"] = round((nxt["card"]["start"] if nxt and nxt["card"] else nxt["start"]) if nxt else total, 3)
    json.dump({"fps": FPS, "total": round(total, 3), "chapters": script["chapters"], "segments": segs}, open(outp, "w"), ensure_ascii=False, indent=1)
    print("total", round(total, 1), "s,", len(segs), "segments, real audio:", sum(1 for s in segs if s["audio"]))

main()
