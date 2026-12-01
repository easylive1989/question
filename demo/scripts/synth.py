import sherpa_onnx, soundfile as sf, numpy as np, json, sys
d=sys.argv[1]; out=sys.argv[2]
cfg=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=f"{d}/model.onnx",lexicon=f"{d}/lexicon.txt",tokens=f"{d}/tokens.txt",dict_dir=f"{d}/dict"),num_threads=4),rule_fsts=f"{d}/date.fst,{d}/number.fst,{d}/phone.fst")
tts=sherpa_onnx.OfflineTts(cfg)
paras=json.load(open(sys.argv[3]))
sr=None; chunks=[]; meta=[]; t=0.3
chunks.append(None)
pieces=[]
for i,p in enumerate(paras):
    a=tts.generate(p,sid=0,speed=float(sys.argv[4]) if len(sys.argv)>4 else 1.0)
    sr=a.sample_rate; s=np.array(a.samples,dtype=np.float32)
    # trim silence
    idx=np.where(np.abs(s)>0.01)[0]; s=s[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.08*sr)]
    meta.append({"text":p,"start":round(t,3),"end":round(t+len(s)/sr,3)})
    pieces.append(s); t+=len(s)/sr
    gap=0.8
    pieces.append(np.zeros(int(gap*sr),dtype=np.float32)); t+=gap
audio=np.concatenate([np.zeros(int(.3*sr),dtype=np.float32)]+pieces)
audio=audio/np.max(np.abs(audio))*0.9
sf.write(out,audio,sr); json.dump(meta,open(out+".json","w"),ensure_ascii=False,indent=1); print(meta, len(audio)/sr)
