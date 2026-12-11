import React, {useEffect, useState} from 'react';
import '@fontsource/noto-sans-tc/700.css';
import {AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import tl from './timeline.json';
import {C, col, FT, FB, FPS, Icon, Drift} from './ui';
import {SCENES} from './scenes';

const T: any = tl;
const f = (s: number) => Math.round(s * FPS);
const chapters: Record<string, any> = Object.fromEntries(T.chapters.map((c: any) => [c.id, c]));

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{backgroundImage: `radial-gradient(${C.line} 3px, transparent 3px)`, backgroundSize: '48px 48px', backgroundPosition: `${frame * 0.35}px ${frame * 0.18}px`}} />
    </AbsoluteFill>
  );
};

const Header: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const seg = [...T.segments].reverse().find((s: any) => t >= s.start - 0.2) || T.segments[0];
  const ch = chapters[seg.ch];
  const src = t < seg.end && t >= seg.start ? seg.scene.src : null;
  const order = T.chapters.filter((c: any) => c.num);
  const idx = order.findIndex((c: any) => c.id === seg.ch);
  return (
    <AbsoluteFill>
      {ch.num && (
        <div style={{position: 'absolute', left: 60, top: 44, display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{background: col(ch.color), color: C.white, fontFamily: FT, fontSize: 30, padding: '6px 18px', borderRadius: 12}}>{ch.num}</div>
          <div style={{fontFamily: FT, fontSize: 32, color: C.ink}}>{ch.title}</div>
        </div>
      )}
      {/* 章節進度 */}
      <div style={{position: 'absolute', right: 60, top: 58, display: 'flex', gap: 10}}>
        {order.map((c: any, i: number) => (
          <div key={c.id} style={{width: 56, height: 12, borderRadius: 6, background: i < idx ? col(c.color) + '88' : i === idx ? col(c.color) : '#E2DBCB'}} />
        ))}
      </div>
      {src && (
        <div style={{position: 'absolute', right: 60, top: 92, fontFamily: FB, fontWeight: 700, fontSize: 22, color: '#8A8F9F', maxWidth: 900, textAlign: 'right'}}>資料：{src}</div>
      )}
    </AbsoluteFill>
  );
};

const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let cue: any = null;
  for (const s of T.segments) for (const c of s.cues) if (t >= c.start - 0.05 && t < c.end + 0.15) cue = c;
  if (!cue) return null;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 50}}>
      <div style={{background: C.white, color: C.ink, fontFamily: FB, fontWeight: 700, fontSize: 44, padding: '12px 36px', borderRadius: 18, border: `3px solid ${C.ink}`, maxWidth: 1600, textAlign: 'center'}}>{cue.text}</div>
    </AbsoluteFill>
  );
};

const ChapterCard: React.FC<{ch: any; dur: number}> = ({ch, dur}) => {
  const frame = useCurrentFrame();
  const inP = spring({frame, fps: FPS, config: {damping: 20, stiffness: 120}});
  const out = interpolate(frame, [(dur - 0.35) * FPS, dur * FPS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const c = col(ch.color);
  const icon = spring({frame: frame - 6, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill style={{background: c, transform: `translateX(${(1 - inP) * -100 + out * 100}%)`, alignItems: 'center', justifyContent: 'center'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.18) 4px, transparent 4px)', backgroundSize: '56px 56px'}} />
      <div style={{transform: `scale(${icon})`}}><Icon name={ch.icon} size={180} color={C.white} weight="fill" /></div>
      <div style={{fontFamily: FT, fontSize: 60, color: 'rgba(255,255,255,0.8)', marginTop: 20}}>第 {ch.num} 章</div>
      <div style={{fontFamily: FT, fontSize: 110, color: C.white}}>{ch.title}</div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const [handle] = useState(() => delayRender('font'));
  useEffect(() => {
    const ff = new FontFace('Huninn', `url(${staticFile('huninn.ttf')})`);
    ff.load().then((x) => { (document.fonts as any).add(x); return document.fonts.ready; }).then(() => continueRender(handle));
  }, [handle]);
  return (
    <AbsoluteFill>
      <Background />
      {T.segments.map((s: any) => {
        const Sc = SCENES[s.scene.type];
        const dur = s.end - s.start;
        const k = (kw?: string, def = 0.5) => (kw && s.keys[kw] !== undefined ? s.keys[kw] : def);
        return (
          <Sequence key={s.id} from={f(s.start)} durationInFrames={Math.max(1, f(dur))} name={s.id}>
            <Drift dur={dur} amount={0.03}><Sc sc={s.scene} k={k} dur={dur} /></Drift>
          </Sequence>
        );
      })}
      <Header />
      {T.segments.filter((s: any) => s.card).map((s: any) => (
        <Sequence key={'card' + s.id} from={f(s.card.start)} durationInFrames={f(s.card.end - s.card.start)}>
          <ChapterCard ch={chapters[s.card.chapter]} dur={s.card.end - s.card.start} />
          <Audio src={staticFile('sfx/whoosh.wav')} />
        </Sequence>
      ))}
      <Subtitles />
      <Img src={staticFile('watermark.png')} style={{position: 'absolute', right: 34, bottom: 30, width: 96, height: 96, opacity: 0.9}} />
      {T.segments.filter((s: any) => s.audio).map((s: any) => (
        <Sequence key={'a' + s.id} from={f(s.start)} durationInFrames={f(s.audioDur + 0.3)}>
          <Audio src={staticFile(s.audio)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
