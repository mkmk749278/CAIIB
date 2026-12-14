// Theme samples for the owner (2026-12-13): one A00 scene drawn in three themes, with the course-wide highlight
// language (numbers, questions, exam stamp, trap, key term). Sizes follow "Readable on a phone" (SKILL.md).
import React from 'react';
import {AbsoluteFill} from 'remotion';

const FT = {sans: '"Inter Tight", system-ui, sans-serif', mono: '"JetBrains Mono", monospace', hand: '"Caveat", cursive'};

type T = {
	name: string; bg: string; grid?: string; ink: string; soft: string; card: string; cardEdge: string;
	inr: string; usd: string; time: string; q: string; qInk: string; exam: string; trap: string; mark: string;
	board: string; boardInk: string; cap: string; capInk: string; markInk?: string;
};

const THEMES: Record<string, T> = {
	A: {name: 'A · Notebook, sharper', bg: '#F3EBD8', grid: '#E2D6BC', ink: '#1B2330', soft: '#4A5363', card: '#FFFDF7',
		cardEdge: '#1B2330', inr: '#0F766E', usd: '#1D4ED8', time: '#7C3AED', q: '#FFE08A', qInk: '#1B2330',
		exam: '#C2410C', trap: '#DC2626', mark: '#FACC15', board: '#111827', boardInk: '#FBBF24', cap: '#FFFFFF', capInk: '#111827'},
	B: {name: 'B · Night board', bg: '#14202B', grid: '#1C2B38', ink: '#F5F1E6', soft: '#B8C2CC', card: '#1E2F3D',
		cardEdge: '#F5F1E6', inr: '#2DD4BF', usd: '#60A5FA', time: '#7C3AED', q: '#FDE68A', qInk: '#14202B',
		exam: '#FB923C', trap: '#F87171', mark: '#FACC15', markInk: '#14202B', board: '#000000', boardInk: '#FBBF24', cap: '#0B141C', capInk: '#F5F1E6'},
	C: {name: 'C · Clean studio', bg: '#F7F7F4', ink: '#0F172A', soft: '#475569', card: '#FFFFFF', cardEdge: '#CBD5E1',
		inr: '#0E9F6E', usd: '#2563EB', time: '#9333EA', q: '#2563EB', qInk: '#FFFFFF', exam: '#EA580C', trap: '#E11D48',
		mark: '#FDE047', board: '#0F172A', boardInk: '#FCD34D', cap: '#0F172A', capInk: '#FFFFFF'},

	D: {name: 'D · Chalkboard', bg: '#1F3A2E', grid: '#24443A', ink: '#F4F1E8', soft: '#C9D3C8', card: '#284A3D',
		cardEdge: '#F4F1E8', inr: '#5EEAD4', usd: '#93C5FD', time: '#A855F7', q: '#FDE68A', qInk: '#1F3A2E',
		exam: '#FDBA74', trap: '#EF4444', mark: '#FDE047', markInk: '#1F3A2E', board: '#0B0F0D', boardInk: '#FBBF24', cap: '#13261E', capInk: '#F4F1E8'},
	E: {name: 'E · Midnight navy and gold', bg: '#0E1A33', ink: '#F8F4E9', soft: '#B9C3D6', card: '#16264A', cardEdge: '#D4AF37',
		inr: '#34D399', usd: '#7DB3FF', time: '#7C3AED', q: '#D4AF37', qInk: '#0E1A33', exam: '#F59E0B', trap: '#EF4444',
		mark: '#D4AF37', markInk: '#0E1A33', board: '#050A16', boardInk: '#F5C542', cap: '#07101F', capInk: '#F8F4E9'},
	F: {name: 'F · Warm sand and teal', bg: '#F5EFE4', ink: '#1E293B', soft: '#475569', card: '#FFFFFF', cardEdge: '#D6CFC2',
		inr: '#0F766E', usd: '#1D4ED8', time: '#7C3AED', q: '#0F766E', qInk: '#FFFFFF', exam: '#C2410C', trap: '#DC2626',
		mark: '#FCD34D', board: '#1E293B', boardInk: '#FCD34D', cap: '#1E293B', capInk: '#FFFFFF'},
	G: {name: 'G · Blueprint', bg: '#0F3D6E', grid: '#1A4B80', ink: '#F0F7FF', soft: '#BFD7F0', card: '#134A85',
		cardEdge: '#F0F7FF', inr: '#5EEAD4', usd: '#FDE68A', time: '#F472B6', q: '#F0F7FF', qInk: '#0F3D6E',
		exam: '#FDBA74', trap: '#EF4444', mark: '#FDE047', markInk: '#0F3D6E', board: '#06213D', boardInk: '#FDE68A', cap: '#082A4D', capInk: '#F0F7FF'},
	H: {name: 'H · Charcoal studio (night, flat)', bg: '#1C1F24', ink: '#F3F4F6', soft: '#A1A7B0', card: '#272B32', cardEdge: '#3A3F48',
		inr: '#2DD4BF', usd: '#60A5FA', time: '#8B5CF6', q: '#3B82F6', qInk: '#FFFFFF', exam: '#FB923C', trap: '#F43F5E',
		mark: '#FDE047', markInk: '#1C1F24', board: '#000000', boardInk: '#FCD34D', cap: '#0F1114', capInk: '#F3F4F6'},
	I: {name: 'I · Bank ledger', bg: '#F4F7EE', grid: '#D5E3C8', ink: '#1A2E22', soft: '#4B5D50', card: '#FFFFFF', cardEdge: '#1A2E22',
		inr: '#047857', usd: '#1E40AF', time: '#6D28D9', q: '#1A2E22', qInk: '#F4F7EE', exam: '#B45309', trap: '#B91C1C',
		mark: '#FDE68A', board: '#1A2E22', boardInk: '#FDE68A', cap: '#FFFFFF', capInk: '#1A2E22'},
	J: {name: 'J · Bold pop', bg: '#FFF1E6', ink: '#1F1147', soft: '#5B4B8A', card: '#FFFFFF', cardEdge: '#1F1147',
		inr: '#059669', usd: '#2563EB', time: '#DB2777', q: '#7C3AED', qInk: '#FFFFFF', exam: '#EA580C', trap: '#E11D48',
		mark: '#FDE047', board: '#1F1147', boardInk: '#FDE047', cap: '#1F1147', capInk: '#FFFFFF'},
};

const Day: React.FC<{t: T; d: string; sub: string; on?: boolean; x: number}> = ({t, d, sub, on, x}) => (
	<div style={{position: 'absolute', left: x, top: 430, width: 250, height: 230, borderRadius: 22,
		background: on ? t.time : t.card, border: `5px solid ${on ? t.time : t.cardEdge}`, color: on ? '#fff' : t.ink,
		display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 0 rgba(0,0,0,.12)'}}>
		<div style={{fontSize: 84, fontWeight: 700}}>{d}</div>
		<div style={{fontSize: 52, fontWeight: 500, opacity: .9}}>{sub}</div>
	</div>
);

export const ThemeSample: React.FC<{theme?: string}> = ({theme = 'A'}) => {
	const t = THEMES[theme];
	return (
		<AbsoluteFill style={{background: t.bg, fontFamily: FT.sans, color: t.ink,
			backgroundImage: t.grid ? `linear-gradient(${t.grid} 2px, transparent 2px), linear-gradient(90deg, ${t.grid} 2px, transparent 2px)` : undefined,
			backgroundSize: t.grid ? '64px 64px' : undefined}}>
			{/* question: same shape every time a question is asked */}
			<div style={{position: 'absolute', left: 120, top: 70, display: 'flex', alignItems: 'center', gap: 28,
				background: t.q, color: t.qInk, borderRadius: 999, padding: '18px 44px 18px 22px'}}>
				<div style={{width: 92, height: 92, borderRadius: 46, background: t.qInk, color: t.q, fontSize: 70, fontWeight: 700,
					display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
				<div style={{fontSize: 64, fontWeight: 700}}>Wednesday deal: spot is which day?</div>
			</div>
			{/* exam stamp: only where a recalled question really matches */}
			<div style={{position: 'absolute', right: 110, top: 200, transform: 'rotate(-8deg)', border: `7px solid ${t.exam}`,
				color: t.exam, borderRadius: 14, padding: '6px 26px', fontSize: 52, fontWeight: 700, letterSpacing: 2, textAlign: 'center', lineHeight: 1.1}}>
				ASKED IN EXAM<div style={{fontSize: 40, letterSpacing: 1}}>sample stamp</div>
			</div>
			{/* the rate: numbers always on the dark board, ₹ and $ in their fixed colours */}
			<div style={{position: 'absolute', left: 120, top: 230, display: 'flex', alignItems: 'center', gap: 26}}>
				<div style={{background: t.board, borderRadius: 18, padding: '10px 30px', fontFamily: FT.mono, fontWeight: 700,
					fontSize: 96, color: t.boardInk}}>85.65</div>
				<div style={{fontSize: 64, fontWeight: 700}}><span style={{color: t.inr}}>₹</span> per <span style={{color: t.usd}}>$1</span></div>
			</div>
			{/* one big changing object: the value-date calendar */}
			<Day t={t} x={140} d="Wed" sub="deal" />
			<Day t={t} x={430} d="Thu" sub="day 1" />
			<Day t={t} x={720} d="Fri" sub="spot ✓" on />
			<div style={{position: 'absolute', left: 735, top: 680, fontSize: 56, fontWeight: 700, color: t.time}}>T + 2</div>
			{/* key term with a marker swipe */}
			<div style={{position: 'absolute', left: 1080, top: 440, width: 720}}>
				<div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.25}}>
					<span style={{background: t.markInk ? t.mark : `linear-gradient(transparent 55%, ${t.mark} 55%)`, color: t.markInk ?? t.ink, padding: t.markInk ? '0 10px' : undefined, borderRadius: t.markInk ? 8 : undefined}}>Spot</span> = second working day
				</div>
				{/* trap: same red tag every time */}
				<div style={{marginTop: 40, display: 'inline-flex', alignItems: 'center', gap: 20, border: `5px solid ${t.trap}`,
					borderRadius: 16, padding: '12px 26px', background: t.card}}>
					<span style={{background: t.trap, color: '#fff', fontWeight: 700, fontSize: 48, borderRadius: 10, padding: '2px 16px'}}>TRAP</span>
					<span style={{fontSize: 56, fontWeight: 700, color: t.ink}}>spot ≠ today ✗</span>
				</div>
			</div>
			{/* caption 56 px */}
			<div style={{position: 'absolute', left: 160, right: 160, bottom: 50, background: t.cap, color: t.capInk, borderRadius: 18,
				padding: '16px 30px', fontSize: 56, fontWeight: 700, textAlign: 'center', boxShadow: '0 4px 14px rgba(0,0,0,.15)'}}>
				A spot deal settles on the second working day.
			</div>
			<div style={{position: 'absolute', right: 40, top: 20, fontSize: 30, color: t.soft}}>{t.name}</div>
		</AbsoluteFill>
	);
};
