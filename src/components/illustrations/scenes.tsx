/**
 * The named illustrations. Each scene is one idea, drawn from the parts in
 * parts.tsx. Small scenes use a 160 × 110 canvas; the two homepage scenes
 * ("field-work", "admin-work") use 320 × 170.
 *
 * To add one: draw it here from existing parts, give it a short kebab-case
 * name and an accessible label, and it appears in the gallery at
 * /docs/contributing/illustrations.
 */
import React, {type ReactNode} from 'react';
import {
  C, Phone, PhoneLandscape, Laptop, RoomView, ScanFrame, Pin, Speaker, Waves,
  Ring, Box3D, CheckBadge, Person, CutTile, TextLine,
  Arrow, Card, WarnBadge, Clock, NextPill, DisplayPair, RoomPlan,
} from './parts';

export type Scene = {label: string; wide?: boolean; draw: () => ReactNode};

export const Scenes: Record<string, Scene> = {
  /* ---------- Field work: on site with BMR Mobile ---------- */

  'find-room': {
    label: 'A phone listing rooms, one selected',
    draw: () => (
      <Phone x={56} y={5}>
        <rect x="3" y="7" width="34" height="8" rx="4" fill="#fff" />
        <circle cx="8" cy="11" r="2" fill="none" stroke={C.mid} strokeWidth="1.2" />
        {[23, 37, 51, 65].map((y) => (
          <rect key={y} x="3" y={y} width="34" height="10" rx="2" fill={y === 37 ? C.brand : '#fff'} />
        ))}
      </Phone>
    ),
  },
  scan: {
    label: 'A phone scanning a meeting room',
    draw: () => (
      <Phone x={56} y={5}>
        <RoomView w={40} h={92} />
        <ScanFrame x={7} y={23} w={26} h={30} />
      </Phone>
    ),
  },
  markers: {
    label: 'A phone showing a room with marker pins on the walls',
    draw: () => (
      <>
        <Phone x={56} y={5}>
          <RoomView w={40} h={92} table={false} />
          <Pin x={7} y={46} size={0.5} />
          <Pin x={20} y={40} size={0.5} />
          <Pin x={33} y={50} size={0.5} />
        </Phone>
        <Pin x={127} y={45} />
      </>
    ),
  },
  inventory: {
    label: 'A close-up marker photo of a wall outlet becoming a ticked list of items',
    draw: () => (
      <>
        <rect x="12" y="24" width="54" height="62" rx="4" fill={C.wash} />
        <rect x="23" y="42" width="32" height="24" rx="3" fill="#fff" stroke={C.silverShade} strokeWidth="1.5" />
        <circle cx="33" cy="54" r="4" fill={C.silverShade} />
        <circle cx="45" cy="54" r="4" fill={C.silverShade} />
        <Pin x={62} y={34} size={0.6} />
        <path d="M72 55 H86 M81 50 L87 55 L81 60" fill="none" stroke={C.mid} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="92" y="16" width="58" height="78" rx="4" fill="#fff" stroke={C.grey} strokeWidth="1.5" />
        {[28, 48, 68].map((y, i) => (
          <g key={y}>
            <rect x="98" y={y} width="9" height="9" rx="1.5" fill={i === 0 ? C.mid : C.light} />
            <TextLine x={111} y={y + 2.5} w={[22, 18, 24][i]} />
            <CheckBadge cx={141} cy={y + 4.5} r={4.5} />
          </g>
        ))}
      </>
    ),
  },
  'save-scan': {
    label: 'A phone showing the finished 3D scan with a save button',
    draw: () => (
      <Phone x={56} y={5}>
        <Box3D x={20} y={22} s={14} />
        <rect x="6" y="73" width="28" height="11" rx="5.5" fill={C.brand} />
        <path d="M15 78.5 l3 3 l6 -6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </Phone>
    ),
  },
  acoustics: {
    label: 'A speaker playing sound towards a phone that is measuring',
    draw: () => (
      <>
        <Phone x={40} y={5}>
          <Ring cx={20} cy={35} r={12} value={0.75} />
          <TextLine x={6} y={57} w={28} />
          <TextLine x={6} y={65} w={20} />
        </Phone>
        <Waves x={108} y={55} />
        <Speaker x={114} y={35} />
      </>
    ),
  },
  'room-photo': {
    label: 'A phone held sideways, photographing the whole room',
    draw: () => (
      <PhoneLandscape x={30} y={31}>
        <RoomView w={92} h={40} />
        <circle cx="86" cy="20" r="4.5" fill="#fff" />
      </PhoneLandscape>
    ),
  },
  'ar-design': {
    label: 'A phone placing a piece of equipment into the room in AR',
    draw: () => (
      <>
        <Phone x={56} y={5}>
          <RoomView w={40} h={92} table={false} />
          <Box3D x={20} y={42} s={11} />
        </Phone>
        <CheckBadge cx={120} cy={40} />
      </>
    ),
  },
  account: {
    label: 'A phone showing a sign-in screen',
    draw: () => (
      <Phone x={56} y={5}>
        <circle cx="20" cy="22" r="8" fill={C.light} />
        <rect x="6" y="40" width="28" height="8" rx="2" fill="#fff" />
        <rect x="6" y="52" width="28" height="8" rx="2" fill="#fff" />
        <rect x="6" y="66" width="28" height="9" rx="4.5" fill={C.brand} />
      </Phone>
    ),
  },

  /* ---------- Manage & Design: on the web ---------- */

  'room-state': {
    label: 'A laptop listing rooms with a status each, one flagged',
    draw: () => (
      <Laptop x={20} y={10}>
        <rect width="112" height="8" fill={C.brand} />
        {[16, 28, 40, 52].map((y, i) => {
          const flagged = i === 2;
          return (
            <g key={y}>
              <rect x="6" y={y} width="100" height="9" rx="1.5" fill={flagged ? C.warnWash : C.paper} />
              <TextLine x={12} y={y + 2.5} w={[44, 36, 50, 30][i]} color={flagged ? '#E9A27C' : C.grey} />
              <circle cx="98" cy={y + 4.5} r="3" fill={flagged ? C.warn : C.mid} />
            </g>
          );
        })}
      </Laptop>
    ),
  },
  analyse: {
    label: 'A laptop showing acoustic results: a sound decaying over time, and reverberation per frequency against its target band, one frequency too high',
    draw: () => {
      // A sound dying away: a sine wave whose amplitude decays, as in an RT60 measurement.
      const wave = Array.from({length: 61}, (_, i) => {
        const x = 8 + i * 1.6;
        const y = 22 - 10 * Math.exp(-i / 11) * Math.sin(i * 0.9);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');
      // Reverberation per frequency band against the target (tolerance) band.
      const xs = [14, 31, 48, 65, 82, 99];
      const ys = [50, 47, 45, 37, 46, 48];
      return (
        <Laptop x={20} y={10}>
          <rect width="112" height="8" fill={C.brand} />
          <path d={wave} fill="none" stroke={C.mid} strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="8,40 104,42 104,54 8,52" fill={C.light} opacity="0.75" />
          <rect x="8" y="60" width="96" height="1" fill={C.grey} />
          <polyline points={xs.map((x, i) => `${x},${ys[i]}`).join(' ')} fill="none" stroke={C.dark} strokeWidth="1.6" />
          {xs.map((x, i) => (
            <circle key={x} cx={x} cy={ys[i]} r="2.6" fill={i === 3 ? C.warn : C.dark} />
          ))}
        </Laptop>
      );
    },
  },
  'design-studio': {
    label: 'A laptop showing a 3D room design',
    draw: () => (
      <Laptop x={20} y={10}>
        <polygon points="56,14 92,32 56,50 20,32" fill={C.wash} />
        <polygon points="20,32 56,14 56,4 20,22" fill={C.light} />
        <polygon points="56,14 92,32 92,22 56,4" fill={C.mid} />
        <polygon points="68,9 80,15 80,10 68,4" fill={C.bezel} />
        <Box3D x={56} y={26} s={10} />
      </Laptop>
    ),
  },
  organise: {
    label: 'An organisation holding locations, each holding rooms',
    draw: () => (
      <>
        <path d="M80 30 V42 M48 42 H112 M48 42 V54 M112 42 V54 M48 72 V80 M30 80 H66 M30 80 V86 M66 80 V86 M112 72 V80 M94 80 H130 M94 80 V86 M130 80 V86"
          fill="none" stroke={C.grey} strokeWidth="2" />
        <CutTile x={64} y={8} w={32} h={22} />
        <CutTile x={34} y={54} w={28} h={18} fill={C.mid} />
        <CutTile x={98} y={54} w={28} h={18} fill={C.mid} />
        {[22, 58, 86, 122].map((x) => (
          <CutTile key={x} x={x} y={86} w={16} h={14} cut={4} fill={C.light} />
        ))}
      </>
    ),
  },
  invite: {
    label: 'Two people, one being invited',
    draw: () => (
      <>
        <Person x={52} y={34} color={C.brand} />
        <Person x={84} y={40} color={C.light} />
        <circle cx="110" cy="40" r="10" fill={C.mid} />
        <path d="M110 34 v12 M104 40 h12" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      </>
    ),
  },
  deploy: {
    label: 'A finished room design marked as installed',
    draw: () => (
      <>
        <polygon points="76,34 120,56 76,78 32,56" fill={C.wash} />
        <polygon points="32,56 76,34 76,18 32,40" fill={C.light} />
        <polygon points="76,34 120,56 120,40 76,18" fill={C.mid} />
        <Box3D x={76} y={46} s={11} />
        <CheckBadge cx={126} cy={24} r={11} />
      </>
    ),
  },
  catalog: {
    label: 'A library of equipment as boxes',
    draw: () => (
      <>
        <Box3D x={58} y={44} s={16} />
        <Box3D x={102} y={44} s={16} />
        <Box3D x={80} y={16} s={16} />
      </>
    ),
  },
  integrations: {
    label: 'BMR connected to other services',
    draw: () => (
      <>
        <path d="M80 55 L36 28 M80 55 L124 28 M80 55 L80 92" stroke={C.grey} strokeWidth="2" />
        {[[24, 18], [112, 18], [68, 84]].map(([x, y]) => (
          <rect key={`${x}`} x={x} y={y} width="24" height="20" rx="4" fill={x === 68 ? C.mid : C.light} />
        ))}
        <CutTile x={66} y={42} w={28} h={26} />
      </>
    ),
  },
  security: {
    label: 'A shield with a tick',
    draw: () => (
      <>
        <path d="M80 12 L110 22 V50 C110 72 95 86 80 94 C65 86 50 72 50 50 V22 Z" fill={C.brand} />
        <path d="M80 12 L110 22 V50 C110 72 95 86 80 94 Z" fill={C.dark} />
        <path d="M68 52 l8 8 l16 -18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },

  /* ---------- For everyone ---------- */

  updates: {
    label: 'A stack of release notes, the newest on top',
    draw: () => (
      <>
        <rect x="56" y="10" width="64" height="76" rx="4" fill={C.light} />
        <rect x="48" y="16" width="64" height="76" rx="4" fill={C.wash} />
        <rect x="40" y="22" width="64" height="76" rx="4" fill="#fff" stroke={C.grey} strokeWidth="1.5" />
        <CutTile x={48} y={30} w={26} h={10} cut={3} />
        <TextLine x={48} y={48} w={46} />
        <TextLine x={48} y={58} w={38} />
        <TextLine x={48} y={68} w={42} />
      </>
    ),
  },
  help: {
    label: 'A question in a speech bubble',
    draw: () => (
      <>
        <path d="M44 18 H116 a8 8 0 0 1 8 8 V66 a8 8 0 0 1 -8 8 H76 L60 90 V74 H44 a8 8 0 0 1 -8 -8 V26 a8 8 0 0 1 8 -8z" fill={C.brand} />
        <path d="M72 38 a8 8 0 1 1 12 7 c-3 2 -4 3 -4 7" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="80" cy="62" r="3" fill="#fff" />
      </>
    ),
  },

  /* ---------- Rooms, rolled out: what teams ask BMR to solve ---------- */

  portfolio: {
    label: 'A laptop showing every room as a tile, a few flagged, beside a short list of the rooms that need attention',
    draw: () => {
      // light = fine, grey = not measured yet, orange = needs attention
      const grid = ['ooooFo', 'oNoooo', 'ooFoNo', 'oooFoo'];
      const fill = {o: C.light, N: C.grey, F: C.warn} as Record<string, string>;
      return (
        <g transform="translate(17 12) scale(1.05)">
          <Laptop>
            <rect width="112" height="8" fill={C.brand} />
            {grid.map((row, r) =>
              [...row].map((k, c) => (
                <rect key={`${r}${c}`} x={6 + c * 11.4} y={14 + r * 11.4} width="8.4" height="8" rx="1.6" fill={fill[k]} />
              )),
            )}
            {[14, 25.4, 36.8, 48.2].map((y, i) => {
              const flagged = i < 3;
              return (
                <g key={y}>
                  <rect x="78" y={y} width="28" height="8.4" rx="1.5" fill={flagged ? C.warnWash : C.paper} />
                  <TextLine x={82} y={y + 2.2} w={[14, 18, 12, 16][i]} color={flagged ? '#E9A27C' : C.grey} />
                  <circle cx="100.5" cy={y + 4.2} r="2.3" fill={flagged ? C.warn : C.grey} />
                </g>
              );
            })}
          </Laptop>
        </g>
      );
    },
  },
  standards: {
    label: 'One organisation standard room, and the same room design coming back from three different people',
    draw: () => (
      <>
        <Card x={4} y={30} w={64} h={50} />
        <g transform="translate(9.6 36.4) scale(1.1)">
          <RoomPlan w={48} h={32} />
        </g>
        <path d="M68 55 H76 M76 20 V90 M76 20 H84 M76 55 H84 M76 90 H84" fill="none" stroke={C.grey} strokeWidth="2" strokeLinejoin="round" />
        {[
          [4, C.brand],
          [39, C.mid],
          [74, C.light],
        ].map(([y, color], i) => (
          <g key={i}>
            <g transform={`translate(86 ${Number(y) + 5.5}) scale(0.62)`}>
              <Person color={String(color)} />
            </g>
            <RoomPlan x={106} y={Number(y)} w={48} h={32} />
          </g>
        ))}
      </>
    ),
  },
  'headline-score': {
    label: 'One score ring over a row of rooms, two orange, beside a one-page summary with a short parts list',
    draw: () => (
      <>
        <Card x={6} y={10} w={64} h={90} />
        <Ring cx={38} cy={44} r={20} value={0.7} width={9} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={13 + i * 7} y={78} width="5" height="9" rx="1.5" fill={i === 6 || i === 7 ? C.warn : C.light} />
        ))}
        <Arrow x={72} y={55} len={12} />
        <Card x={88} y={10} w={66} h={90} />
        <CutTile x={96} y={18} w={22} h={9} cut={3} />
        <TextLine x={96} y={34} w={50} />
        <TextLine x={96} y={42} w={40} />
        {[56, 70, 84].map((y, i) => (
          <g key={y}>
            <rect x="96" y={y - 4} width="10" height="10" rx="2" fill={C.light} />
            <TextLine x={111} y={y - 1} w={[22, 16, 20][i]} />
            <rect x="136" y={y - 2} width="11" height="6" rx="3" fill={C.wash} />
          </g>
        ))}
      </>
    ),
  },
  'acoustic-fix': {
    label: 'A phone showing a low acoustic score becoming a room with acoustic panels placed on its walls',
    draw: () => {
      // Points on the two walls of the little room: u along the wall, v up the wall (both 0–1).
      const left = (u: number, v: number) => `${82 + 36 * u},${63 - 18 * u - 20 * v}`;
      const right = (u: number, v: number) => `${118 + 36 * u},${45 + 18 * u - 20 * v}`;
      const panel = (f: (u: number, v: number) => string, u0: number, u1: number, v0: number, v1: number) =>
        [f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1)].join(' ');
      return (
        <>
          <Phone x={8} y={5}>
            <Ring cx={20} cy={33} r={13} value={0.4} width={6} />
            <TextLine x={6} y={56} w={28} />
            <TextLine x={6} y={64} w={20} />
            <WarnBadge cx={33} cy={14} r={5.5} />
          </Phone>
          <Arrow x={62} y={55} len={13} />
          <polygon points="118,45 154,63 118,81 82,63" fill={C.wash} />
          <polygon points="82,63 118,45 118,25 82,43" fill={C.light} />
          <polygon points="118,45 154,63 154,43 118,25" fill={C.mid} />
          <polygon points={panel(left, 0.1, 0.4, 0.25, 0.8)} fill={C.brand} />
          <polygon points={panel(left, 0.55, 0.85, 0.25, 0.8)} fill={C.brand} />
          <polygon points={panel(right, 0.15, 0.45, 0.25, 0.8)} fill={C.brand} />
          <polygon points={panel(right, 0.6, 0.9, 0.25, 0.8)} fill={C.brand} />
          <CheckBadge cx={146} cy={20} r={8} />
        </>
      );
    },
  },
  'installer-handoff': {
    label: 'Two wall displays with their mounts beside a phone showing the equipment list to build from',
    draw: () => (
      <>
        <DisplayPair x={14} y={36} w={68} />
        {[0, 34].map((dx) => (
          <rect key={dx} x={14 + dx + 12} y={36 + 19.1} width="10" height="5" rx="1.2" fill={C.brand} />
        ))}
        <rect x="14" y="70" width="68" height="4" rx="2" fill={C.light} />
        <CheckBadge cx={84} cy={16} r={9} />
        <Phone x={104} y={5}>
          {[12, 34, 56].map((y, i) => (
            <g key={y}>
              <rect x="5" y={y} width="9" height="9" rx="2" fill={i === 0 ? C.mid : C.light} />
              <TextLine x={17} y={y + 2.5} w={[14, 11, 13][i]} />
              <CheckBadge cx={33} cy={y + 4.5} r={3.6} />
            </g>
          ))}
          <NextPill x={6} y={78} w={28} h={9} />
        </Phone>
      </>
    ),
  },
  'site-package': {
    label: 'A phone placing equipment in a room on site, a clock beside it, and a finished design card ready to send',
    draw: () => (
      <>
        <Phone x={8} y={5}>
          <RoomView w={40} h={92} table={false} />
          <Box3D x={20} y={44} s={10} />
        </Phone>
        <Clock cx={68} cy={30} r={9} />
        <Arrow x={62} y={64} len={14} />
        <Card x={84} y={16} w={68} h={78} />
        <polygon points="118,42 144,55 118,68 92,55" fill={C.wash} />
        <polygon points="92,55 118,42 118,30 92,43" fill={C.light} />
        <polygon points="118,42 144,55 144,43 118,30" fill={C.mid} />
        <Box3D x={118} y={47} s={6} />
        <TextLine x={92} y={74} w={44} />
        <TextLine x={92} y={82} w={34} />
        <CheckBadge cx={149} cy={18} r={9} />
      </>
    ),
  },
  'room-freshness': {
    label: 'A list of rooms, each with a bar showing how long ago it was last confirmed, the oldest and the unconfirmed in orange or grey',
    draw: () => {
      const bars = [
        {w: 12, color: C.mid},
        {w: 28, color: C.light},
        {w: 56, color: C.warn},
        {w: 0, color: C.grey},
      ];
      return (
        <>
          <Card x={12} y={8} w={136} h={94} />
          <Clock cx={30} cy={22} r={8} />
          <TextLine x={44} y={20} w={40} />
          {bars.map((b, i) => {
            const y = 36 + i * 15;
            return (
              <g key={y}>
                <CutTile x={22} y={y} w={14} h={11} cut={3} fill={C.light} />
                <rect x="44" y={y + 2} width="80" height="7" rx="3.5" fill={C.paper} />
                {b.w > 0 && <rect x="44" y={y + 2} width={b.w + 7} height="7" rx="3.5" fill={b.color} />}
                <circle cx="136" cy={y + 5.5} r="3.5" fill={i === 2 ? C.warn : C.grey} />
              </g>
            );
          })}
        </>
      );
    },
  },
  'design-score': {
    label: 'A room seen from above with each seat coloured by its score, beside four score rings, one orange',
    draw: () => {
      const ring = (cx: number, cy: number, value: number, warn: boolean, glyph: ReactNode) => (
        <g key={`${cx}${cy}`}>
          {warn ? (
            <>
              <circle cx={cx} cy={cy} r="11" fill="none" stroke={C.warnWash} strokeWidth="5" />
              <circle cx={cx} cy={cy} r="11" fill="none" stroke={C.warn} strokeWidth="5"
                strokeDasharray={`${2 * Math.PI * 11 * value} ${2 * Math.PI * 11}`} transform={`rotate(-90 ${cx} ${cy})`} />
            </>
          ) : (
            <Ring cx={cx} cy={cy} r={11} value={value} width={5} />
          )}
          {glyph}
        </g>
      );
      return (
        <>
          <RoomPlan x={6} y={10} w={70} h={90}
            seats={[C.mid, C.mid, C.warn, C.mid, C.mid, C.mid, C.mid]} />
          {ring(104, 34, 0.9, false, <rect x="97.5" y="30.5" width="13" height="7.5" rx="1.5" fill={C.bezel} />)}
          {ring(136, 34, 0.75, false, <circle cx="136" cy="34" r="4" fill={C.bezel} />)}
          {ring(104, 76, 0.4, true, (
            <>
              <rect x="99" y="73" width="2.6" height="6" rx="1.3" fill={C.bezel} />
              <rect x="103" y="70.5" width="2.6" height="11" rx="1.3" fill={C.bezel} />
              <rect x="107" y="74" width="2.6" height="4" rx="1.3" fill={C.bezel} />
            </>
          ))}
          {ring(136, 76, 0.8, false, <polygon points="130,72 142,72 139.5,81 132.5,81" fill={C.bezel} />)}
        </>
      );
    },
  },
  rollout: {
    label: 'One organisation with four people joined to it, each with a green next-step button',
    draw: () => (
      <>
        <path d="M80 30 V42 M26 42 H134 M26 42 V54 M62 42 V54 M98 42 V54 M134 42 V54" fill="none" stroke={C.grey} strokeWidth="2" />
        <CutTile x={62} y={8} w={36} h={22} />
        {[14, 50, 86, 122].map((x, i) => (
          <g key={x}>
            <Person x={x} y={54} color={[C.brand, C.mid, C.light, C.mid][i]} />
            <NextPill x={x - 2} y={94} w={28} h={9} />
          </g>
        ))}
      </>
    ),
  },
  'change-history': {
    label: 'A timeline of edits, each with the person who made it and the latest one marked with a pencil',
    draw: () => (
      <>
        <path d="M30 14 V96" stroke={C.grey} strokeWidth="2.5" strokeLinecap="round" />
        {[12, 42, 72].map((y, i) => (
          <g key={y}>
            <circle cx="30" cy={y + 13} r="5" fill={i === 0 ? C.brand : C.mid} />
            <Card x={44} y={y} w={106} h={26} />
            <g transform={`translate(52 ${y + 4}) scale(0.55)`}>
              <Person color={[C.brand, C.mid, C.light][i]} />
            </g>
            <TextLine x={72} y={y + 7} w={[44, 36, 40][i]} />
            <TextLine x={72} y={y + 15} w={[28, 32, 24][i]} />
            {i === 0 && (
              <g transform={`translate(130 ${y + 6}) rotate(45 6 7)`}>
                <rect x="3" y="0" width="6" height="12" rx="1.5" fill={C.brand} />
                <polygon points="3,12 9,12 6,17" fill={C.mid} />
              </g>
            )}
          </g>
        ))}
      </>
    ),
  },
  'ar-to-studio': {
    label: 'A phone placing equipment in AR, an arrow, and the same design open in a laptop with a tick',
    draw: () => (
      <>
        <Phone x={6} y={5}>
          <RoomView w={40} h={92} table={false} />
          <Box3D x={20} y={42} s={10} />
        </Phone>
        <Arrow x={58} y={55} len={14} />
        <g transform="translate(84 28) scale(0.6)">
          <Laptop>
            <polygon points="56,14 92,32 56,50 20,32" fill={C.wash} />
            <polygon points="20,32 56,14 56,4 20,22" fill={C.light} />
            <polygon points="56,14 92,32 92,22 56,4" fill={C.mid} />
            <polygon points="68,9 80,15 80,10 68,4" fill={C.bezel} />
            <Box3D x={56} y={26} s={10} />
          </Laptop>
        </g>
        <CheckBadge cx={146} cy={24} r={9} />
      </>
    ),
  },
  'whole-building': {
    label: 'A building drawn as three stacked floors, each divided into rooms, beside a parts list for the whole building',
    draw: () => {
      const iso = (cx: number, cy: number, u: number, v: number) => `${cx + 30 * (u - v)},${cy - 13 + 13 * (u + v)}`;
      const cell = (cx: number, cy: number, c: number, r: number) => {
        const g = 0.05;
        const u0 = c / 3 + g, u1 = (c + 1) / 3 - g, v0 = r / 2 + g, v1 = (r + 1) / 2 - g;
        return [iso(cx, cy, u0, v0), iso(cx, cy, u1, v0), iso(cx, cy, u1, v1), iso(cx, cy, u0, v1)].join(' ');
      };
      const cx = 52;
      return (
        <>
          {[78, 52, 26].map((cy, f) => (
            <g key={cy}>
              <polygon points={`${cx - 30},${cy} ${cx},${cy + 13} ${cx},${cy + 18} ${cx - 30},${cy + 5}`} fill={C.mid} />
              <polygon points={`${cx},${cy + 13} ${cx + 30},${cy} ${cx + 30},${cy + 5} ${cx},${cy + 18}`} fill={C.dark} />
              <polygon points={`${cx},${cy - 13} ${cx + 30},${cy} ${cx},${cy + 13} ${cx - 30},${cy}`} fill={C.wash} />
              {[0, 1, 2].flatMap((c) => [0, 1].map((r) => (
                <polygon key={`${c}${r}`} points={cell(cx, cy, c, r)} fill={f === 1 && c === 1 && r === 0 ? C.brand : C.light} />
              )))}
            </g>
          ))}
          <Arrow x={88} y={55} len={11} />
          <Card x={106} y={20} w={48} h={70} />
          {[32, 47, 62].map((y, i) => (
            <g key={y}>
              <CutTile x={112} y={y} w={11} h={9} cut={3} fill={C.light} />
              <TextLine x={127} y={y + 2.5} w={[20, 14, 17][i]} />
            </g>
          ))}
          <rect x="112" y="77" width="36" height="6" rx="3" fill={C.brand} />
        </>
      );
    },
  },
  troubleshoot: {
    label: 'A list of symptoms with one chosen, leading to a likely cause in orange and one green next step',
    draw: () => (
      <>
        <Card x={6} y={12} w={64} h={86} />
        {[24, 42, 60, 78].map((y, i) => (
          <g key={y}>
            {i === 1 && <rect x="10" y={y - 7} width="56" height="14" rx="3" fill={C.wash} />}
            <circle cx="20" cy={y} r="4" fill={i === 1 ? C.brand : '#fff'} stroke={i === 1 ? C.brand : C.silverShade} strokeWidth="1.5" />
            {i === 1 && <circle cx="20" cy={y} r="1.6" fill="#fff" />}
            <TextLine x={30} y={y - 2} w={[28, 32, 24, 30][i]} />
          </g>
        ))}
        <Arrow x={72} y={55} len={12} />
        <Card x={90} y={12} w={64} h={86} />
        <rect x="95" y="18" width="54" height="22" rx="3" fill={C.warnWash} />
        <WarnBadge cx={108} cy={29} r={6} />
        <TextLine x={118} y={26} w={26} color="#E9A27C" />
        <TextLine x={118} y={33} w={18} color="#E9A27C" />
        <TextLine x={98} y={50} w={44} />
        <TextLine x={98} y={58} w={36} />
        <Ring cx={108} cy={72} r={6} value={0.7} width={3} />
        <NextPill x={96} y={83} w={52} h={10} />
      </>
    ),
  },
  'studio-start': {
    label: 'A laptop opening a scanned room in the design editor, with a short checklist, one flag and one green next step',
    draw: () => (
      <g transform="translate(17 12) scale(1.05)">
        <Laptop>
          <rect width="112" height="8" fill={C.brand} />
          <rect x="0" y="8" width="42" height="58" fill={C.paper} />
          {[17, 29].map((y) => (
            <g key={y}>
              <TextLine x={6} y={y + 1} w={20} />
              <CheckBadge cx={34} cy={y + 3} r={4} />
            </g>
          ))}
          <TextLine x={6} y={43} w={16} color="#E9A27C" />
          <WarnBadge cx={34} cy={45} r={4} />
          <NextPill x={6} y={53} w={30} h={8} />
          <g transform="translate(36 20) scale(0.76)">
            <polygon points="56,14 92,32 56,50 20,32" fill={C.wash} />
            <polygon points="20,32 56,14 56,4 20,22" fill={C.light} />
            <polygon points="56,14 92,32 92,22 56,4" fill={C.mid} />
            <polygon points="68,9 80,15 80,10 68,4" fill={C.bezel} />
            <Box3D x={56} y={26} s={10} />
          </g>
        </Laptop>
      </g>
    ),
  },
  'org-standard': {
    label: 'A settings card with three sliders feeding one organisation, which branches to locations and their rooms, one room flagged as different',
    draw: () => (
      <>
        <Card x={4} y={30} w={36} h={50} />
        {[44, 55, 66].map((y, i) => (
          <g key={y}>
            <rect x="11" y={y - 1} width="22" height="2" rx="1" fill={C.grey} />
            <circle cx={[24, 16, 29][i]} cy={y} r="3.4" fill={C.brand} />
          </g>
        ))}
        <Arrow x={43} y={55} len={11} />
        <path d="M84 55 H92 M92 34 V76 M92 34 H100 M92 76 H100 M122 34 H128 M128 22 V46 M128 22 H134 M128 46 H134 M122 76 H128 M128 64 V88 M128 64 H134 M128 88 H134"
          fill="none" stroke={C.grey} strokeWidth="2" strokeLinejoin="round" />
        <CutTile x={58} y={44} w={26} h={22} />
        <CutTile x={100} y={26} w={22} h={16} fill={C.mid} />
        <CutTile x={100} y={68} w={22} h={16} fill={C.mid} />
        {[[22, C.light], [46, C.light], [64, C.light], [88, C.warn]].map(([y, color]) => (
          <CutTile key={String(y)} x={134} y={Number(y) - 6} w={20} h={12} cut={3} fill={String(color)} />
        ))}
      </>
    ),
  },
  'cable-plan': {
    label: 'Two wall displays wired to a codec with cables, beside a phone listing each connection',
    draw: () => (
      <>
        <DisplayPair x={8} y={20} w={78} />
        <g fill="none" stroke={C.mid} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M36 72 V62 H27 V50" />
          <path d="M58 72 V62 H67 V50" />
        </g>
        {[27, 67].map((x) => (
          <rect key={x} x={x - 3} y="46" width="6" height="5" rx="1.2" fill={C.brand} />
        ))}
        <rect x="26" y="72" width="40" height="14" rx="3" fill={C.bezel} />
        {[36, 46, 56].map((x) => (
          <circle key={x} cx={x} cy="79" r="2" fill={C.silver} />
        ))}
        <Phone x={104} y={5}>
          {[15, 40, 65].map((y, i) => (
            <g key={y}>
              <circle cx="9" cy={y} r="3" fill={C.mid} />
              <path d={`M12 ${y} H28`} stroke={C.mid} strokeWidth="2" strokeLinecap="round" />
              <circle cx="31" cy={y} r="3" fill={C.brand} />
              <TextLine x={7} y={y + 8} w={[22, 18, 26][i]} />
            </g>
          ))}
        </Phone>
      </>
    ),
  },
  'panel-mural': {
    label: 'Six acoustic panels carrying one continuous picture of green hills under a pale sun, with a score ring in the corner',
    draw: () => (
      <>
        <defs>
          <clipPath id="panel-mural-clip">
            {[0, 1, 2].flatMap((c) => [0, 1].map((r) => (
              <rect key={`${c}${r}`} x={12 + c * 46.5} y={12 + r * 39.5} width="43" height="36" rx="2.5" />
            )))}
          </clipPath>
        </defs>
        <g clipPath="url(#panel-mural-clip)">
          <rect x="12" y="12" width="136" height="76" fill={C.wash} />
          <circle cx="112" cy="30" r="12" fill="#fff" />
          <path d="M12 52 Q40 30 76 46 T148 40 V90 H12Z" fill={C.light} />
          <path d="M12 66 Q38 46 74 60 T148 54 V90 H12Z" fill={C.mid} />
          <path d="M12 80 Q52 62 96 76 T148 70 V90 H12Z" fill={C.dark} />
        </g>
        <circle cx="140" cy="88" r="14" fill="#fff" />
        <Ring cx={140} cy={88} r={8} value={0.8} width={4} />
      </>
    ),
  },
  /* ---------- Homepage: the two guides ---------- */

  'field-work': {
    label: 'A phone scanning a meeting room, with a loudspeaker playing towards it',
    wide: true,
    draw: () => (
      <>
        <Waves x={208} y={114} />
        <Speaker x={216} y={84} />
        <g transform="translate(97 10) scale(1.5)">
          <Phone>
            <RoomView w={40} h={92} />
            <ScanFrame x={7} y={23} w={26} h={30} />
          </Phone>
        </g>
      </>
    ),
  },
  'admin-work': {
    label: 'A laptop showing the state of every room: acoustic results with one frequency out of range, and a room list with one room flagged',
    wide: true,
    draw: () => (
      <g transform="translate(70 4) scale(1.5)">
        <Laptop>
          <rect width="112" height="8" fill={C.brand} />
          {/* the same acoustics chart as the "analyse" scene, smaller */}
          <path
            d={Array.from({length: 31}, (_, i) =>
              `${i === 0 ? 'M' : 'L'}${(6 + i * 1.1).toFixed(1)} ${(23 - 8 * Math.exp(-i / 6) * Math.sin(i * 0.9)).toFixed(1)}`,
            ).join(' ')}
            fill="none" stroke={C.mid} strokeWidth="1.3" strokeLinejoin="round"
          />
          <polygon points="6,38 40,39 40,49 6,48" fill={C.light} opacity="0.75" />
          <rect x="6" y="56" width="34" height="0.8" fill={C.grey} />
          <polyline points="9,45 17,43 25,34 33,44" fill="none" stroke={C.dark} strokeWidth="1.3" />
          {[[9, 45], [17, 43], [25, 34], [33, 44]].map(([x, y], i) => (
            <circle key={x} cx={x} cy={y} r="2" fill={i === 2 ? C.warn : C.dark} />
          ))}
          {[14, 26, 38, 50].map((y, i) => {
            const flagged = i === 2;
            return (
              <g key={y}>
                <rect x="46" y={y} width="60" height="9" rx="1.5" fill={flagged ? C.warnWash : C.paper} />
                <TextLine x={51} y={y + 2.5} w={[30, 24, 34, 20][i]} color={flagged ? '#E9A27C' : C.grey} />
                <circle cx="100" cy={y + 4.5} r="2.5" fill={flagged ? C.warn : C.mid} />
              </g>
            );
          })}
        </Laptop>
      </g>
    ),
  },
};

export const illustrationNames = Object.keys(Scenes);
