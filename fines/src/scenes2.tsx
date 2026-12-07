import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {geoMercator, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import world from 'world-atlas/countries-50m.json';
import {C, col, FT, FB, FPS, Icon, Pop, Chip, Card, CountUp, useAppear} from './ui';
import type {SP} from './scenes';

const Big: React.FC<{size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({size = 80, color = C.ink, children, style}) => (
  <div style={{fontFamily: FT, fontSize: size, color, lineHeight: 1.2, ...style}}>{children}</div>
);
const Small: React.FC<{size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({size = 32, color = '#5B6378', children, style}) => (
  <div style={{fontFamily: FB, fontWeight: 700, fontSize: size, color, lineHeight: 1.35, ...style}}>{children}</div>
);

// ---------- 罰單 ----------
export const Ticket: React.FC<SP> = ({sc, k}) => {
  const frame = useCurrentFrame();
  const at = k(sc.at, 1.5);
  const inS = useAppear(0.1, {damping: 15, stiffness: 90});
  const shake = frame > at * FPS && frame < (at + 0.5) * FPS ? Math.sin(frame * 2.2) * 6 : 0;
  const rows: any[] = sc.rows || [];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 110, paddingTop: 70}}>
      <div style={{transform: `translateY(${(1 - inS) * 700}px) rotate(${-2.5 + shake * 0.3}deg)`}}>
        <div style={{width: 1000, background: C.white, border: `6px solid ${C.ink}`, borderRadius: 28, boxShadow: `14px 14px 0 ${C.coral}`, overflow: 'hidden'}}>
          <div style={{background: C.ink, color: C.white, padding: '22px 40px', display: 'flex', alignItems: 'center', gap: 18}}>
            <Icon name="Receipt" size={56} color={C.yellow} weight="fill" />
            <span style={{fontFamily: FT, fontSize: 50}}>{sc.title}</span>
          </div>
          <div style={{padding: '28px 48px 36px'}}>
            <Pop at={0.4} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 14}}><Icon name={sc.icon || 'Car'} size={52} color={C.blue} /><Small size={40} color={C.ink}>{sc.who}</Small></div></Pop>
            <div style={{display: 'flex', gap: 24, marginTop: 24}}>
              {rows.map((r, i) => (
                <Pop key={i} at={k(r.at, 0.7 + i * 0.5)} from="up">
                  <div style={{background: r.hot ? C.coral : '#F3EEE3', color: r.hot ? C.white : C.ink, borderRadius: 18, padding: '12px 26px', minWidth: 220}}>
                    <Small size={28} color={r.hot ? 'rgba(255,255,255,0.85)' : '#7A8094'}>{r.k}</Small>
                    <div style={{fontFamily: FT, fontSize: 52}}>{r.v}</div>
                  </div>
                </Pop>
              ))}
            </div>
            <div style={{borderTop: '4px dashed #D9D2C3', marginTop: 30, paddingTop: 22, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
              <Small size={36} color="#7A8094">罰金</Small>
              <Pop at={at - 0.2} from="scale">
                <span style={{fontFamily: FT, fontSize: 150, color: C.coral, fontVariantNumeric: 'tabular-nums', transform: `translateX(${shake}px)`, display: 'inline-block'}}>
                  {sc.currency}<CountUp to={sc.amount} at={at} dur={1.4} />
                </span>
              </Pop>
            </div>
          </div>
        </div>
      </div>
      {sc.stamp && (
        <div style={{position: 'absolute', right: 150, top: 200}}>
          <Pop at={k(sc.stampAt, at + 1.4) + 0.8} from="scale">
            <div style={{transform: 'rotate(8deg)', border: `6px solid ${C.coral}`, color: C.coral, background: 'rgba(255,255,255,0.85)', fontFamily: FT, fontSize: 50, padding: '8px 28px', borderRadius: 16}}>{sc.stamp}</div>
          </Pop>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 公式 ----------
export const Formula: React.FC<SP> = ({sc, k}) => {
  const terms: any[] = sc.terms;
  const nBox = terms.filter((t) => !t.op).length;
  const w = nBox >= 3 ? 400 : 480;
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 170}}>
      <Pop at={0.1}><Big size={64}>{sc.title}</Big></Pop>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 80}}>
        {terms.map((t, i) => {
          const at = k(t.at, 0.5 + i * 0.6) + (t.op ? -0.1 : 0.1);
          if (t.op) return <Pop key={i} at={at} from="scale"><Big size={110} color={C.ink}>{t.op}</Big></Pop>;
          const c = col(t.color);
          return (
            <Pop key={i} at={at} from="up">
              <Card style={{width: t.hot ? 300 : w, height: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 20, background: t.hot ? c : C.white}} color={t.hot ? 'ink' : t.color}>
                <Icon name={t.icon} size={110} color={t.hot ? C.white : c} />
                <Big size={t.text.length > 7 ? 46 : 58} color={t.hot ? C.white : C.ink} style={{textAlign: 'center', whiteSpace: 'nowrap'}}>{t.text}</Big>
                {t.sub && <Small size={32} color={t.hot ? C.white : c} style={{textAlign: 'center'}}>{t.sub}</Small>}
              </Card>
            </Pop>
          );
        })}
      </div>
      {sc.after && <Pop at={k(sc.after.at, 5)} style={{marginTop: 56}}><Chip color="coral" icon="Info" size={42}>{sc.after.text}</Chip></Pop>}
    </AbsoluteFill>
  );
};

// ---------- 歐洲地圖 ----------
const countries: any = (feature(world as any, (world as any).objects.countries) as any).features;
const bbox = {type: 'Feature', geometry: {type: 'Polygon', coordinates: [[[-10, 36], [-10, 70], [32, 70], [32, 36], [-10, 36]]]}} as any;
const proj = geoMercator().fitExtent([[540, 175], [1840, 870]], bbox);
const epath = geoPath(proj);
export const EuropeMap: React.FC<SP> = ({sc, k}) => {
  const frame = useCurrentFrame();
  const items: any[] = [];
  (sc.groups || []).forEach((g: any) => g.items.forEach((it: any, i: number) => items.push({...it, color: g.color, idx: items.length})));
  const fill = (id: string) => {
    const it = items.find((x) => x.id === id);
    if (!it) return '#E9E2D3';
    const at = k(it.at, 0.5 + it.idx * 0.3) + (it.idx % 4) * 0.12;
    return frame >= at * FPS ? col(it.color) : '#E9E2D3';
  };
  const zoom = interpolate(frame, [0, 20 * FPS], [1, 1.04]);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{transform: `scale(${zoom})`}}>
        <defs><clipPath id="eu"><rect x={520} y={160} width={1340} height={730} rx={40} /></clipPath></defs>
        <rect x={520} y={160} width={1340} height={730} rx={40} fill="#DDEBFA" />
        <g clipPath="url(#eu)">
          {countries.map((c: any, i: number) => <path key={i} d={epath(c) ?? ''} fill={fill(c.id)} stroke={C.white} strokeWidth={1.5} />)}
        </g>
        <rect x={520} y={160} width={1340} height={730} rx={40} fill="none" stroke={C.ink} strokeWidth={6} />
      </svg>
      {items.map((it) => {
        const [x, y] = proj(it.ll) as [number, number];
        const s = useAppear(k(it.at, 0.5 + it.idx * 0.3) + (it.idx % 4) * 0.12);
        return (
          <div key={it.id} style={{position: 'absolute', left: x - 90, top: y - 22, width: 180, textAlign: 'center', transform: `scale(${s * zoom})`}}>
            <span style={{background: C.white, border: `4px solid ${col(it.color)}`, color: C.ink, fontFamily: FT, fontSize: 26, padding: '2px 10px', borderRadius: 12, whiteSpace: 'nowrap'}}>{it.label}</span>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 80, top: 190, width: 400, display: 'flex', flexDirection: 'column', gap: 26}}>
        <Pop at={0.1} from="left"><Chip color="green" icon="CalendarCheck" size={34}>{sc.legend}</Chip></Pop>
        <Pop at={k(sc.noteAt, 6)} from="left"><Card style={{padding: '24px 28px'}} color="green"><Big size={52} color={C.green}>約一半</Big><Small size={32} color={C.ink}>的歐洲國家有某種按日計算的罰金</Small></Card></Pop>
      </div>
    </AbsoluteFill>
  );
};
