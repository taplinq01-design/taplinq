import s from './travel.module.css';

/* Sleeper coach driving from the Mumbai skyline to the Rajasthan desert. Drawn by hand, no photos. */

const BUILDINGS = [
  [0, 46, 24], [26, 70, 20], [48, 38, 26], [76, 88, 18], [96, 58, 28], [126, 104, 20],
  [148, 66, 24], [174, 82, 18], [194, 44, 30], [226, 74, 20], [248, 52, 26], [276, 30, 28],
];

function Scenery({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* Mumbai */}
      {BUILDINGS.map(([bx, h, w], i) => (
        <g key={bx}>
          <rect x={bx} y={150 - h} width={w} height={h} fill="#2a1f55" />
          {Array.from({ length: Math.floor(h / 14) }, (_, r) =>
            [0, 1].map((c) =>
              (i + r * 2 + c) % 3 ? (
                <rect key={`${r}${c}`} x={bx + 4 + c * (w / 2 - 1)} y={156 - h + r * 14} width="4" height="5" fill="#ffc94d" opacity=".75" />
              ) : null,
            ),
          )}
        </g>
      ))}
      {/* Sea link */}
      <path d="M312 138H470M391 56V150" stroke="#2a1f55" strokeWidth="4" />
      <path d="M391 60 320 138M391 70 340 138M391 82 360 138M391 60 462 138M391 70 442 138M391 82 422 138" stroke="#2a1f55" strokeWidth="1.5" />
      {/* Desert: dunes, fort, palms */}
      <path d="M470 150C520 104 570 112 620 128S740 92 800 116 880 140 920 150Z" fill="#7a2f4c" />
      <path
        d="M640 122V84h6v-8h8v8h8v-8h8v8h10V66h5v-8h7v8h6v-8h7v8h6v-8h7v8h5v18h10v-8h8v8h8v-8h8v8h6v38Z"
        fill="#56234a"
      />
      <path d="M692 122v-16a8 8 0 0 1 16 0v16Z" fill="#ffb648" />
      <path d="M500 150C560 128 610 132 680 142S830 118 920 150Z" fill="#4b1f48" />
      {[552, 836].map((p) => (
        <g key={p} stroke="#3a1a44" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d={`M${p} 148q3-20 0-38`} />
          <path d={`M${p} 110q-14-8-20 4M${p} 110q14-8 20 4M${p} 110q-10-16-18-10M${p} 110q10-16 18-10`} />
        </g>
      ))}
    </g>
  );
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 162)`}>
      <circle r="17" fill="#0a0f22" />
      <g className={s.wheel}>
        <circle r="10.5" fill="#d8deee" />
        <circle r="3.4" fill="#0a0f22" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle key={a} cx="0" cy="-7" r="1.5" fill="#0a0f22" transform={`rotate(${a})`} />
        ))}
      </g>
    </g>
  );
}

export default function BusScene() {
  return (
    <svg className={s.scene} viewBox="0 0 460 206" role="img" aria-label="Sleeper bus travelling from Mumbai to Rajasthan">
      <circle cx="350" cy="112" r="44" fill="#ffd35c" />
      <circle cx="350" cy="112" r="64" fill="#ffd35c" opacity=".22" />
      <g className={s.scenery}>
        <Scenery x={0} />
        <Scenery x={920} />
      </g>
      <rect y="150" width="460" height="56" fill="#151a30" />
      <rect y="150" width="460" height="3" fill="#ffb400" />
      <path className={s.dashes} d="M-60 190H520" stroke="#f3f5fb" strokeWidth="4" strokeDasharray="34 26" />

      <ellipse cx="226" cy="180" rx="150" ry="5" fill="#000" opacity=".45" />
      <path d="M368 146 460 168V182L368 156Z" fill="#ffe9a8" opacity=".35" />
      <g className={s.busBody}>
        {/* Roof A/C unit */}
        <rect x="150" y="49" width="84" height="12" rx="5" fill="#d98f00" />
        <path d="M96 58H342Q360 58 364 76L372 128Q374 162 362 162H92Q80 162 80 150V74Q80 58 96 58Z" fill="#ffb400" />
        <path d="M80 138H373Q374 162 362 162H92Q80 162 80 150Z" fill="#d81414" />
        <path d="M80 134H373V139H80Z" fill="#fff" />
        {/* Upper and lower sleeper berths */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={90 + i * 43} y="66" width="38" height="18" rx="4" fill="#0b1530" />
            <rect x={90 + i * 43} y="108" width="38" height="20" rx="4" fill="#0b1530" />
            <path d={`M${90 + i * 43 + 5} 82l8-14h6l-8 14Z`} fill="#fff" opacity=".18" />
            <path d={`M${90 + i * 43 + 5} 126l9-16h6l-9 16Z`} fill="#fff" opacity=".18" />
          </g>
        ))}
        <text x="196" y="102" textAnchor="middle" className={s.busText}>
          श्री गणेश ट्रावैल्स
        </text>
        {/* Door and windscreen */}
        <rect x="309" y="68" width="24" height="86" rx="4" fill="#0b1530" />
        <path d="M321 68V154" stroke="#ffb400" strokeWidth="1.5" />
        <path d="M340 66H350Q356 66 358 78L364 116H340Z" fill="#0b1530" />
        <path d="M344 110 350 72H354L350 110Z" fill="#fff" opacity=".2" />
        <rect x="362" y="142" width="10" height="9" rx="3" fill="#fff6d6" />
        <rect x="80" y="142" width="5" height="10" rx="2" fill="#ffd0d0" />
        <Wheel cx={134} />
        <Wheel cx={284} />
      </g>
    </svg>
  );
}
