import React, {useEffect, useState} from 'react';
import '@fontsource/noto-sans-tc/700.css';
import {
  AbsoluteFill, Audio, Sequence, continueRender, delayRender, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import {geoNaturalEarth1, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import world from 'world-atlas/countries-110m.json';
import {
  Flag, DeviceMobile, Coins, Gavel, Target, ChartBar, Newspaper, User, CheckCircle, Info,
} from '@phosphor-icons/react';
import {C, FONT_TITLE, FONT_BODY} from './theme';
import timeline from './timeline.json';

const FPS = 30;
const f = (s: number) => Math.round(s * FPS);

// ---------- helpers ----------
const useSpring = (start: number, cfg: any = {damping: 14, stiffness: 120, mass: 0.8}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - start, fps, config: cfg});
};
const Pop: React.FC<{at: number; children: React.ReactNode; from?: 'up' | 'down' | 'left' | 'right' | 'scale'; style?: React.CSSProperties}> = ({at, children, from = 'up', style}) => {
  const s = useSpring(at);
  const d = (1 - s) * 80;
  const t = from === 'up' ? `translateY(${d}px)` : from === 'down' ? `translateY(${-d}px)` : from === 'left' ? `translateX(${-d * 2}px)` : from === 'right' ? `translateX(${d * 2}px)` : `scale(${0.4 + 0.6 * s})`;
  return <div style={{opacity: Math.min(1, s * 1.5), transform: t, ...style}}>{children}</div>;
};
const Chip: React.FC<{color: string; icon?: React.ReactNode; children: React.ReactNode}> = ({color, icon, children}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: color, color: C.white, padding: '14px 30px', borderRadius: 999, fontFamily: FONT_TITLE, fontSize: 40, boxShadow: '0 8px 0 rgba(31,42,68,0.12)'}}>
    {icon}{children}
  </div>
);
const Card: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{background: C.white, borderRadius: 32, border: `4px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.ink}`, ...style}}>{children}</div>
);

// ---------- background ----------
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{
        backgroundImage: `radial-gradient(${C.line} 3px, transparent 3px)`,
        backgroundSize: '48px 48px', backgroundPosition: `${frame * 0.4}px ${frame * 0.2}px`, opacity: 0.9,
      }} />
    </AbsoluteFill>
  );
};

// ---------- subtitles ----------
const DISPLAY: [RegExp, string][] = [
  [/二零二四年/g, '2024 年'], [/二零零四年/g, '2004 年'], [/三十六億/g, '36 億'], [/六個月/g, '6 個月'], [/三分之二/g, '2/3 '],
];
const KEY = ['36 億美元', '6 個月', '其實不多', '比民調還準', '相當準確', '2/3', '資訊和公正'];
const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cue = timeline.cues.find((c: any) => t >= c.start - 0.05 && t < c.end + 0.25);
  if (!cue) return null;
  let text = cue.text;
  DISPLAY.forEach(([a, b]) => (text = text.replace(a, b)));
  const k = KEY.find((x) => text.includes(x));
  const parts = k ? text.split(k) : [text];
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 56}}>
      <div style={{background: C.white, color: C.ink, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 46, padding: '14px 38px', borderRadius: 20, border: `3px solid ${C.ink}`}}>
        {parts[0]}
        {k && <span style={{background: `linear-gradient(transparent 55%, ${C.yellow} 55%)`}}>{k}</span>}
        {parts[1]}
      </div>
    </AbsoluteFill>
  );
};

// ---------- wipe transition ----------
const Wipe: React.FC<{at: number; color: string}> = ({at, color}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at - 9, at + 9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  if (p <= 0 || p >= 1) return null;
  const x = interpolate(p, [0, 1], [-110, 110]);
  return <AbsoluteFill style={{background: color, transform: `translateX(${x}%) skewX(-12deg)`, width: '120%', left: '-10%'}} />;
};

// ---------- scene 1: big number ----------
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = useSpring(f(6.2), {damping: 18});
  const n = interpolate(frame, [f(6.33), f(7.6)], [0, 36], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const chart = interpolate(frame, [f(2.6), f(5.5)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pts = [[0, 120], [60, 100], [120, 110], [180, 70], [240, 80], [300, 30], [360, 40]];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  const zoom = interpolate(frame, [0, f(8.4)], [1, 1.04]);
  return (
    <AbsoluteFill style={{transform: `scale(${zoom})`}}>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 90}}>
        <Pop at={8}><Chip color={C.blue} icon={<Flag size={44} weight="fill" />}>2024 美國總統大選</Chip></Pop>
      </AbsoluteFill>
      {/* phone with market */}
      <div style={{position: 'absolute', top: 260, left: interpolate(shift, [0, 1], [760, 300]), width: 400}}>
        <Pop at={f(2.42)} from="scale">
          <Card style={{width: 400, height: 520, padding: 20, borderRadius: 48}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: FONT_TITLE, fontSize: 30, color: C.ink}}>
              <DeviceMobile size={40} weight="duotone" color={C.blue} />預測市場
            </div>
            <div style={{display: 'flex', gap: 12, marginTop: 24}}>
              <div style={{flex: 1, background: C.blue, color: C.white, borderRadius: 16, padding: '12px 0', textAlign: 'center', fontFamily: FONT_TITLE, fontSize: 30}}>A 勝 58¢</div>
              <div style={{flex: 1, background: C.coral, color: C.white, borderRadius: 16, padding: '12px 0', textAlign: 'center', fontFamily: FONT_TITLE, fontSize: 30}}>B 勝 42¢</div>
            </div>
            <svg width={360} height={160} style={{marginTop: 30}}>
              <path d={d} stroke={C.blue} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - chart} />
            </svg>
          </Card>
        </Pop>
        {/* coins flying in */}
        {[0, 1, 2, 3, 4].map((i) => {
          const s = spring({frame: frame - f(4.43) - i * 5, fps: FPS, config: {damping: 12}});
          const sx = (i % 2 ? 1 : -1) * (300 + i * 40);
          return (
            <div key={i} style={{position: 'absolute', left: 170 + sx * (1 - s), top: 240 - 380 * (1 - s) + i * 6, opacity: s > 0.02 && s < 0.98 ? 1 : 0}}>
              <Coins size={70} weight="fill" color={C.yellow} />
            </div>
          );
        })}
      </div>
      {/* big number */}
      <div style={{position: 'absolute', left: 820, top: 330, opacity: shift}}>
        <div style={{fontFamily: FONT_TITLE, fontSize: 64, color: C.ink}}>押在「誰會當選」的錢</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
          <span style={{fontFamily: FONT_TITLE, fontSize: 260, color: C.blue, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1}}>{Math.round(n)}</span>
          <span style={{fontFamily: FONT_TITLE, fontSize: 120, color: C.blue}}>億+</span>
          <span style={{fontFamily: FONT_TITLE, fontSize: 70, color: C.ink}}>美元</span>
        </div>
        <div style={{height: 22, background: C.yellow, borderRadius: 11, width: interpolate(frame, [f(7.4), f(8)], [0, 760], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <div style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: C.muted, marginTop: 18}}>單一平台、單一市場的交易量（範例影片資料）</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- scene 2: map ----------
const countries: any = (feature(world as any, (world as any).objects.countries) as any).features;
const projection = geoNaturalEarth1().fitExtent([[60, 120], [1860, 940]], {type: 'FeatureCollection', features: countries} as any);
const path = geoPath(projection);
const TW = countries.find((c: any) => c.id === '158');
const twC = path.centroid(TW);
const GREEN = [
  {id: '840', label: '美國'}, {id: '826', label: '英國'}, {id: '372', label: '愛爾蘭'}, {id: '036', label: '澳洲'},
];
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const out = spring({frame: frame - f(12.34 - 8.43), fps: FPS, config: {damping: 20, stiffness: 60}});
  const scale = interpolate(out, [0, 1], [7, 1]);
  const tx = interpolate(out, [0, 1], [960 - twC[0], 0]);
  const ty = interpolate(out, [0, 1], [540 - twC[1], 0]);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 5);
  const g0 = f(13.52 - 8.43);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <g transform={`translate(${960} ${540}) scale(${scale}) translate(${-960 + tx} ${-540 + ty})`}>
          {countries.map((c: any) => {
            const gi = GREEN.findIndex((g) => g.id === c.id);
            let fill = '#E9E2D3';
            if (gi >= 0) {
              const s = interpolate(frame, [g0 + gi * 10, g0 + gi * 10 + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              fill = s > 0.5 ? C.green : '#E9E2D3';
            }
            if (c.id === '158') fill = C.coral;
            return <path key={c.id + (c.properties?.name ?? '')} d={path(c) ?? ''} fill={fill} stroke={C.bg} strokeWidth={1.2 / scale} />;
          })}
          <circle cx={twC[0]} cy={twC[1]} r={(14 + pulse * 10) / scale * 3} fill="none" stroke={C.coral} strokeWidth={4 / scale} opacity={1 - out} />
        </g>
      </svg>
      {/* Taiwan card */}
      <div style={{position: 'absolute', left: 1130, top: 250, opacity: 1 - out}}>
        <Pop at={f(9.5 - 8.43)} from="right">
          <Card style={{padding: '34px 44px', width: 680}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: FONT_TITLE, fontSize: 44, color: C.coral}}>
              <Gavel size={60} weight="duotone" color={C.coral} />台灣・網路賭選舉
            </div>
            <Pop at={f(10.76 - 8.43)} from="scale">
              <div style={{fontFamily: FONT_TITLE, fontSize: 120, color: C.ink, marginTop: 10, whiteSpace: 'nowrap'}}>最重 6 個月</div>
            </Pop>
            <div style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: C.muted}}>依現行選罷法（資料來源：範例影片）</div>
          </Card>
        </Pop>
      </div>
      {/* labels for green countries */}
      {GREEN.map((g, i) => {
        const c = countries.find((x: any) => x.id === g.id);
        let [x, y] = path.centroid(c);
        if (g.id === '840') { x += 40; y += 20; }
        if (g.id === '826') { y -= 50; }
        if (g.id === '372') { x -= 90; y += 10; }
        const s = spring({frame: frame - g0 - i * 10, fps: FPS, config: {damping: 12}});
        return (
          <div key={g.id} style={{position: 'absolute', left: x - 70, top: y - 30, width: 140, textAlign: 'center', transform: `scale(${s})`}}>
            <span style={{background: C.white, border: `3px solid ${C.green}`, color: C.ink, fontFamily: FONT_TITLE, fontSize: 30, padding: '4px 14px', borderRadius: 12}}>{g.label}</span>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 80, top: 80}}>
        <Pop at={f(15.91 - 8.43)} from="left"><Chip color={C.green} icon={<CheckCircle size={44} weight="fill" />}>真正開放的國家：其實不多</Chip></Pop>
      </div>
      <div style={{position: 'absolute', left: 80, top: 860, opacity: out, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: C.muted, display: 'flex', gap: 24}}>
        <span><span style={{color: C.green}}>●</span> 可合法下注選舉（舉例）</span>
        <span><span style={{color: C.coral}}>●</span> 台灣</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- scene 3: paper + highlighter ----------
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const o = f(17.24);
  const vsOut = interpolate(frame, [f(20.0) - o, f(20.4) - o], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const win = useSpring(f(18.61) - o);
  const paperIn = useSpring(f(20.15) - o, {damping: 16, stiffness: 90});
  const hl = interpolate(frame, [f(21.9) - o, f(22.8) - o], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  const push = interpolate(frame, [f(20.15) - o, f(27.2) - o], [1, 1.12], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      {/* VS */}
      <AbsoluteFill style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 120, opacity: vsOut}}>
        <Pop at={f(17.64) - o} from="left">
          <div style={{transform: `scale(${1 + win * 0.15})`, textAlign: 'center'}}>
            <Card style={{width: 380, height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: C.blue}}>
              <Target size={190} weight="duotone" color={C.white} />
              <div style={{fontFamily: FONT_TITLE, fontSize: 64, color: C.white}}>賭盤</div>
            </Card>
          </div>
        </Pop>
        <Pop at={f(17.64) - o + 6} from="scale"><div style={{fontFamily: FONT_TITLE, fontSize: 90, color: C.ink}}>比</div></Pop>
        <Pop at={f(17.64) - o + 10} from="right">
          <div style={{transform: `scale(${1 - win * 0.1})`, opacity: 1 - win * 0.4}}>
            <Card style={{width: 380, height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <ChartBar size={190} weight="duotone" color={C.ink} />
              <div style={{fontFamily: FONT_TITLE, fontSize: 64, color: C.ink}}>民調</div>
            </Card>
          </div>
        </Pop>
      </AbsoluteFill>
      {/* paper */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `scale(${push})`}}>
        <div style={{transform: `translateY(${(1 - paperIn) * 900}px) rotate(${-3 + paperIn * 1}deg)`}}>
          <div style={{width: 980, height: 760, background: C.white, borderRadius: 8, boxShadow: '0 30px 60px rgba(31,42,68,0.25)', padding: '60px 80px', fontFamily: 'Georgia, serif', color: '#222'}}>
            <div style={{fontSize: 24, color: '#666', borderBottom: '2px solid #ddd', paddingBottom: 14}}>Journal of Economic Perspectives — Volume 18, Number 2 — Spring 2004</div>
            <div style={{fontSize: 56, fontWeight: 700, marginTop: 50, lineHeight: 1.25, position: 'relative', display: 'inline-block'}}>
              <span style={{position: 'absolute', left: -10, top: 8, height: '88%', width: `${hl * 104}%`, background: C.yellow, opacity: 0.75, borderRadius: 6, zIndex: 0}} />
              <span style={{position: 'relative'}}>Historical Presidential Betting Markets</span>
            </div>
            <div style={{fontSize: 30, marginTop: 30, fontStyle: 'italic'}}>Paul W. Rhode and Koleman S. Strumpf</div>
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{height: 16, background: '#E7E7E7', borderRadius: 8, marginTop: i ? 22 : 50, width: `${[100, 96, 99, 92, 100, 97, 88, 60][i]}%`}} />
            ))}
          </div>
        </div>
      </AbsoluteFill>
      {/* sticker */}
      <div style={{position: 'absolute', right: 150, bottom: 210}}>
        <Pop at={f(24.79) - o} from="scale">
          <div style={{transform: 'rotate(6deg)', background: C.green, color: C.white, fontFamily: FONT_TITLE, fontSize: 56, padding: '26px 40px', borderRadius: 24, border: `4px solid ${C.ink}`, boxShadow: `8px 8px 0 ${C.ink}`, display: 'flex', alignItems: 'center', gap: 14}}>
            <CheckCircle size={64} weight="fill" />預測相當準確
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

// ---------- scene 4: icon array ----------
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const o = f(27.2);
  const start = f(29.43) - o;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 90}}>
        <Pop at={f(27.6) - o} from="left"><Chip color={C.purple} icon={<Newspaper size={44} weight="fill" />}>英國民調・2025</Chip></Pop>
      </div>
      <div style={{position: 'absolute', left: 140, top: 250, display: 'grid', gridTemplateColumns: 'repeat(4, 150px)', gap: 20}}>
        {[...Array(12)].map((_, i) => {
          const s = spring({frame: frame - (f(27.8) - o) - i * 2, fps: FPS, config: {damping: 12}});
          const on = frame >= start + i * 4 && i < 8;
          const b = spring({frame: frame - start - i * 4, fps: FPS, config: {damping: 8}});
          return (
            <div key={i} style={{transform: `scale(${s * (on ? 1 + 0.15 * Math.max(0, 1 - Math.abs(b - 1) * 3) : 1)})`}}>
              <User size={150} weight="fill" color={on ? C.coral : '#D9D2C3'} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 1000, top: 280}}>
        <Pop at={start} from="scale">
          <div style={{fontFamily: FONT_TITLE, fontSize: 300, color: C.coral, lineHeight: 1}}>2/3</div>
        </Pop>
        <Pop at={f(30.96) - o}>
          <div style={{fontFamily: FONT_TITLE, fontSize: 64, color: C.ink, marginTop: 20}}>的選民<span style={{background: `linear-gradient(transparent 55%, ${C.yellow} 55%)`}}>不認同</span></div>
          <div style={{fontFamily: FONT_TITLE, fontSize: 64, color: C.ink}}>候選人押注選舉</div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

// ---------- scene 5: scale ----------
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const o = f(33.2);
  const inS = useSpring(0);
  const tilt = Math.sin((frame - 10) / 14) * 9 * Math.min(1, frame / 30);
  const rad = (tilt * Math.PI) / 180;
  const L = 330;
  const pan = (side: number, color: string, label: string) => {
    const x = 960 + side * L * Math.cos(rad);
    const y = 400 + side * L * Math.sin(rad);
    return (
      <g key={label}>
        <line x1={x} y1={y} x2={x - 110} y2={y + 170} stroke={C.ink} strokeWidth={6} />
        <line x1={x} y1={y} x2={x + 110} y2={y + 170} stroke={C.ink} strokeWidth={6} />
        <path d={`M${x - 160},${y + 170} L${x + 160},${y + 170} L${x + 115},${y + 260} L${x - 115},${y + 260} Z`} fill={color} stroke={C.ink} strokeWidth={6} />
        <text x={x} y={y + 238} textAnchor="middle" fontFamily={FONT_TITLE} fontSize={58} fill={C.white}>{label}</text>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{opacity: inS, transform: `scale(${0.85 + 0.15 * inS})`}}>
      <svg width={1920} height={1080}>
        <polygon points="960,400 900,800 1020,800" fill={C.ink} />
        <rect x={820} y={790} width={280} height={30} rx={15} fill={C.ink} />
        <line x1={960 - L * Math.cos(rad)} y1={400 - L * Math.sin(rad)} x2={960 + L * Math.cos(rad)} y2={400 + L * Math.sin(rad)} stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
        <circle cx={960} cy={400} r={22} fill={C.yellow} stroke={C.ink} strokeWidth={6} />
        {pan(-1, C.blue, '資訊')}
        {pan(1, C.purple, '公正')}
      </svg>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 110}}>
        <Pop at={f(34.27) - o}><div style={{fontFamily: FONT_TITLE, fontSize: 80, color: C.ink}}>一場取捨</div></Pop>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- main ----------
const SCENES = [
  {from: 0, to: 8.43, C: Scene1},
  {from: 8.43, to: 17.24, C: Scene2},
  {from: 17.24, to: 27.2, C: Scene3},
  {from: 27.2, to: 33.2, C: Scene4},
  {from: 33.2, to: 38, C: Scene5},
];
const WIPES = [C.blue, C.green, C.purple, C.yellow];

export const Demo: React.FC = () => {
  const [handle] = useState(() => delayRender('font'));
  useEffect(() => {
    const ff = new FontFace('Huninn', `url(${staticFile('huninn.ttf')})`);
    ff.load().then((x) => { (document.fonts as any).add(x); return document.fonts.ready; }).then(() => continueRender(handle));
  }, [handle]);
  return (
    <AbsoluteFill>
      <Background />
      {SCENES.map((s, i) => (
        <Sequence key={i} from={f(s.from)} durationInFrames={f(s.to - s.from)}>
          <s.C />
        </Sequence>
      ))}
      {SCENES.slice(1).map((s, i) => <Wipe key={i} at={f(s.from)} color={WIPES[i]} />)}
      <Subtitles />
      <Audio src={staticFile('vo.wav')} />
    </AbsoluteFill>
  );
};
