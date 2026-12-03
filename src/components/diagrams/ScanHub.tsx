import React, {type ReactNode} from 'react'
import {C, Phone, Laptop, Pin} from '../illustrations/parts'

/**
 * The room scan as the hub of everything spatial. A phone scans the room; the
 * scan creates the 3D model, the AR World Map (the mesh with its feature
 * points) and the room's one 0, 0, 0. Arrows run out from the scan to the four
 * things it enables: markers, acoustics, AR Design and BMR Studio, each
 * carrying the same small axes to show they share the room's coordinates.
 *
 * Cards and chips sit on white, so their text uses fixed ink colours; the one
 * line outside them uses the theme-aware dg-label class.
 */

const COS = Math.cos(Math.PI / 6)
const RX = 6, RY = 4, RZ = 2.6 // room size in metres
type Pt = [number, number]
type Proj = (x: number, y: number, z?: number) => Pt

/** Isometric projection: (0,0,0) is the back corner, x runs down-right, y down-left, z up. */
const iso = (ox: number, oy: number, s: number): Proj => (x, y, z = 0) =>
  [ox + (x - y) * COS * s, oy + (x + y) * 0.5 * s - z * s]
const pts = (p: Proj, list: [number, number, number][]) => list.map((q) => p(...q).map((n) => n.toFixed(1)).join(',')).join(' ')

/** The scanned room: a light mesh with the feature points the phone recognises. */
function WorldMap({p, s}: {p: Proj; s: number}) {
  const grid: [number, number, number][][] = []
  for (let x = 1; x < RX; x++) grid.push([[x, 0, 0], [x, 0, RZ]], [[x, 0, 0], [x, RY, 0]])
  for (let y = 1; y < RY; y++) grid.push([[0, y, 0], [0, y, RZ]], [[0, y, 0], [RX, y, 0]])
  for (let z = 0.65; z < RZ; z += 0.65) grid.push([[0, 0, z], [RX, 0, z]], [[0, 0, z], [0, RY, z]])
  const t = {x0: 2, y0: 1.4, x1: 4, y1: 2.6, h: 0.75}
  const features: [number, number, number][] = [
    [0.6, 0, 2.1], [1.8, 0, 1.3], [2.9, 0, 2.3], [4.2, 0, 0.9], [5.3, 0, 1.8], [0, 0.8, 1.5], [0, 2.1, 2.2],
    [0, 3.2, 0.7], [0, 1.6, 0.4], [2, 1.4, 0.75], [4, 1.4, 0.75], [4, 2.6, 0.75], [2, 2.6, 0.75],
    [1, 3.3, 0], [5, 3.2, 0], [3.2, 0.6, 0], [5.6, 0, 0.4], [1.2, 0, 0.4],
  ]
  return (
    <g>
      <polygon points={pts(p, [[0, 0, 0], [RX, 0, 0], [RX, RY, 0], [0, RY, 0]])} fill={C.wash} />
      <polygon points={pts(p, [[0, 0, 0], [RX, 0, 0], [RX, 0, RZ], [0, 0, RZ]])} fill="#fff" />
      <polygon points={pts(p, [[0, 0, 0], [0, RY, 0], [0, RY, RZ], [0, 0, RZ]])} fill={C.paper} />
      <g stroke={C.mid} strokeWidth="0.8" opacity="0.45">
        {grid.map(([a, b], i) => {
          const [x1, y1] = p(...a), [x2, y2] = p(...b)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        })}
      </g>
      <polygon points={pts(p, [[t.x0, t.y1, 0], [t.x1, t.y1, 0], [t.x1, t.y1, t.h], [t.x0, t.y1, t.h]])} fill={C.light} />
      <polygon points={pts(p, [[t.x1, t.y0, 0], [t.x1, t.y1, 0], [t.x1, t.y1, t.h], [t.x1, t.y0, t.h]])} fill={C.mid} opacity="0.55" />
      <polygon points={pts(p, [[t.x0, t.y0, t.h], [t.x1, t.y0, t.h], [t.x1, t.y1, t.h], [t.x0, t.y1, t.h]])} fill="#fff" stroke={C.mid} strokeWidth="1" />
      {features.map((q, i) => {
        const [x, y] = p(...q)
        return <circle key={i} cx={x} cy={y} r={s * 0.085} fill="#fff" stroke={C.brand} strokeWidth={s * 0.05} />
      })}
    </g>
  )
}

/** The room's coordinate axes: x and y along the floor, z up. */
function Axes({cx, cy, len, w = 4, labels = true}: {cx: number; cy: number; len: number; w?: number; labels?: boolean}) {
  const dirs: [number, number, string][] = [[COS, 0.5, 'x'], [-COS, 0.5, 'y'], [0, -1, 'z']]
  const h = w * 2.6
  return (
    <g>
      {dirs.map(([dx, dy, n]) => {
        const ex = cx + dx * len, ey = cy + dy * len, a = Math.atan2(dy, dx)
        const c = Math.cos(a), sn = Math.sin(a)
        return (
          <g key={n}>
            <line x1={cx} y1={cy} x2={ex - c * h * 0.6} y2={ey - sn * h * 0.6} stroke={C.brand} strokeWidth={w} strokeLinecap="round" />
            <polygon fill={C.brand}
              points={`${ex},${ey} ${ex - c * h + sn * h * 0.6},${ey - sn * h - c * h * 0.6} ${ex - c * h - sn * h * 0.6},${ey - sn * h + c * h * 0.6}`} />
            {labels && <text x={ex + dx * 14} y={ey + dy * 14 + 5} fontSize="12" fontWeight="800" fill={C.brand} textAnchor="middle">{n}</text>}
          </g>
        )
      })}
      <circle cx={cx} cy={cy} r={w * 1.6} fill={C.brand} stroke="#fff" strokeWidth="2" />
    </g>
  )
}

/* Phone screens, drawn in the Phone part's 40 × 92 screen. */
const room = (
  <>
    <rect width="40" height="92" fill={C.wash} />
    <rect y="57" width="40" height="35" fill={C.mid} />
  </>
)
const screens: Record<string, ReactNode> = {
  marker: (
    <>
      {room}
      <rect x="15" y="48" width="10" height="6" rx="1.5" fill="#fff" />
      <Pin x={20} y={48} size={0.85} />
    </>
  ),
  acoustics: (
    <>
      <rect width="40" height="92" fill="#fff" />
      <path fill="none" stroke={C.brand} strokeWidth="2" strokeLinejoin="round"
        d={'M3 42 ' + Array.from({length: 18}, (_, i) => `L${3 + i * 2} ${42 + Math.sin(i * 1.3) * 20 * Math.exp(-i / 7)}`).join(' ')} />
    </>
  ),
  design: (
    <>
      {room}
      <rect x="5" y="28" width="14" height="12" fill={C.bezel} />
      <rect x="21" y="28" width="14" height="12" fill={C.bezel} />
    </>
  ),
  scanning: (
    <>
      {room}
      <path d="M5 13 v-8 h8 M27 5 h8 v8 M35 79 v8 h-8 M13 87 h-8 v-8" fill="none" stroke={C.brand} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
}

/** BMR Studio's 3D view of the room, in the Laptop part's 112 × 66 screen. */
function StudioScreen() {
  const p = iso(50, 16, 9)
  return (
    <>
      <polygon points={pts(p, [[0, 0, 0], [6, 0, 0], [6, 4, 0], [0, 4, 0]])} fill={C.mid} />
      <polygon points={pts(p, [[0, 0, 0], [6, 0, 0], [6, 0, 2.2], [0, 0, 2.2]])} fill={C.wash} />
      <polygon points={pts(p, [[0, 0, 0], [0, 4, 0], [0, 4, 2.2], [0, 0, 2.2]])} fill={C.light} />
      <polygon points={pts(p, [[2, 0, 1.1], [4, 0, 1.1], [4, 0, 1.6], [2, 0, 1.6]])} fill={C.bezel} />
      <Pin x={p(1.2, 0, 0.4)[0]} y={p(1.2, 0, 0.4)[1]} size={0.45} />
    </>
  )
}

const CARD = {w: 200, h: 140}
const cards = [
  {x: 40, y: 40, title: 'Markers', sub: 'exact x, y, z', device: <Phone x={14} y={20}>{screens.marker}</Phone>},
  {x: 760, y: 40, title: 'Acoustics', sub: 'mic & speaker', device: <Phone x={14} y={20}>{screens.acoustics}</Phone>},
  {x: 40, y: 380, title: 'AR Design', sub: 'on the wall', device: <Phone x={14} y={20}>{screens.design}</Phone>},
  {x: 760, y: 380, title: 'BMR Studio', sub: 'all together',
    device: <g transform="translate(14 52) scale(0.5)"><Laptop><StudioScreen /></Laptop></g>},
]

export default function ScanHub() {
  const s = 32
  const p = iso(500, 215, s)
  const [ox, oy] = p(0, 0, 0)
  const phone = {x: 476, y: 392}
  const lens: Pt = [phone.x + 24, phone.y + 6]
  const chips = ['3D model', 'AR World Map', 'One 0, 0, 0']

  return (
    <svg viewBox="0 0 1000 545" className="bmr-diagram" role="img"
      aria-label="The room scan at the centre. A phone scans the room, and the scan creates the 3D model, the AR World Map and the room's one 0, 0, 0 starting point with x, y and z axes. Arrows lead from the scan to markers, acoustics, AR Design and BMR Studio, which all use the same axes. Scan once; everything else builds on it.">

      {/* arrows out from the scan to what it enables */}
      {cards.map((c) => {
        const left = c.x < 500
        const ex = left ? c.x + CARD.w : c.x, ey = c.y + 70, d = left ? -1 : 1
        return (
          <g key={c.title} fill="none" stroke={C.brand} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={`M${ox} ${oy} Q ${(ex + ox) / 2} ${ey} ${ex} ${ey}`} strokeDasharray="6 5" opacity="0.75" />
            <path d={`M${ex + d * 10} ${ey - 7} L${ex} ${ey} L${ex + d * 10} ${ey + 7}`} />
          </g>
        )
      })}

      {/* the scan: room mesh, LiDAR beam, phone, and the one origin */}
      <WorldMap p={p} s={s} />
      <polygon points={[lens, p(0, RY, RZ), p(0, 0, RZ), p(RX, 0, RZ)].map((q) => q.join(',')).join(' ')} fill={C.light} opacity="0.35" />
      <polygon points={[lens, p(0, RY, 0), p(RX, 0, 0)].map((q) => q.join(',')).join(' ')} fill={C.mid} opacity="0.18" />
      <Phone x={phone.x} y={phone.y}>{screens.scanning}</Phone>
      <Axes cx={ox} cy={oy} len={42} />

      {/* headline: the scan and what it creates */}
      <rect x="380" y="12" width="240" height="44" rx="22" fill={C.brand} />
      <text x="500" y="42" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">The room scan</text>
      {chips.map((t, i) => {
        const w = t.length * 8.6 + 24, x = 500 + (i - 1) * 140
        return (
          <g key={t}>
            <rect x={x - w / 2} y="66" width={w} height="28" rx="14" fill="#fff" stroke={C.brand} strokeWidth="1.5" />
            <text x={x} y="85" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.brand}>{t}</text>
          </g>
        )
      })}

      {/* what the scan enables */}
      {cards.map((c) => (
        <g key={c.title} transform={`translate(${c.x} ${c.y})`}>
          <rect width={CARD.w} height={CARD.h} rx="12" fill="#fff" stroke={C.grey} strokeWidth="1.5" />
          {c.device}
          <text x="78" y="42" fontSize="19" fontWeight="800" fill={C.ink}>{c.title}</text>
          <text x="78" y="64" fontSize="15" fill="#6b6b60">{c.sub}</text>
          <Axes cx={120} cy={112} len={22} w={2.5} labels={false} />
        </g>
      ))}

      <text x="500" y="530" textAnchor="middle" className="dg-label" style={{fontSize: 19, fontWeight: 800}}>Scan once. Everything else builds on it.</text>
    </svg>
  )
}
