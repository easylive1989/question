import React from 'react';
import {spring, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import * as P from '@phosphor-icons/react';

export const C: Record<string, string> = {
  bg: '#FFF8EC', ink: '#1F2A44', blue: '#2F6BFF', yellow: '#FFC531', green: '#22C59A',
  coral: '#FF6B5B', purple: '#8B6CFF', line: '#E6E1D6', muted: '#9AA0B2', white: '#FFFFFF', paper: '#FFFDF8',
};
export const col = (name?: string) => (name && C[name]) || name || C.blue;
export const FT = 'Huninn, "Noto Sans TC", sans-serif';
export const FB = '"Noto Sans TC", Huninn, sans-serif';
export const FPS = 30;

export const Icon: React.FC<{name?: string; size?: number; color?: string; weight?: any}> = ({name, size = 48, color = C.ink, weight = 'duotone'}) => {
  const Cmp = (name && (P as any)[name]) || P.Circle;
  return <Cmp size={size} color={color} weight={weight} />;
};

// 元素在時間點（相對場景開始的秒數）出現
export const useAppear = (atSec: number, cfg: any = {damping: 14, stiffness: 120, mass: 0.8}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - Math.round(atSec * fps), fps, config: cfg});
};

export const Pop: React.FC<{at: number; from?: 'up' | 'down' | 'left' | 'right' | 'scale'; style?: React.CSSProperties; children: React.ReactNode}> = ({at, from = 'up', style, children}) => {
  const s = useAppear(at);
  const d = (1 - s) * 70;
  const t = from === 'up' ? `translateY(${d}px)` : from === 'down' ? `translateY(${-d}px)` : from === 'left' ? `translateX(${-d * 2}px)` : from === 'right' ? `translateX(${d * 2}px)` : `scale(${0.3 + 0.7 * s})`;
  return <div style={{opacity: Math.min(1, s * 1.6), transform: t, ...style}}>{children}</div>;
};

export const Chip: React.FC<{color?: string; icon?: string; size?: number; children: React.ReactNode; light?: boolean}> = ({color = 'blue', icon, size = 38, children, light}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, background: light ? C.white : col(color), color: light ? C.ink : C.white,
    border: light ? `4px solid ${col(color)}` : 'none', padding: `${size * 0.32}px ${size * 0.75}px`, borderRadius: 999, fontFamily: FT, fontSize: size,
    boxShadow: '0 8px 0 rgba(31,42,68,0.12)', whiteSpace: 'nowrap'}}>
    {icon && <Icon name={icon} size={size * 1.15} color={light ? col(color) : C.white} weight="fill" />}{children}
  </div>
);

export const Card: React.FC<{children: React.ReactNode; style?: React.CSSProperties; color?: string}> = ({children, style, color}) => (
  <div style={{background: C.white, borderRadius: 32, border: `5px solid ${C.ink}`, boxShadow: `12px 12px 0 ${color ? col(color) : C.ink}`, ...style}}>{children}</div>
);

export const Marker: React.FC<{children: React.ReactNode; at?: number; color?: string}> = ({children, at = 0, color = C.yellow}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at * FPS, at * FPS + 14], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  return <span style={{backgroundImage: `linear-gradient(${color}, ${color})`, backgroundSize: `${p}% 42%`, backgroundPosition: '0 88%', backgroundRepeat: 'no-repeat', padding: '0 4px'}}>{children}</span>;
};

export const CountUp: React.FC<{to: number; at: number; dur?: number}> = ({to, at, dur = 1.2}) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [at * FPS, (at + dur) * FPS], [0, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return <>{Math.round(v).toLocaleString('en-US')}</>;
};

// 整個場景慢慢推近，避免完全靜止
export const Drift: React.FC<{children: React.ReactNode; dur: number; amount?: number}> = ({children, dur, amount = 0.035}) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, dur * FPS], [1, 1 + amount], {extrapolateRight: 'clamp'});
  const enter = spring({frame, fps: FPS, config: {damping: 18, stiffness: 140}});
  return <div style={{position: 'absolute', inset: 0, transform: `scale(${s * (0.96 + 0.04 * enter)})`, opacity: Math.min(1, enter * 1.5)}}>{children}</div>;
};
