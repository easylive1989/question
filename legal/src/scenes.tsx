import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import {geoNaturalEarth1, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import world from 'world-atlas/countries-110m.json';
import {C, col, FT, FB, FPS, Icon, Pop, Chip, Card, Marker, CountUp, useAppear} from './ui';
import {Ticket, Formula, EuropeMap} from './scenes2';

export type SP = {sc: any; k: (kw?: string, def?: number) => number; dur: number};

const Center: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 120, paddingTop: 60, ...style}}>{children}</AbsoluteFill>
);
const Big: React.FC<{size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({size = 80, color = C.ink, children, style}) => (
  <div style={{fontFamily: FT, fontSize: size, color, lineHeight: 1.2, ...style}}>{children}</div>
);
const Small: React.FC<{size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({size = 32, color = '#5B6378', children, style}) => (
  <div style={{fontFamily: FB, fontWeight: 700, fontSize: size, color, lineHeight: 1.35, ...style}}>{children}</div>
);

// ---------- 大數字 ----------
export const BigNum: React.FC<SP> = ({sc, k}) => {
  const at = k(sc.at, 0.8);
  const frame = useCurrentFrame();
  const chart = interpolate(frame, [0.3 * FPS, 2.5 * FPS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pts = [[0, 120], [60, 100], [120, 110], [180, 70], [240, 80], [300, 30], [360, 40]];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  const c = col(sc.color);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 150}}>
        <Pop at={0.1}><Chip color={sc.kickerColor || sc.color} icon={sc.kickerIcon}>{sc.kicker}</Chip></Pop>
      </AbsoluteFill>
      <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 90, paddingBottom: 60}}>
        {sc.phone && (
          <Pop at={0.2} from="scale">
            <Card style={{width: 360, height: 470, padding: 22, borderRadius: 48}} color={sc.color}>
              <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: FT, fontSize: 30, color: C.ink}}><Icon name="DeviceMobile" size={40} color={c} />預測市場</div>
              <div style={{display: 'flex', gap: 12, marginTop: 24}}>
                <div style={{flex: 1, background: C.blue, color: C.white, borderRadius: 16, padding: '12px 0', textAlign: 'center', fontFamily: FT, fontSize: 28}}>是 58¢</div>
                <div style={{flex: 1, background: C.coral, color: C.white, borderRadius: 16, padding: '12px 0', textAlign: 'center', fontFamily: FT, fontSize: 28}}>否 42¢</div>
              </div>
              <svg width={320} height={160} style={{marginTop: 30}}>
                <path d={d} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - chart} transform="scale(0.88)" />
              </svg>
            </Card>
          </Pop>
        )}
        <div>
          <Pop at={at - 0.2}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
              {sc.prefix && <span style={{fontFamily: FT, fontSize: 150, color: c}}>{sc.prefix}</span>}
              <span style={{fontFamily: FT, fontSize: 270, color: c, fontVariantNumeric: 'tabular-nums', lineHeight: 1.05}}><CountUp to={sc.value} at={at} /></span>
              <span style={{fontFamily: FT, fontSize: 120, color: c}}>{sc.unit}</span>
              {sc.suffix && <span style={{fontFamily: FT, fontSize: 70, color: C.ink}}>{sc.suffix}</span>}
            </div>
          </Pop>
          <Pop at={at + 0.6}><Small size={38} color={C.ink} style={{maxWidth: 900}}>{sc.label}</Small></Pop>
          {sc.tag && <Pop at={k(sc.tagAt, at + 2)} from="scale" style={{marginTop: 24}}><span style={{display: 'inline-block', transform: 'rotate(-4deg)', border: `5px solid ${C.coral}`, color: C.coral, fontFamily: FT, fontSize: 48, padding: '6px 26px', borderRadius: 14}}>{sc.tag}</span></Pop>}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 真實畫面 ----------
export const Broll: React.FC<SP> = ({sc, k, dur}) => {
  const frame = useCurrentFrame();
  const clipDur = 4.2;
  const rate = Math.max(0.45, Math.min(1, clipDur / Math.max(1, dur)));
  const zoom = interpolate(frame, [0, dur * FPS], [1.04, 1.16]);
  const enter = spring({frame, fps: FPS, config: {damping: 16}});
  const hasCard = !!sc.card;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 150, width: 1620, height: 740, borderRadius: 36, overflow: 'hidden', border: `8px solid ${C.white}`,
        boxShadow: '0 24px 60px rgba(31,42,68,0.25)', transform: `rotate(${-1 + enter}deg) scale(${0.92 + 0.08 * enter})`}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`}}>
          <Img src={staticFile(`still/${sc.clip}.jpg`)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover'}} />
          <OffthreadVideo src={staticFile(`broll/${sc.clip}.mp4`)} playbackRate={rate} muted style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        <div style={{position: 'absolute', right: 20, top: 18, background: 'rgba(31,42,68,0.55)', color: C.white, fontFamily: FB, fontWeight: 700, fontSize: 22, padding: '4px 14px', borderRadius: 999}}>示意畫面・Mixkit</div>
      </div>
      <div style={{position: 'absolute', left: 110, top: 190, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start'}}>
        {(sc.chips || []).map((c: any, i: number) => (
          <Pop key={i} at={k(c.at, 0.3 + i)} from="left"><Chip color={c.color || 'ink'} icon={c.icon} light={!c.color} size={40}>{c.text}</Chip></Pop>
        ))}
      </div>
      {hasCard && (
        <div style={{position: 'absolute', right: 110, bottom: 200}}>
          <Pop at={k(sc.card.at, 1)} from="right">
            <Card style={{padding: '30px 42px', minWidth: 560}} color={sc.card.color}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}><Icon name={sc.card.icon} size={56} color={col(sc.card.color)} /><Big size={48} color={col(sc.card.color)}>{sc.card.title}</Big></div>
              {sc.card.lines.map((l: string, i: number) => <Small key={i} size={38} color={C.ink} style={{marginTop: 10}}>{l}</Small>)}
            </Card>
          </Pop>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 對比 ----------
const VsCard: React.FC<{d: any; at: number; dim?: boolean; win?: number}> = ({d, at, dim, win = 0}) => {
  const c = d.color === 'ink' ? C.ink : col(d.color);
  const filled = d.color !== 'muted';
  return (
    <Pop at={at} from="scale">
      <div style={{transform: `scale(${1 + win * 0.08})`, opacity: dim ? 0.55 : 1}}>
        <Card style={{width: 620, height: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, background: filled ? c : C.white, padding: 30}} color={filled ? 'ink' : 'muted'}>
          <Icon name={d.icon} size={150} color={filled ? C.white : C.muted} />
          <Big size={d.title.length > 6 ? 72 : 96} color={filled ? C.white : C.ink} style={{textAlign: 'center'}}>{d.title}</Big>
          <Small size={34} color={filled ? 'rgba(255,255,255,0.9)' : '#5B6378'} style={{textAlign: 'center'}}>{d.sub}</Small>
        </Card>
      </div>
    </Pop>
  );
};
export const Vs: React.FC<SP> = ({sc, k}) => {
  const ra = k(sc.rightAt, 0.8);
  const win = sc.winner ? useAppear(k(sc.winAt, 2)) : 0;
  return (
    <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 70, paddingBottom: 60}}>
      <VsCard d={sc.left} at={0.15} win={sc.winner === 'left' ? win : 0} dim={sc.winner === 'right' && win > 0.5} />
      <Pop at={Math.min(ra, 0.5)} from="scale"><Big size={90}>{sc.mid ?? 'vs'}</Big></Pop>
      <VsCard d={sc.right} at={ra} win={sc.winner === 'right' ? win : 0} dim={sc.winner === 'left' && win > 0.5} />
    </AbsoluteFill>
  );
};

// ---------- 標題 / 問題 ----------
export const Title: React.FC<SP> = ({sc, k}) => {
  const parts = sc.title2.split(sc.highlight);
  return (
    <Center>
      <Pop at={0.1}><Chip color="purple" icon={sc.icon}>{sc.kicker}</Chip></Pop>
      <Pop at={0.4}><Big size={100} style={{marginTop: 40}}>{sc.title}</Big></Pop>
      <Pop at={1.6}><Big size={100}>{parts[0]}<Marker at={2.6} color={C.coral + '88'}>{sc.highlight}</Marker>{parts[1]}</Big></Pop>
    </Center>
  );
};

// ---------- 主軸：球賽 vs 選舉 ----------
export const Thesis: React.FC<SP> = ({sc, k}) => {
  const la = k(sc.leftAt, 0.2), ra = k(sc.rightAt, 3);
  const v = sc.variant;
  const Row: React.FC<{who: string; whoIcon: string; target: string; targetIcon: string; ok: boolean; color: string; at: number}> = ({who, whoIcon, target, targetIcon, ok, color, at}) => {
    const frame = useCurrentFrame();
    const p = interpolate(frame, [(at + 0.6) * FPS, (at + 1.4) * FPS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
        <div style={{textAlign: 'center', width: 230}}><Icon name={whoIcon} size={120} color={col(color)} weight="fill" /><Small size={32} color={C.ink}>{who}</Small></div>
        <svg width={200} height={60}><line x1={10} y1={30} x2={10 + 170 * p} y2={30} stroke={col(color)} strokeWidth={10} strokeLinecap="round" strokeDasharray={ok ? '0' : '18 16'} />{p > 0.95 && <polygon points="180,10 200,30 180,50" fill={col(color)} />}</svg>
        <div style={{textAlign: 'center', width: 190}}><Icon name={targetIcon} size={120} color={C.ink} /><Small size={32} color={C.ink}>{target}</Small></div>
        <Pop at={at + 1.4} from="scale"><Icon name={ok ? 'CheckCircle' : 'XCircle'} size={90} color={ok ? C.coral : C.muted} weight="fill" /></Pop>
      </div>
    );
  };
  const title = v === 'callback' ? '就像讓球員賭自己的比賽' : v === 'final' ? '選舉和球賽的根本差別' : '關鍵差別';
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 150}}>
      <Pop at={0.1}><Chip color="yellow" icon="Key">{title}</Chip></Pop>
      <div style={{display: 'flex', gap: 60, marginTop: 60}}>
        <Pop at={la}>
          <Card style={{padding: '36px 40px', opacity: v === 'callback' ? 0.6 : 1}}>
            <Big size={54} style={{marginBottom: 20}}><Icon name="SoccerBall" size={56} /> 賭球賽</Big>
            <Row who="下注的人" whoIcon="User" target="比賽結果" targetIcon="Trophy" ok={false} color="muted" at={la} />
            <Small size={30} style={{marginTop: 18}}>通常下不了場、影響不了結果</Small>
          </Card>
        </Pop>
        <Pop at={ra}>
          <Card style={{padding: '36px 40px'}} color="coral">
            <Big size={54} style={{marginBottom: 20}}><Icon name="Archive" size={56} color={C.coral} /> 賭選舉</Big>
            <Row who="候選人・幕僚" whoIcon="UserCircleGear" target="選舉結果" targetIcon="CheckSquare" ok={true} color="coral" at={ra} />
            <Small size={30} color={C.coral} style={{marginTop: 18}}>下注的人，可能就是能影響結果的人</Small>
          </Card>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 路線圖 ----------
export const Roadmap: React.FC<SP> = ({sc, k}) => {
  const c = col(sc.color || 'blue');
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 150}}>
      <Pop at={0.1}><Big size={70}>{sc.title || '這支影片會看四件事'}</Big></Pop>
      <div style={{display: 'flex', gap: 36, marginTop: 70}}>
        {sc.items.map((it: any, i: number) => (
          <Pop key={i} at={k(it.at, 0.5 + i * 0.6)} from="up">
            <Card style={{width: sc.items.length > 3 ? 360 : 440, height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, padding: 20}} color={sc.color || 'blue'}>
              <div style={{width: 76, height: 76, borderRadius: 38, background: c, color: C.white, fontFamily: FT, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
              <Icon name={it.icon} size={110} color={c} />
              <Big size={42} style={{textAlign: 'center'}}>{it.text}</Big>
            </Card>
          </Pop>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 時間軸 ----------
export const Timeline: React.FC<SP> = ({sc, k}) => {
  const frame = useCurrentFrame();
  const n = sc.events.length;
  const lineP = interpolate(frame, [0.1 * FPS, 1.2 * FPS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const W = 1500, x0 = 210;
  return (
    <AbsoluteFill>
      {sc.title && <AbsoluteFill style={{alignItems: 'center', paddingTop: 160}}><Pop at={0.1}><Chip color="purple" icon={sc.icon}>{sc.title}</Chip></Pop></AbsoluteFill>}
      <div style={{position: 'absolute', left: x0, top: 520, width: W * lineP, height: 10, background: C.ink, borderRadius: 5}} />
      {sc.events.map((e: any, i: number) => {
        const x = x0 + (n === 1 ? W / 2 : (W * (i + 0.5)) / n);
        const at = k(e.at, 0.4 + i * 1.2);
        const s = useAppear(at);
        const c = e.hot ? C.coral : C.blue;
        return (
          <div key={i} style={{position: 'absolute', left: x - Math.min(220, W / n / 2 - 12), top: 300, width: Math.min(440, W / n - 24), textAlign: 'center', opacity: Math.min(1, s * 1.5)}}>
            <Big size={72} color={c} style={{transform: `translateY(${(1 - s) * 40}px)`}}>{e.date}</Big>
            <div style={{width: 46, height: 46, borderRadius: 23, background: c, border: `8px solid ${C.white}`, boxShadow: `0 0 0 5px ${C.ink}`, margin: '46px auto 0', transform: `scale(${s})`}} />
            <Card style={{marginTop: 50, padding: '22px 26px', transform: `translateY(${(1 - s) * 60}px)`}} color={e.hot ? 'coral' : 'ink'}>
              {e.hot && sc.icon && <div><Icon name={sc.icon} size={60} color={C.coral} /></div>}
              <Small size={34} color={C.ink}>{e.text}</Small>
            </Card>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 論文 ----------
export const Paper: React.FC<SP> = ({sc, k, dur}) => {
  const frame = useCurrentFrame();
  const inS = useAppear(0, {damping: 16, stiffness: 90});
  const hlAt = k(sc.hlAt, 1.2);
  const hl = interpolate(frame, [hlAt * FPS, (hlAt + 0.8) * FPS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  const push = interpolate(frame, [0, dur * FPS], [1, 1.08]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 90, transform: `scale(${push})`}}>
        <div style={{transform: `translateY(${(1 - inS) * 900}px) rotate(${-3 + inS}deg)`}}>
          <div style={{width: 1060, height: 700, background: C.paper, borderRadius: 10, boxShadow: '0 30px 60px rgba(31,42,68,0.25)', padding: '56px 80px', fontFamily: 'Georgia, "Times New Roman", serif', color: '#222'}}>
            <div style={{fontSize: 26, color: '#666', borderBottom: '2px solid #ddd', paddingBottom: 14, display: 'flex', justifyContent: 'space-between'}}><span>{sc.journal}</span><span>{sc.year}</span></div>
            <div style={{fontSize: sc.title.length > 50 ? 50 : 58, fontWeight: 700, marginTop: 46, lineHeight: 1.28, position: 'relative'}}>
              <span style={{backgroundImage: `linear-gradient(${C.yellow}cc, ${C.yellow}cc)`, backgroundSize: `${hl * 100}% 100%`, backgroundRepeat: 'no-repeat', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', padding: '0 6px'}}>{sc.title}</span>
            </div>
            <div style={{fontSize: 32, marginTop: 30, fontStyle: 'italic'}}>{sc.authors}</div>
            {[...Array(6)].map((_, i) => <div key={i} style={{height: 16, background: '#E9E6DF', borderRadius: 8, marginTop: i ? 22 : 46, width: `${[100, 96, 99, 92, 97, 60][i]}%`}} />)}
          </div>
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 70, top: 160}}><Pop at={0.3} from="left"><Chip color="ink" icon="FileText" light size={34}>{sc.chip || '論文'}・{sc.year}</Chip></Pop></div>
      <div style={{position: 'absolute', right: 120, bottom: 190}}>
        <Pop at={k(sc.stickerAt, 3)} from="scale">
          <div style={{transform: 'rotate(5deg)', background: col(sc.stickerColor), color: sc.stickerColor === 'yellow' ? C.ink : C.white, fontFamily: FT, fontSize: 56, padding: '24px 40px', borderRadius: 24, border: `5px solid ${C.ink}`, boxShadow: `8px 8px 0 ${C.ink}`}}>{sc.sticker}</div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 流程 ----------
export const Flow: React.FC<SP> = ({sc, k}) => {
  const n = sc.steps.length;
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 160}}>
      <Pop at={0.1}><Big size={64}>{sc.title}</Big></Pop>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 70}}>
        {sc.steps.map((st: any, i: number) => {
          const at = k(st.at, 0.5 + i);
          const c = st.hot ? 'coral' : 'blue';
          return (
            <React.Fragment key={i}>
              {i > 0 && !sc.plain && <Pop at={at - 0.2} from="left"><Icon name="ArrowRight" size={80} color={C.ink} weight="bold" /></Pop>}
              {i > 0 && sc.plain && <div style={{width: 30}} />}
              <Pop at={at} from="up">
                <Card style={{width: n > 3 ? 360 : 440, height: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, padding: 24, background: st.hot ? C.coral : C.white}} color={st.hot ? 'ink' : c}>
                  <Icon name={st.icon} size={120} color={st.hot ? C.white : col(c)} />
                  <Big size={44} color={st.hot ? C.white : C.ink} style={{textAlign: 'center'}}>{st.text}</Big>
                </Card>
              </Pop>
            </React.Fragment>
          );
        })}
      </div>
      {sc.after && <Pop at={k(sc.after.at, 5)} style={{marginTop: 56}}><Chip color="green" icon="Lightbulb" size={40}>{sc.after.text}</Chip></Pop>}
    </AbsoluteFill>
  );
};

// ---------- 引言 ----------
export const Quote: React.FC<SP> = ({sc}) => {
  const parts = sc.text.split(sc.highlight);
  return (
    <Center>
      <Pop at={0.1}><Chip color="blue" icon={sc.icon}>{sc.kicker}</Chip></Pop>
      <Pop at={0.4} style={{marginTop: 50}}>
        <Card style={{padding: '60px 80px', maxWidth: 1400, position: 'relative'}} color="blue">
          <div style={{position: 'absolute', left: 30, top: -30, fontFamily: 'Georgia, serif', fontSize: 200, color: C.blue, lineHeight: 1}}>“</div>
          <Big size={76} style={{textAlign: 'center'}}>{parts[0]}<Marker at={1.8} color={C.coral + '77'}>{sc.highlight}</Marker>{parts[1]}</Big>
        </Card>
      </Pop>
    </Center>
  );
};

// ---------- 小結 ----------
export const Takeaway: React.FC<SP> = ({sc, k}) => (
  <Center>
    <Pop at={0.1} from="scale"><div style={{width: 170, height: 170, borderRadius: 85, background: col(sc.color), display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 10px 0 ${C.ink}`}}><Icon name={sc.icon} size={100} color={C.white} weight="fill" /></div></Pop>
    <Pop at={0.4}><Big size={60} style={{marginTop: 40}}>{sc.text}</Big></Pop>
    <Pop at={0.9}><Big size={112} style={{marginTop: 10}}><Marker at={1.4}>{sc.big}</Marker></Big></Pop>
    {sc.sub && <Pop at={k(sc.subAt, 3)}><Small size={42} style={{marginTop: 30}}>{sc.sub}</Small></Pop>}
  </Center>
);

// ---------- 長條圖 ----------
export const Bars: React.FC<SP> = ({sc, k}) => {
  const frame = useCurrentFrame();
  const at = k(sc.at, 0.8);
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 170}}>
      <Pop at={0.1}><Big size={56} style={{maxWidth: 1600, textAlign: 'center'}}>{sc.title}</Big></Pop>
      <div style={{marginTop: 70, display: 'flex', flexDirection: 'column', gap: 40}}>
        {sc.items.map((it: any, i: number) => {
          const a = k(it.at, at + i * 0.5);
          const p = interpolate(frame, [a * FPS, (a + 1) * FPS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
          const w = (1100 * it.value) / sc.max;
          const c = col(it.color);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30}}>
              <Small size={42} color={C.ink} style={{width: 330, textAlign: 'right'}}>{it.label}</Small>
              <div style={{width: 1100, height: 90, background: '#F1EBDD', borderRadius: 20, position: 'relative'}}>
                <div style={{width: w * p, height: 90, background: c, borderRadius: 20}} />
                <div style={{position: 'absolute', left: w * p + 20, top: 8, fontFamily: FT, fontSize: 62, color: c === C.muted ? '#5B6378' : c, opacity: p}}>{it.display}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 規模比較 ----------
export const Scale: React.FC<SP> = ({sc, k}) => {
  const sa = k(sc.smallAt, 3);
  const frame = useCurrentFrame();
  const push = interpolate(frame, [(sa + 1) * FPS, (sa + 2.2) * FPS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 160, paddingBottom: 60}}>
      <Pop at={0.2} from="scale">
        <div style={{width: 560, height: 560, borderRadius: 280, background: C.blue, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: `6px solid ${C.ink}`}}>
          <Big size={64} color={C.white}>{sc.big.title}</Big><Big size={76} color={C.white}>{sc.big.sub}</Big><Small size={32} color="#E4ECFF" style={{marginTop: 10}}>大戶也推不動</Small>
        </div>
      </Pop>
      <Pop at={sa} from="scale">
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{width: 260, height: 260, borderRadius: 130, background: C.coral, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: `6px solid ${C.ink}`, transform: `translateX(${push * 30}px) rotate(${push * 12}deg)`}}>
            <Big size={40} color={C.white}>{sc.small.title}</Big><Big size={40} color={C.white}>{sc.small.sub}</Big>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 30, opacity: push}}><Icon name="HandPointing" size={70} color={C.ink} /><Small size={36} color={C.coral}>容易推動賠率</Small></div>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

// ---------- 數據卡 ----------
export const Stats: React.FC<SP> = ({sc, k}) => (
  <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 44, paddingBottom: 60}}>
    {sc.items.map((it: any, i: number) => (
      <Pop key={i} at={k(it.at, 0.3 + i) + (i > 0 && sc.items[i - 1].at === it.at ? 0.4 : 0)} from="up">
        <Card style={{width: 520, height: 430, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'center', borderTop: `18px solid ${col(it.color)}`}} color={it.color}>
          <div style={{fontFamily: FT, fontSize: it.big.length > 5 ? 84 : 120, whiteSpace: 'nowrap', color: col(it.color), lineHeight: 1.1}}>{it.big}{it.unit && <span style={{fontSize: 44, color: C.ink}}> {it.unit}</span>}</div>
          <Small size={36} color={C.ink} style={{marginTop: 22}}>{it.label}</Small>
        </Card>
      </Pop>
    ))}
  </AbsoluteFill>
);

// ---------- 圖示陣列 ----------
export const IconArray: React.FC<SP> = ({sc, k}) => {
  const frame = useCurrentFrame();
  const start = k(sc.at, 1.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 130, top: 160}}><Pop at={0.1} from="left"><Chip color="purple" icon="Newspaper">{sc.kicker}</Chip></Pop></div>
      {sc.stat && <div style={{position: 'absolute', left: 130, top: 290}}><Pop at={k(sc.stat.at, 0.4)} from="left"><Card style={{padding: '24px 36px'}} color="coral"><Big size={90} color={C.coral}>{sc.stat.big}</Big><Small size={34} color={C.ink}>{sc.stat.label}</Small></Card></Pop></div>}
      <div style={{position: 'absolute', left: 640, top: 250, display: 'grid', gridTemplateColumns: 'repeat(4, 140px)', gap: 18}}>
        {[...Array(sc.total)].map((_, i) => {
          const s = spring({frame: frame - Math.round((start - 0.8) * FPS) - i * 2, fps: FPS, config: {damping: 12}});
          const on = frame >= (start + i * 0.12) * FPS && i < sc.on;
          return <div key={i} style={{transform: `scale(${s})`}}><Icon name="User" size={140} color={on ? C.coral : '#D9D2C3'} weight="fill" /></div>;
        })}
      </div>
      <div style={{position: 'absolute', left: 1330, top: 300}}>
        <Pop at={start} from="scale"><div style={{fontFamily: FT, fontSize: 250, color: C.coral, lineHeight: 1}}>{sc.big}</div></Pop>
        <Pop at={start + 0.6}><Big size={56}>{sc.caption}</Big></Pop>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 地圖 ----------
const countries: any = (feature(world as any, (world as any).objects.countries) as any).features;
const projection = geoNaturalEarth1().fitExtent([[80, 150], [1840, 900]], {type: 'FeatureCollection', features: countries} as any);
const path = geoPath(projection);
const centroid = (id: string) => path.centroid(countries.find((c: any) => c.id === id));
const NUDGE: Record<string, [number, number]> = {'840': [60, 40], '392': [70, -20], '356': [0, 20], '076': [0, 0], '724': [-60, 30], '276': [30, -40], '826': [-30, -60], '372': [-110, 0], '528': [40, -50], '620': [-100, 10], '380': [50, 40], '158': [60, 0], '764': [-40, 40], '036': [0, 0]};
export const MapScene: React.FC<SP> = ({sc, k, dur}) => {
  const frame = useCurrentFrame();
  const greens: any[] = sc.green || [];
  const reds: any[] = sc.red || [];
  const keep: string[] = sc.keepGreen || [];
  let scale = 1, tx = 0, ty = 0;
  if (sc.focus) {
    const [cx, cy] = centroid(sc.focus);
    const z = spring({frame: frame - 6, fps: FPS, config: {damping: 22, stiffness: 50}});
    scale = 1 + 5 * z; tx = (960 - cx) * z; ty = (520 - cy) * z;
  }
  const fillFor = (id: string) => {
    const g = greens.findIndex((x) => x.id === id);
    if (g >= 0) return frame >= k(greens[g].at, 0.5 + g) * FPS ? C.green : '#E9E2D3';
    if (keep.includes(id)) return C.green + '99';
    const r = reds.findIndex((x) => x.id === id);
    if (r >= 0) return frame >= k(reds[r].at, 0.5 + r) * FPS ? C.coral : '#E9E2D3';
    return '#E9E2D3';
  };
  const pulse = 0.5 + 0.5 * Math.sin(frame / 5);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <g transform={`translate(960 520) scale(${scale}) translate(${-960 + tx} ${-520 + ty})`}>
          {countries.map((c: any, i: number) => <path key={i} d={path(c) ?? ''} fill={fillFor(c.id)} stroke={C.bg} strokeWidth={1.2 / scale} />)}
          {sc.focus && (() => { const [x, y] = centroid(sc.focus); return <circle cx={x} cy={y} r={(10 + pulse * 6) / scale * 4} fill="none" stroke={C.coral} strokeWidth={4 / scale} />; })()}
        </g>
      </svg>
      {!sc.focus && [...greens, ...reds].map((g: any, i: number) => {
        const [x, y] = centroid(g.id); const [nx, ny] = NUDGE[g.id] || [0, 0];
        const isG = greens.includes(g);
        const s = useAppear(k(g.at, 0.5 + i));
        return <div key={g.id} style={{position: 'absolute', left: x + nx - 90, top: y + ny - 28, width: 180, textAlign: 'center', transform: `scale(${s})`}}>
          <span style={{background: C.white, border: `4px solid ${isG ? C.green : C.coral}`, color: C.ink, fontFamily: FT, fontSize: 32, padding: '4px 16px', borderRadius: 14, whiteSpace: 'nowrap'}}>{g.label}</span></div>;
      })}
      {sc.focus && <div style={{position: 'absolute', left: 1120, top: 330}}><Pop at={1.4} from="right"><Card style={{padding: '30px 44px'}} color="coral"><Big size={64} color={C.coral}>{(sc.focusCard || ['台灣的選舉賭盤'])[0]}</Big><Big size={80}>{(sc.focusCard || ['', '一直在地下'])[1]}</Big></Card></Pop></div>}
      {sc.legend && <div style={{position: 'absolute', left: 80, top: 150, display: 'flex', gap: 20}}>
        <Pop at={0.1} from="left"><Chip color={sc.stage === 'red' ? 'coral' : 'green'} icon={sc.legendIcon || (sc.stage === 'red' ? 'Prohibit' : 'Certificate')} size={36}>{sc.legend}</Chip></Pop>
        {sc.stage === 'red' && !sc.legend2 && <Chip color="green" light size={30}>發牌照・監管</Chip>}
        {sc.legend2 && <Pop at={k(sc.legend2At, 0.6)} from="left"><Chip color="coral" icon="Anchor" size={36}>{sc.legend2}</Chip></Pop>}
      </div>}
      {sc.badge && <div style={{position: 'absolute', right: 100, bottom: 200}}><Pop at={k(sc.badge.at, 3)} from="scale"><Card style={{padding: '22px 34px'}} color="coral"><Big size={52} color={C.coral}>{sc.badge.text}</Big></Card></Pop></div>}
    </AbsoluteFill>
  );
};

// ---------- 天平 ----------
export const ScaleBeam: React.FC<SP> = ({sc, k}) => {
  const frame = useCurrentFrame();
  const ra = k(sc.rightAt, 3);
  const target = frame < ra * FPS ? -8 : 8;
  const tilt = interpolate(frame, [0, ra * FPS, (ra + 1) * FPS], [0, -8, 8], {extrapolateRight: 'clamp'}) + Math.sin(frame / 18) * 1.5 + 0 * target;
  const rad = (tilt * Math.PI) / 180, L = 360, cx = 960, cy = 360;
  const pan = (side: number, d: any) => {
    const x = cx + side * L * Math.cos(rad), y = cy + side * L * Math.sin(rad);
    return (<g key={side}>
      <line x1={x} y1={y} x2={x - 120} y2={y + 170} stroke={C.ink} strokeWidth={6} /><line x1={x} y1={y} x2={x + 120} y2={y + 170} stroke={C.ink} strokeWidth={6} />
      <path d={`M${x - 170},${y + 170} L${x + 170},${y + 170} L${x + 125},${y + 260} L${x - 125},${y + 260} Z`} fill={col(d.color)} stroke={C.ink} strokeWidth={6} />
      <text x={x} y={y + 238} textAnchor="middle" fontFamily={FT} fontSize={64} fill={C.white}>{d.title}</text></g>);
  };
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <polygon points={`${cx},${cy} ${cx - 60},${cy + 420} ${cx + 60},${cy + 420}`} fill={C.ink} />
        <rect x={cx - 150} y={cy + 410} width={300} height={30} rx={15} fill={C.ink} />
        <line x1={cx - L * Math.cos(rad)} y1={cy - L * Math.sin(rad)} x2={cx + L * Math.cos(rad)} y2={cy + L * Math.sin(rad)} stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={22} fill={C.yellow} stroke={C.ink} strokeWidth={6} />
        {pan(-1, sc.left)}{pan(1, sc.right)}
      </svg>
      <div style={{position: 'absolute', left: 60, top: 170, width: 420}}><Pop at={0.4} from="left"><Card style={{padding: '24px 28px'}} color="blue"><Small size={36} color={C.ink}>{sc.left.caption}</Small></Card></Pop></div>
      <div style={{position: 'absolute', right: 60, top: 170, width: 420}}><Pop at={ra} from="right"><Card style={{padding: '24px 28px'}} color="purple"><Small size={36} color={C.ink}>{sc.right.caption}</Small></Card></Pop></div>
    </AbsoluteFill>
  );
};

// ---------- 結尾 ----------
export const EndCard: React.FC<SP> = ({sc, dur}) => (
  <AbsoluteFill>
    {sc.clip && <AbsoluteFill style={{opacity: 0.25}}><OffthreadVideo src={staticFile(`broll/${sc.clip}.mp4`)} muted playbackRate={0.5} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill>}
    <AbsoluteFill style={{background: 'rgba(255,248,236,0.6)'}} />
    <Center>
      <Pop at={0.1}><Big size={120}>{sc.question}</Big></Pop>
      <div style={{display: 'flex', gap: 60, marginTop: 60}}>
        {sc.options.map((o: any, i: number) => (
          <Pop key={i} at={0.8 + i * 1.6} from="up"><Card style={{width: 620, padding: '40px 30px', display: 'flex', alignItems: 'center', gap: 24}} color={o.color}><Icon name={o.icon} size={100} color={col(o.color)} /><Big size={52}>{o.text}</Big></Card></Pop>
        ))}
      </div>
      <Pop at={5} style={{marginTop: 60}}><Chip color="ink" icon="ChatCircleDots" size={40}>留言告訴我・資料來源在說明欄</Chip></Pop>
    </Center>
  </AbsoluteFill>
);

export const SCENES: Record<string, React.FC<SP>> = {
  bignum: BigNum, broll: Broll, vs: Vs, title: Title, thesis: Thesis, roadmap: Roadmap, timeline: Timeline, paper: Paper,
  flow: Flow, quote: Quote, takeaway: Takeaway, bars: Bars, scale: Scale, stats: Stats, iconarray: IconArray, map: MapScene,
  scaleBeam: ScaleBeam, endcard: EndCard, ticket: Ticket, formula: Formula, europe: EuropeMap,
};
