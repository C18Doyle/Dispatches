import { useId } from "react";
import type { ReactNode } from "react";

/**
 * The game's artwork: silhouettes drawn in code, coloured by the theme (CSS variables set from src/themes.json; the .a-* classes are in index.css). Every piece is
 * decorative (aria-hidden): the story and the map list say everything the pictures show. Nothing here loads a file.
 */

const STARS: Array<[number, number, number]> = [
  [12, 10, 0.8], [40, 22, 0.6], [66, 8, 0.9], [92, 30, 0.5], [118, 14, 0.7], [146, 6, 0.6], [172, 26, 0.8], [200, 12, 0.5], [228, 20, 0.9], [254, 8, 0.6],
  [282, 24, 0.7], [310, 6, 0.5], [336, 18, 0.8], [362, 10, 0.6], [388, 28, 0.7], [24, 40, 0.5], [78, 44, 0.6], [134, 38, 0.5], [188, 46, 0.6], [246, 42, 0.5],
  [300, 44, 0.6], [352, 40, 0.5],
];

function Stars({ limit = STARS.length, scale = 1 }: { limit?: number; scale?: number }) {
  return (
    <g className="a-moon" opacity="0.7">
      {STARS.slice(0, limit).map(([x, y, r], i) => (
        <circle key={i} cx={x * scale} cy={y * scale} r={r} />
      ))}
    </g>
  );
}

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" className="a-st-top" />
        <stop offset="0.6" className="a-st-mid" />
        <stop offset="1" className="a-st-low" />
      </linearGradient>
      <radialGradient id={`${id}-halo`}>
        <stop offset="0" className="a-st-moon" stopOpacity="0.5" />
        <stop offset="1" className="a-st-moon" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" className="a-st-win" stopOpacity="0.6" />
        <stop offset="1" className="a-st-win" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-dawn`} cx="0.5" cy="1" r="0.8">
        <stop offset="0" className="a-st-glow" stopOpacity="0.85" />
        <stop offset="1" className="a-st-glow" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-dread`} cx="0.5" cy="0.55" r="0.75">
        <stop offset="0.35" className="a-st-blood" stopOpacity="0" />
        <stop offset="1" className="a-st-blood" stopOpacity="0.7" />
      </radialGradient>
      <linearGradient id={`${id}-fog`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" className="a-st-fog" stopOpacity="0" />
        <stop offset="1" className="a-st-fog" stopOpacity="0.6" />
      </linearGradient>
      <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" className="a-st-void" stopOpacity="0" />
        <stop offset="1" className="a-st-void" stopOpacity="1" />
      </linearGradient>
    </defs>
  );
}

function Moon({ id, cx, cy, r }: { id: string; cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 3} fill={`url(#${id}-halo)`} />
      <circle className="a-moon" cx={cx} cy={cy} r={r} />
      <circle className="a-far" cx={cx - r * 0.3} cy={cy - r * 0.2} r={r * 0.18} opacity="0.18" />
      <circle className="a-far" cx={cx + r * 0.35} cy={cy + r * 0.3} r={r * 0.24} opacity="0.14" />
    </g>
  );
}

const BAT = "M0 0 C-2 -2 -5 -3 -8 -1 C-7 -3 -9 -5 -12 -6 C-9 -6 -6 -5 -4 -3 C-3 -4 -1 -4 0 -2 C1 -4 3 -4 4 -3 C6 -5 9 -6 12 -6 C9 -5 7 -3 8 -1 C5 -3 2 -2 0 0Z";

function Bats({ at }: { at: Array<[number, number, number]> }) {
  return (
    <g className="a-sil">
      {at.map(([x, y, s], i) => (
        <path key={i} d={BAT} transform={`translate(${x} ${y}) scale(${s})`} className={i % 2 ? "bat-b" : "bat-a"} />
      ))}
    </g>
  );
}

function Pine({ x, y, h }: { x: number; y: number; h: number }) {
  const w = h * 0.34;
  return (
    <g>
      <polygon points={`${x - w},${y} ${x},${y - h} ${x + w},${y}`} />
      <polygon points={`${x - w * 0.8},${y - h * 0.38} ${x},${y - h * 1.12} ${x + w * 0.8},${y - h * 0.38}`} />
      <rect x={x - 1} y={y} width="2" height="4" />
    </g>
  );
}

function Waves({ y, rows, width = 400 }: { y: number; rows: number; width?: number }) {
  const lines = [];
  for (let r = 0; r < rows; r++) {
    let d = `M0 ${y + r * 7}`;
    for (let x = 0; x < width; x += 24) d += ` q6 -${3 + (r % 2)} 12 0 t12 0`;
    lines.push(<path key={r} d={d} className="a-wave" fill="none" strokeWidth="0.9" opacity={0.5 - r * 0.07} />);
  }
  return <g>{lines}</g>;
}

/** The castle, drawn with its base at (0,0) and about 70 wide and 62 high, so it can be set on any crag. */
function Castle() {
  const crenel = [];
  for (let i = 0; i < 6; i++) crenel.push(<rect key={i} x={i * 10} y={-4} width="5" height="5" />);
  return (
    <g>
      <rect x="0" y="-26" width="58" height="26" />
      {crenel}
      <rect x="-6" y="-36" width="13" height="36" />
      <polygon points="-8,-36 0.5,-52 9,-36" />
      <rect x="22" y="-48" width="15" height="48" />
      <polygon points="20,-48 29.5,-66 39,-48" />
      <rect x="52" y="-32" width="13" height="32" />
      <polygon points="50,-32 58.5,-46 67,-32" />
      <rect x="-12" y="0" width="82" height="4" />
      <g className="a-win-fill">
        <rect x="27" y="-38" width="3" height="7" />
        <rect x="-1" y="-24" width="3" height="6" />
        <rect x="56" y="-22" width="3" height="6" />
        <rect x="14" y="-14" width="2.5" height="5" />
      </g>
    </g>
  );
}

type Building = [number, number, number];

function Row({ buildings, base, lit }: { buildings: Building[]; base: number; lit?: number }) {
  const windows: ReactNode[] = [];
  return (
    <g>
      {buildings.map(([x, w, h], i) => {
        if (lit && i % lit === 0) windows.push(<rect key={i} className="a-win-fill" x={x + w / 2 - 1} y={base - h + 6} width="2.2" height="3.4" />);
        return <rect key={`b${i}`} x={x} y={base - h} width={w} height={h} />;
      })}
      <g className="a-win-fill">{windows}</g>
    </g>
  );
}

function Figure({ x, y, s = 1, cloak = false }: { x: number; y: number; s?: number; cloak?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-12.5" r="2.3" />
      {cloak ? <path d="M-2 -10 Q0 -12 2 -10 L5.5 0 L-5.5 0Z" /> : <path d="M-2.4 0 L-1.8 -9.4 Q0 -10.8 1.8 -9.4 L2.4 0Z" />}
    </g>
  );
}

function Torch({ id, x, y }: { id: string; x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="9" fill={`url(#${id}-glow)`} />
      <ellipse className="a-win-fill" cx={x} cy={y} rx="1.5" ry="2.4" />
    </g>
  );
}

function Wolf({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0 q4 -6 11 -4 l4 -3 l1 3 q4 1 5 4 l-1 3 q-3 0 -5 2 l-1 4 h-2 l0 -4 h-6 l-1 4 h-2 l1 -4 q-3 0 -5 -1 l-2 5 h-2 l2 -6 q-1 -2 1 -3z" />;
}

/** A row of stepped Flemish gables, for the house in Antwerp. */
function Gable({ x, w, y }: { x: number; w: number; y: number }) {
  const m = x + w / 2;
  return <polygon points={`${x},${y} ${x},${y - 5} ${x + 8},${y - 5} ${x + 8},${y - 10} ${x + 16},${y - 10} ${x + 16},${y - 15} ${m},${y - 15} ${m},${y - 15} ${x + w - 16},${y - 15} ${x + w - 16},${y - 10} ${x + w - 8},${y - 10} ${x + w - 8},${y - 5} ${x + w},${y - 5} ${x + w},${y}`} />;
}

/** The wagon on the mountain road at the end of the day: the Count's box, the sun on the rim, and the hunters on the ridge. `two` puts a second figure on the wagon. */
function WagonPass({ id, two }: { id: string; two?: boolean }) {
  return (
    <>
      <circle cx="64" cy="76" r="44" fill={`url(#${id}-glow)`} />
      <circle className="a-win-fill" cx="64" cy="72" r="15" />
      <path className="a-far" d="M0 96 L40 70 L90 90 L150 66 L220 94 L400 78 V120 H0Z" />
      <g className="a-sil">
        <path d="M0 120 V82 L34 74 L70 86 L120 80 L180 98 L400 96 V120Z" />
        <path d="M300 96 L330 74 L370 70 L400 66 V96Z" />
        <g transform="translate(-160 -72) scale(1.7)">
          <rect x="204" y="90" width="34" height="5" />
          <rect x="209" y="82" width="25" height="8" />
          <circle cx="212" cy="98" r="4.4" />
          <circle cx="232" cy="98" r="4.4" />
          <path d="M238 92 q9 -6 18 -4 l5 -5 l2 4 q3 2 2 6 l-2 6 h-2 l1 -5 h-5 l-2 6 h-2 l1 -6 h-8 l-2 6 h-2z" />
          {two && <Figure x={222} y={82} s={0.9} cloak />}
          {two && <Figure x={228} y={82} s={0.85} />}
        </g>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <Figure x={318 + i * 15} y={78 - (i % 2) * 4 - i * 1.5} s={1.25} />
            <path d={`M${318 + i * 15 + 3} ${72 - (i % 2) * 4 - i * 1.5} l4 -9`} className="a-stroke" fill="none" strokeWidth="0.9" />
          </g>
        ))}
      </g>
    </>
  );
}

function StormShip({ id }: { id: string }) {
  void id;
  return (
    <>
      <rect className="a-far" x="0" y="92" width="400" height="28" />
      <g className="a-far" opacity="0.9">
        <ellipse cx="70" cy="22" rx="110" ry="20" />
        <ellipse cx="250" cy="14" rx="130" ry="18" />
        <ellipse cx="370" cy="34" rx="90" ry="16" />
      </g>
      <polyline points="262,6 250,34 262,34 244,66" fill="none" className="a-wave" strokeWidth="2.2" strokeLinejoin="round" />
      <polyline points="262,6 250,34 262,34 244,66" fill="none" className="a-wave" strokeWidth="6" opacity="0.18" strokeLinejoin="round" />
      <Waves y={90} rows={4} />
      <g className="a-sil" transform="rotate(-9 150 92)">
        <path d="M90 92 L214 92 L200 106 L104 106Z" />
        <rect x="140" y="64" width="12" height="28" />
        <rect x="114" y="76" width="64" height="16" />
        <rect x="186" y="46" width="2.4" height="46" />
      </g>
      <g className="a-fog-fill" opacity="0.5" transform="rotate(-9 150 92)">
        <ellipse cx="150" cy="56" rx="10" ry="5" />
        <ellipse cx="166" cy="44" rx="14" ry="6" />
        <ellipse cx="188" cy="34" rx="18" ry="7" />
      </g>
    </>
  );
}

function PlaceArt({ id, place }: { id: string; place: string }) {
  const plate = plateFor(id, place);
  if (plate) return plate;
  switch (place) {
    case "castle":
      return (
        <>
          <Moon id={id} cx={196} cy={34} r={13} />
          <Bats at={[[170, 22, 0.9], [226, 44, 0.7], [352, 40, 0.8]]} />
          <path className="a-far" d="M0 92 L38 66 L64 82 L104 50 L146 80 L186 58 L226 86 L400 70 V120 H0Z" />
          <g className="a-sil">
            <path d="M120 120 L150 92 L186 96 L222 80 L252 66 L330 64 L360 78 L400 74 V120Z" />
            <g transform="translate(262 64)">
              <Castle />
            </g>
            <Pine x={20} y={116} h={46} />
            <Pine x={44} y={118} h={34} />
            <Pine x={12} y={120} h={30} />
            <Pine x={372} y={120} h={34} />
            <Pine x={392} y={120} h={44} />
          </g>
        </>
      );
    case "varna":
      return (
        <>
          <Moon id={id} cx={72} cy={28} r={11} />
          <path className="a-far" d="M0 88 Q60 70 120 86 T250 84 T400 78 V120 H0Z" />
          <rect className="a-far" x="0" y="100" width="290" height="20" />
          <g className="a-sil">
            <rect x="282" y="100" width="118" height="20" />
            <Row base={100} buildings={[[300, 14, 18], [316, 12, 26], [330, 18, 20], [350, 14, 30], [366, 18, 22], [386, 14, 26]]} lit={2} />
            <path d="M322 74 q6 -10 12 0z M326 66 v8" />
            <rect x="112" y="98" width="110" height="3" />
            <path d="M118 100 L216 100 L206 110 L128 110Z" />
            <rect x="143" y="52" width="2" height="48" />
            <rect x="168" y="46" width="2" height="54" />
            <rect x="193" y="54" width="2" height="46" />
            <path d="M270 100 V56 L292 62 M270 70 L292 76" fill="none" className="a-stroke" strokeWidth="1.4" />
          </g>
          <g className="a-moon" opacity="0.8">
            <polygon points="146,58 166,58 166,92 146,92" />
            <polygon points="171,52 191,52 191,92 171,92" />
          </g>
          <Waves y={111} rows={2} />
        </>
      );
    case "sea":
      return (
        <>
          <Moon id={id} cx={96} cy={30} r={12} />
          <rect className="a-far" x="0" y="78" width="400" height="42" />
          <g className="a-moon" opacity="0.55">
            <rect x="86" y="80" width="20" height="2" />
            <rect x="89" y="86" width="14" height="2" />
            <rect x="85" y="92" width="22" height="2" />
            <rect x="91" y="98" width="12" height="2" />
            <rect x="87" y="104" width="18" height="2" />
          </g>
          <Waves y={84} rows={5} />
          <g className="a-sil">
            <path d="M205 92 L295 92 L286 103 L214 103Z" />
            <rect x="231" y="26" width="2.4" height="66" />
            <rect x="265" y="32" width="2.4" height="60" />
            <rect x="212" y="90" width="82" height="2" />
          </g>
          <g className="a-moon" opacity="0.88">
            <polygon points="217,48 247,48 245,88 219,88" />
            <polygon points="222,28 242,28 241,46 223,46" />
            <polygon points="251,52 281,52 279,88 253,88" />
            <polygon points="256,34 276,34 275,50 257,50" />
          </g>
        </>
      );
    case "whitby":
      return (
        <>
          <Moon id={id} cx={306} cy={26} r={12} />
          <Bats at={[[330, 40, 0.7]]} />
          <path className="a-far" d="M0 86 Q90 70 180 88 T400 82 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V44 L70 40 L126 48 L168 84 L214 100 L400 102 V120Z" />
            <path
              fillRule="evenodd"
              d="M14 44 V20 L24 16 L34 22 L46 14 L60 20 L72 14 L84 22 L96 18 V44Z M24 42 V28 Q29 19 34 28 V42Z M44 42 V28 Q49 19 54 28 V42Z M64 42 V28 Q69 19 74 28 V42Z"
            />
            <path fillRule="evenodd" d="M96 44 V12 L104 0 L112 12 V44Z M101 40 V16 Q104 10 107 16 V40Z" />
            <Row base={100} buildings={[[196, 16, 14], [214, 18, 20], [234, 14, 12], [250, 20, 24], [272, 14, 16], [288, 18, 20], [310, 16, 12], [328, 22, 18], [352, 14, 14], [370, 20, 20]]} lit={2} />
            <rect x="244" y="62" width="9" height="40" />
            <polygon points="243,62 248.5,44 254,62" />
            <rect x="350" y="64" width="2" height="36" />
            <rect x="372" y="70" width="2" height="30" />
          </g>
          <Waves y={108} rows={2} />
        </>
      );
    case "london": {
      const skyline: Building[] = [[0, 22, 26], [22, 16, 38], [38, 20, 30], [58, 14, 44], [72, 18, 32], [92, 16, 40], [150, 18, 34], [168, 14, 46], [182, 20, 30], [202, 16, 40], [218, 22, 28], [284, 16, 42], [300, 20, 30], [320, 14, 48], [334, 22, 34], [356, 18, 40], [374, 26, 30]];
      return (
        <>
          <Moon id={id} cx={46} cy={28} r={10} />
          <g className="a-sil">
            <rect x="0" y="96" width="400" height="24" />
            <Row base={96} buildings={skyline} lit={2} />
            <polygon points="60,52 65,34 70,52" />
            <polygon points="168,50 175,26 182,50" />
            <rect x="124" y="24" width="18" height="72" />
            <polygon points="122,24 133,4 144,24" />
            <rect x="120" y="60" width="26" height="4" />
            <rect x="244" y="70" width="34" height="26" />
            <path d="M246 70 Q261 36 276 70Z" />
            <rect x="259" y="38" width="4" height="9" />
            <rect x="260" y="30" width="2" height="9" />
            <rect x="257" y="33" width="8" height="1.6" />
          </g>
          <circle className="a-win-fill" cx="133" cy="38" r="5" />
          <rect x="0" y="80" width="400" height="40" fill={`url(#${id}-fog)`} />
        </>
      );
    }
    case "carfax":
      return (
        <>
          <Moon id={id} cx={226} cy={28} r={12} />
          <Bats at={[[200, 24, 0.8], [250, 42, 0.7]]} />
          <path className="a-far" d="M0 84 Q50 74 100 86 T220 84 T330 80 T400 84 V120 H0Z" />
          <g className="a-sil">
            <rect x="296" y="52" width="104" height="44" />
            <rect x="290" y="46" width="112" height="6" />
            <rect x="66" y="66" width="48" height="30" />
            <polygon points="62,66 90,48 118,66" />
            <rect x="122" y="40" width="12" height="56" />
            <polygon points="120,40 128,6 136,40" />
            <rect x="166" y="58" width="94" height="38" />
            <polygon points="158,58 213,30 268,58" />
            <rect x="188" y="20" width="7" height="18" />
            <rect x="236" y="22" width="7" height="18" />
            <rect x="0" y="92" width="400" height="28" />
            <rect x="0" y="88" width="400" height="4" />
            <rect x="40" y="82" width="8" height="10" />
            <rect x="150" y="82" width="8" height="10" />
            <rect x="274" y="82" width="8" height="10" />
            <path d="M16 120 V78 M16 96 L4 84 M16 90 L30 74 M16 104 L28 94 M30 74 L36 66 M4 84 L-2 80" fill="none" className="a-stroke" strokeWidth="2.4" />
          </g>
          <g className="a-win-fill">
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3, 4, 5].map((c) => <rect key={`${r}${c}`} x={304 + c * 16} y={58 + r * 11} width="5" height="6" opacity={(r + c) % 4 === 0 ? 1 : 0.55} />)
            )}
          </g>
        </>
      );
    case "piccadilly": {
      const houses = [];
      for (let i = 0; i < 7; i++) {
        const x = i * 58 - 6;
        const h = 62 + ((i * 17) % 22);
        houses.push(
          <g key={i}>
            <rect x={x} y={102 - h} width="56" height={h} />
            <rect x={x - 2} y={102 - h - 3} width="60" height="4" />
            <rect x={x + 10} y={102 - h - 12} width="5" height="10" />
            <rect x={x + 34} y={102 - h - 10} width="5" height="8" />
          </g>
        );
      }
      const wins = [];
      for (let i = 0; i < 7; i++) {
        const x = i * 58 - 6;
        const h = 62 + ((i * 17) % 22);
        for (let r = 0; r < 3; r++)
          for (let c = 0; c < 3; c++) wins.push(<rect key={`${i}${r}${c}`} x={x + 8 + c * 15} y={102 - h + 8 + r * 17} width="6" height="9" opacity={(i + r + c) % 3 === 0 ? 1 : 0.0} />);
      }
      return (
        <>
          <Moon id={id} cx={330} cy={20} r={9} />
          <g className="a-sil">{houses}</g>
          <g className="a-win-fill">{wins}</g>
          <rect className="a-sil" x="0" y="100" width="400" height="20" />
          <circle cx="372" cy="62" r="30" fill={`url(#${id}-glow)`} />
          <g className="a-sil">
            <rect x="370" y="60" width="3" height="46" />
            <rect x="365" y="52" width="13" height="9" />
          </g>
          <rect className="a-win-fill" x="367" y="54" width="9" height="6" />
          <rect x="0" y="82" width="400" height="38" fill={`url(#${id}-fog)`} />
        </>
      );
    }
    case "eastend":
      return (
        <>
          <Moon id={id} cx={352} cy={24} r={9} />
          <g className="a-sil">
            <path d="M0 120 V84 L20 70 L34 84 L52 66 L70 84 L96 74 L120 92 L150 70 L172 88 L200 62 L224 84 L252 72 L280 90 L310 66 L340 84 L370 72 L400 86 V120Z" />
            <rect x="40" y="46" width="6" height="24" />
            <rect x="140" y="44" width="6" height="28" />
            <rect x="196" y="38" width="6" height="26" />
            <rect x="304" y="42" width="6" height="26" />
            <path d="M20 106 Q60 112 100 104" fill="none" className="a-stroke" strokeWidth="1" />
          </g>
          <g className="a-moon" opacity="0.35">
            <path d="M43 44 q-6 -8 2 -14 q8 -6 0 -14" fill="none" className="a-wave" strokeWidth="1.6" />
            <path d="M143 42 q-6 -8 2 -14 q8 -6 0 -14" fill="none" className="a-wave" strokeWidth="1.6" />
          </g>
          <g className="a-win-fill">
            <rect x="60" y="94" width="5" height="7" />
            <rect x="162" y="96" width="5" height="7" />
            <rect x="262" y="94" width="5" height="7" />
            <rect x="350" y="96" width="5" height="7" />
          </g>
          <rect x="0" y="84" width="400" height="36" fill={`url(#${id}-fog)`} />
        </>
      );
    case "end-ENDING_1A": {
      return (
        <>
          <Moon id={id} cx={340} cy={26} r={9} />
          <path className="a-far" d="M0 100 L30 84 L60 96 L100 78 L140 96 L190 82 L240 98 L300 80 L400 96 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V92 L28 78 L50 92 L84 74 L112 92 L150 80 L184 94 L220 76 L256 92 L292 80 L330 94 L366 78 L400 92 V120Z" />
            <rect x="60" y="56" width="6" height="22" />
            <rect x="226" y="52" width="6" height="26" />
            <rect x="88" y="78" width="48" height="42" />
            <polygon points="84,78 112,60 140,78" />
          </g>
          <circle cx="112" cy="92" r="26" fill={`url(#${id}-glow)`} />
          <rect className="a-win-fill" x="107" y="87" width="10" height="12" />
          <rect x="0" y="84" width="400" height="36" fill={`url(#${id}-fog)`} />
        </>
      );
    }
    case "end-ENDING_1B":
      return (
        <>
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.7" />
          <rect className="a-far" x="0" y="84" width="400" height="36" />
          <Waves y={92} rows={3} />
          <g className="a-sil">
            <path d="M120 86 L220 86 L210 98 L130 98Z" />
            <rect x="160" y="62" width="9" height="24" />
            <rect x="140" y="74" width="50" height="12" />
            <rect x="204" y="52" width="2.2" height="34" />
            <rect x="296" y="88" width="104" height="6" />
            <rect x="302" y="94" width="3" height="16" />
            <rect x="340" y="94" width="3" height="16" />
            <rect x="380" y="94" width="3" height="16" />
            {[0, 1, 2, 3, 4].map((i) => (
              <Figure key={i} x={318 + i * 13} y={88} s={0.95} />
            ))}
          </g>
          <g className="a-fog-fill" opacity="0.45">
            <ellipse cx="172" cy="52" rx="10" ry="5" />
            <ellipse cx="188" cy="40" rx="14" ry="6" />
            <ellipse cx="208" cy="30" rx="18" ry="7" />
          </g>
          <Torch id={id} x={366} y={76} />
        </>
      );
    case "end-ENDING_1C":
      return <WagonPass id={id} />;
    case "end-ENDING_2B":
      return <WagonPass id={id} two />;
    case "crypt":
    case "end-ENDING_1D":
    case "end-ENDING_CRISIS_STRENGTH": {
      const closed = place === "end-ENDING_CRISIS_STRENGTH";
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <path className="a-far" d="M60 120 V50 Q60 12 130 12 H270 Q340 12 340 50 V120Z" />
          <rect className="a-sil" x="0" y="100" width="400" height="20" />
          <polygon className="a-moon" opacity={closed ? 0.2 : 0.12} points={closed ? "250,0 272,0 236,98 190,98" : "190,0 206,0 236,100 150,100"} />
          <path className="a-sil" d="M150 98 L168 76 H232 L250 98Z" />
          {closed ? <rect className="a-sil" x="166" y="70" width="68" height="7" /> : <path className="a-sil" d="M236 74 L262 62 L270 66 L246 78Z" />}
          {closed && (
            <g className="a-moon" opacity="0.6">
              <circle cx="204" cy="34" r="1" />
              <circle cx="216" cy="52" r="0.8" />
              <circle cx="226" cy="40" r="1.1" />
              <circle cx="238" cy="62" r="0.8" />
              <circle cx="212" cy="70" r="0.9" />
            </g>
          )}
          {!closed && (
            <g className="a-win-fill">
              <circle cx="300" cy="46" r="3" />
              <rect x="299" y="49" width="2" height="12" />
            </g>
          )}
        </>
      );
    }
    case "end-ENDING_2A": {
      const houses = [];
      const wins = [];
      for (let i = 0; i < 6; i++) {
        const x = i * 68 - 8;
        const y = 56 + (i % 3) * 7;
        houses.push(<rect key={`r${i}`} x={x} y={y} width="64" height={100 - y} />, <Gable key={`g${i}`} x={x} w={64} y={y} />);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) wins.push(<rect key={`${i}${r}${c}`} x={x + 8 + c * 18} y={y + 8 + r * 11} width="6" height="7" opacity={(i + r * 2 + c) % 3 === 2 ? 0.35 : 1} />);
      }
      return (
        <>
          <Moon id={id} cx={360} cy={22} r={8} />
          <g className="a-sil">
            {houses}
            <rect x="0" y="100" width="400" height="20" />
          </g>
          <g className="a-win-fill">{wins}</g>
          <rect className="a-far" x="0" y="96" width="400" height="24" />
          <g className="a-win-fill" opacity="0.28">
            <rect x="40" y="104" width="6" height="3" />
            <rect x="160" y="106" width="6" height="3" />
            <rect x="270" y="104" width="6" height="3" />
          </g>
          <Waves y={104} rows={2} />
          <path className="a-sil" d="M150 104 L196 104 L190 110 L156 110Z" />
        </>
      );
    }
    case "end-ENDING_2C":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <path className="a-far" d="M30 120 V54 Q30 14 100 14 H300 Q370 14 370 54 V120Z" />
          <rect className="a-win-fill" opacity="0.22" x="170" y="30" width="60" height="70" />
          <g className="a-win-fill" opacity="0.9">
            <rect x="188" y="40" width="24" height="58" />
          </g>
          <g className="a-sil">
            <rect x="0" y="100" width="400" height="20" />
            <Figure x={199} y={98} s={0.9} />
            <Figure x={205} y={98} s={0.9} />
            <Figure x={193} y={98} s={0.9} />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Figure key={i} x={52 + i * 36 + (i > 4 ? 28 : 0) * 1} y={116} s={2.1} />
            ))}
          </g>
          <Torch id={id} x={199} y={60} />
        </>
      );
    case "end-ENDING_2D":
      return (
        <>
          <Moon id={id} cx={300} cy={26} r={10} />
          <path className="a-far" d="M0 90 Q100 80 200 92 T400 88 V120 H0Z" />
          <path className="a-far" d="M60 120 Q140 98 250 96 Q330 94 400 100 V120Z" opacity="0.7" />
          <g className="a-sil">
            <rect x="10" y="50" width="70" height="52" />
            <polygon points="6,50 45,28 84,50" />
            <rect x="26" y="14" width="7" height="18" />
            <rect x="0" y="100" width="400" height="20" />
            <rect x="228" y="70" width="5" height="32" />
            <rect x="262" y="70" width="5" height="32" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Figure key={i} x={110 + i * 30} y={108 - i * 1.6} s={1.7 - i * 0.12} />
            ))}
          </g>
          <rect className="a-win-fill" x="38" y="76" width="14" height="26" />
          <circle cx="45" cy="92" r="26" fill={`url(#${id}-glow)`} />
        </>
      );
    case "end-ENDING_3A":
      return <StormShip id={id} />;
    case "end-ENDING_3B":
      return (
        <>
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.55" />
          <path className="a-far" d="M0 90 Q100 80 200 92 T400 88 V120 H0Z" />
          <g className="a-sil">
            <rect x="20" y="52" width="64" height="48" />
            <polygon points="14,52 52,28 90,52" />
            <rect x="96" y="26" width="12" height="74" />
            <polygon points="94,26 102,2 110,26" />
            <rect x="0" y="100" width="400" height="20" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Figure key={i} x={170 + i * 36} y={110 - (i % 2) * 3} s={1.7} />
            ))}
            <path d="M118 100 L128 82 H152 L160 100Z" opacity="0.0" />
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <Torch key={i} id={id} x={186 + i * 44} y={86 - (i % 2) * 3} />
          ))}
        </>
      );
    case "end-ENDING_3C":
      return (
        <>
          <Moon id={id} cx={86} cy={30} r={12} />
          <path className="a-far" d="M0 88 L40 66 L90 84 L150 62 L220 88 L400 72 V120 H0Z" />
          <g className="a-sil">
            <path d="M150 120 L190 86 L240 78 L270 62 L330 60 L370 76 L400 72 V120Z" />
            <g transform="translate(274 62) scale(0.9)">
              <Castle />
            </g>
            <rect x="0" y="104" width="400" height="16" />
            <Figure x={108} y={112} s={1.9} cloak />
            <Figure x={130} y={112} s={1.9} />
            <path d="M133 100 l5 -12" className="a-stroke" fill="none" strokeWidth="1.2" />
          </g>
          <ellipse cx="119" cy="110" rx="40" ry="7" fill="none" className="a-wave" strokeWidth="1.8" strokeDasharray="1.6 2.6" />
        </>
      );
    case "end-ENDING_3D": {
      const skyline: Building[] = [[0, 22, 40], [22, 16, 52], [38, 20, 44], [58, 14, 58], [92, 16, 54], [150, 18, 48], [168, 14, 60], [182, 20, 44], [202, 16, 54], [284, 16, 56], [300, 20, 44], [320, 14, 62], [334, 22, 48], [356, 18, 54], [374, 26, 44]];
      return (
        <>
          <Moon id={id} cx={46} cy={26} r={9} />
          <g className="a-sil">
            <Row base={100} buildings={skyline} lit={3} />
            <rect x="214" y="60" width="38" height="40" />
            <polygon points="210,60 233,38 256,60" />
            <path d="M233 38 l-9 -22 M233 38 l9 -22" className="a-stroke" fill="none" strokeWidth="1.6" />
            <Figure x={233} y={42} s={2.6} cloak />
            <rect x="0" y="96" width="400" height="24" />
            <Wolf x={30} y={112} s={1.7} />
            <Wolf x={110} y={114} s={1.9} />
            <Wolf x={300} y={113} s={1.7} />
            <Wolf x={350} y={115} s={1.5} />
          </g>
          <rect x="0" y="74" width="400" height="46" fill={`url(#${id}-fog)`} />
        </>
      );
    }
    case "end-ENDING_CRISIS_SECRECY":
      return (
        <>
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.5" />
          <path className="a-far" d="M0 86 Q100 78 200 88 T400 84 V120 H0Z" />
          <g className="a-sil">
            <rect x="0" y="100" width="400" height="20" />
            <rect x="120" y="40" width="8" height="62" />
            <rect x="272" y="40" width="8" height="62" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <rect key={i} x={130 + i * 18} y="44" width="1.8" height="58" />
            ))}
            <rect x="120" y="44" width="160" height="2" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <Figure key={i} x={20 + i * 38 + (i % 2) * 6} y={114 + (i % 3)} s={1.6} />
            ))}
            <Wolf x={160} y={116} s={0.9} />
            <Wolf x={236} y={117} s={0.85} />
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <Torch key={i} id={id} x={42 + i * 82} y={84 - (i % 2) * 6} />
          ))}
        </>
      );
    case "end-ENDING_CRISIS_DOMINION":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <path className="a-far" d="M30 120 V54 Q30 14 100 14 H300 Q370 14 370 54 V120Z" />
          <g className="a-sil">
            <rect x="0" y="102" width="400" height="18" />
            <rect x="176" y="86" width="48" height="16" />
            <rect x="320" y="38" width="22" height="64" />
          </g>
          <circle cx="200" cy="80" r="30" fill={`url(#${id}-glow)`} />
          <g className="a-win-fill">
            <rect x="198" y="74" width="4" height="12" />
            <ellipse cx="200" cy="72" rx="1.6" ry="3" />
          </g>
          <rect className="a-moon" opacity="0.16" x="326" y="42" width="10" height="58" />
          <g className="a-sil">
            <Figure x={331} y={102} s={1.1} />
            <Figure x={337} y={102} s={1.1} />
          </g>
        </>
      );
    case "dawn":
      return (
        <>
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} />
          <path className="a-far" d="M0 98 L40 82 L70 92 L116 70 L160 90 L206 76 L250 94 L400 80 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V102 L90 98 L190 104 L290 96 L400 102 V120Z" />
            <g transform="translate(300 98) scale(0.62)">
              <Castle />
            </g>
            <Pine x={30} y={112} h={34} />
            <Pine x={54} y={114} h={26} />
            <Pine x={370} y={114} h={30} />
          </g>
          <Bats at={[[120, 36, 0.8], [146, 50, 0.6]]} />
        </>
      );
    default:
      return (
        <>
          <Moon id={id} cx={300} cy={32} r={13} />
          <path className="a-far" d="M0 92 L60 70 L120 88 L190 62 L260 88 L330 70 L400 90 V120 H0Z" />
          <path className="a-sil" d="M0 120 V100 L80 94 L200 102 L320 94 L400 100 V120Z" />
        </>
      );
  }
}

/** Rows of books on a shelf unit from x to x+w: the heights are fixed by position, so the picture never changes. */
function Shelves({ x, w, top, bottom }: { x: number; w: number; top: number; bottom: number }) {
  const rows = Math.floor((bottom - top) / 16);
  const out: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const y = top + r * 16 + 14;
    out.push(<rect key={`s${r}`} className="a-far" x={x} y={y} width={w} height="1.6" />);
    let bx = x + 2;
    for (let i = 0; bx < x + w - 4; i++) {
      const bw = 2.2 + ((i * 7 + r * 3) % 4);
      const bh = 7 + ((i * 5 + r * 2) % 6);
      out.push(<rect key={`b${r}-${i}`} className="a-far" x={bx} y={y - bh} width={bw} height={bh} opacity={0.55 + ((i + r) % 3) * 0.15} />);
      bx += bw + 0.8;
    }
  }
  return <g>{out}</g>;
}

/** A tall arched window, lit from outside, with its mullions. */
function ArchWindow({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <path className="a-moon" opacity="0.85" d={`M${x} ${y + h} V${y + w / 2} Q${x} ${y} ${x + w / 2} ${y} Q${x + w} ${y} ${x + w} ${y + w / 2} V${y + h}Z`} />
      <path className="a-stroke" fill="none" strokeWidth="1.6" d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.45} H${x + w}`} />
    </g>
  );
}

/** The plates for rooms (a study, a library, a bedchamber, a ward, a hold, a tomb, an opera box, a chapel, a luggage van), for open ground (the heath, a river, a road, the ring on the pass, a quay) and for Mina's fifteen endings. Null for any other place. */
function plateFor(id: string, place: string): ReactNode {
  switch (place) {
    case "study":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <rect className="a-far" x="96" y="0" width="212" height="104" />
          <Shelves x={0} w={92} top={4} bottom={100} />
          <Shelves x={308} w={92} top={4} bottom={100} />
          <ArchWindow x={126} y={16} w={48} h={62} />
          <rect className="a-sil" x="206" y="20" width="56" height="38" />
          <path className="a-wave" fill="none" strokeWidth="1" opacity="0.6" d="M212 30 H256 M212 38 H250 M212 46 H258" />
          <polygon className="a-moon" opacity="0.1" points="126,78 174,78 214,104 90,104" />
          <circle cx="268" cy="70" r="34" fill={`url(#${id}-glow)`} />
          <g className="a-sil">
            <rect x="112" y="82" width="196" height="7" />
            <rect x="120" y="89" width="6" height="16" />
            <rect x="296" y="89" width="6" height="16" />
            <polygon points="258,70 278,70 274,62 262,62" />
            <rect x="0" y="104" width="400" height="16" />
            <Figure x={190} y={82} s={1.5} cloak />
          </g>
          <rect className="a-win-fill" x="264" y="72" width="8" height="10" />
        </>
      );
    case "library":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <rect className="a-far" x="130" y="0" width="140" height="104" opacity="0.5" />
          <Shelves x={0} w={130} top={2} bottom={104} />
          <Shelves x={270} w={130} top={2} bottom={104} />
          <ArchWindow x={160} y={10} w={80} h={72} />
          <path className="a-stroke" fill="none" strokeWidth="1.6" d="M96 100 L112 8 M110 100 L126 8 M100 80 H116 M103 60 H119 M106 40 H122 M108 22 H124" />
          <polygon className="a-moon" opacity="0.1" points="160,82 240,82 290,104 110,104" />
          <circle cx="232" cy="74" r="30" fill={`url(#${id}-glow)`} />
          <g className="a-sil">
            <rect x="150" y="84" width="104" height="6" />
            <rect x="158" y="90" width="5" height="16" />
            <rect x="241" y="90" width="5" height="16" />
            <rect x="0" y="104" width="400" height="16" />
          </g>
          <path className="a-moon" opacity="0.85" d="M178 84 L198 79 L218 84 L198 86Z" />
          <rect className="a-win-fill" x="229" y="76" width="5" height="8" />
        </>
      );
    case "chamber":
      return (
        <>
          <rect className="a-far" x="0" y="0" width="400" height="120" />
          <ArchWindow x={44} y={14} w={56} h={70} />
          <polygon className="a-moon" opacity="0.1" points="44,84 100,84 160,104 14,104" />
          <g className="a-sil">
            <path d="M32 8 Q46 40 38 92 H50 Q58 44 56 8Z" />
            <path d="M112 8 Q98 40 106 92 H94 Q86 44 88 8Z" />
            <rect x="0" y="100" width="400" height="20" />
            <rect x="236" y="70" width="150" height="30" />
            <rect x="378" y="46" width="14" height="54" />
            <rect x="232" y="62" width="6" height="38" />
            <rect x="192" y="76" width="26" height="3" />
            <rect x="202" y="79" width="3" height="24" />
            <rect x="311" y="16" width="3" height="26" />
            <rect x="304" y="22" width="17" height="3" />
          </g>
          <rect className="a-moon" opacity="0.55" x="346" y="63" width="30" height="9" rx="3" />
          <circle cx="205" cy="70" r="26" fill={`url(#${id}-glow)`} />
          <rect className="a-win-fill" x="203" y="68" width="3" height="7" />
        </>
      );
    case "asylum":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <polygon className="a-far" opacity="0.55" points="0,0 170,34 170,90 0,120" />
          <polygon className="a-far" opacity="0.55" points="400,0 230,34 230,90 400,120" />
          <polygon className="a-far" opacity="0.35" points="0,120 170,90 230,90 400,120" />
          <rect className="a-far" x="170" y="34" width="60" height="56" />
          <rect className="a-sil" x="188" y="44" width="24" height="46" />
          <rect className="a-win-fill" x="195" y="52" width="10" height="12" />
          <path className="a-stroke" fill="none" strokeWidth="1" d="M198 52 V64 M202 52 V64" />
          <g className="a-sil">
            <polygon points="36,22 72,30 72,100 36,110" />
            <polygon points="100,34 124,38 124,92 100,98" />
            <polygon points="364,22 328,30 328,100 364,110" />
            <polygon points="300,34 276,38 276,92 300,98" />
          </g>
          <g className="a-win-fill" opacity="0.8">
            <polygon points="46,36 62,38 62,50 46,48" />
            <polygon points="354,36 338,38 338,50 354,48" />
          </g>
          <path className="a-stroke" fill="none" strokeWidth="1" d="M0 0 H400" />
          <Torch id={id} x={200} y={22} />
          <g className="a-sil">
            <Figure x={200} y={90} s={0.8} />
          </g>
        </>
      );
    case "hold":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <g className="a-stroke" fill="none" strokeWidth="3" opacity="0.5">
            <path d="M20 0 Q70 60 20 120" />
            <path d="M70 0 Q110 60 70 120" />
            <path d="M330 0 Q290 60 330 120" />
            <path d="M380 0 Q340 60 380 120" />
          </g>
          <polygon className="a-moon" opacity="0.14" points="170,0 230,0 270,104 130,104" />
          <rect className="a-far" x="0" y="104" width="400" height="16" opacity="0.6" />
          <g className="a-far">
            <rect x="60" y="84" width="40" height="20" />
            <rect x="120" y="70" width="44" height="34" />
            <rect x="164" y="82" width="36" height="22" />
            <rect x="206" y="64" width="52" height="40" />
            <rect x="262" y="84" width="30" height="20" />
          </g>
          <path className="a-wave" fill="none" strokeWidth="1" opacity="0.4" d="M120 70 L164 104 M164 70 L120 104 M206 64 L258 104 M258 64 L206 104" />
          <path className="a-stroke" fill="none" strokeWidth="1" d="M330 0 V56" />
          <Torch id={id} x={330} y={60} />
        </>
      );
    case "tomb":
      return (
        <>
          <Moon id={id} cx={330} cy={28} r={9} />
          <Bats at={[[300, 20, 0.7], [270, 40, 0.6]]} />
          <path className="a-far" d="M0 96 Q80 84 160 94 T320 92 T400 96 V120 H0Z" />
          <g className="a-sil">
            <rect x="120" y="44" width="160" height="76" />
            <polygon points="110,44 200,20 290,44" />
            <rect x="198" y="6" width="3" height="16" />
            <rect x="193" y="11" width="13" height="3" />
            <rect x="0" y="104" width="400" height="16" />
            <rect x="160" y="98" width="80" height="6" />
            <rect x="150" y="104" width="100" height="4" />
            <Pine x={40} y={110} h={56} />
            <Pine x={66} y={112} h={40} />
            <Pine x={350} y={112} h={48} />
            <rect x="320" y="94" width="8" height="12" />
            <rect x="344" y="96" width="8" height="10" />
          </g>
          <path className="a-far" d="M170 98 V68 Q170 54 200 54 Q230 54 230 68 V98Z" />
          <polygon className="a-sil" points="170,98 170,68 184,64 184,96" />
          <rect className="a-moon" opacity="0.5" x="188" y="82" width="38" height="8" />
          <Torch id={id} x={208} y={76} />
        </>
      );
    case "opera":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <rect className="a-far" x="0" y="0" width="400" height="84" opacity="0.8" />
          <path className="a-far" d="M0 0 H400 V16 Q350 36 300 16 Q250 36 200 16 Q150 36 100 16 Q50 36 0 16Z" />
          <rect className="a-win-fill" x="120" y="50" width="160" height="30" opacity="0.22" />
          <path className="a-stroke" fill="none" strokeWidth="1.4" d="M200 0 V30 M184 36 H216" />
          <Torch id={id} x={200} y={38} />
          <g className="a-far" opacity="0.7">
            <rect x="0" y="44" width="70" height="3" />
            <rect x="330" y="44" width="70" height="3" />
            <rect x="0" y="60" width="52" height="3" />
            <rect x="348" y="60" width="52" height="3" />
          </g>
          <g className="a-sil">
            <Figure x={200} y={80} s={1.1} cloak />
            <rect x="0" y="84" width="400" height="36" />
            {Array.from({ length: 14 }, (_, i) => (
              <circle key={i} cx={14 + i * 28} cy={96 + (i % 2) * 3} r="5" />
            ))}
          </g>
          <rect className="a-far" x="0" y="82" width="400" height="5" />
          <g className="a-sil">
            <Figure x={338} y={116} s={1.7} cloak />
          </g>
        </>
      );
    case "chapel":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          {[40, 170, 300].map((x) => (
            <path key={x} className="a-far" d={`M${x} 104 V44 Q${x} 14 ${x + 30} 14 Q${x + 60} 14 ${x + 60} 44 V104 H${x + 50} V48 Q${x + 50} 24 ${x + 30} 24 Q${x + 10} 24 ${x + 10} 48 V104Z`} />
          ))}
          <polygon className="a-moon" opacity="0.16" points="190,0 230,0 270,104 150,104" />
          <rect className="a-far" x="0" y="104" width="400" height="16" opacity="0.5" />
          <g className="a-far">
            <rect x="110" y="88" width="40" height="16" />
            <rect x="158" y="92" width="30" height="12" />
            <rect x="210" y="86" width="44" height="18" />
            <rect x="262" y="92" width="30" height="12" />
          </g>
          <Bats at={[[120, 30, 0.8], [250, 22, 0.7], [320, 50, 0.6]]} />
        </>
      );
    case "train":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <rect className="a-far" x="0" y="0" width="400" height="104" opacity="0.45" />
          <g className="a-moon" opacity="0.5">
            <rect x="46" y="22" width="84" height="28" />
            <rect x="270" y="22" width="84" height="28" />
          </g>
          <g className="a-stroke" fill="none" strokeWidth="1.6">
            {[58, 72, 86, 100, 114].map((x) => (
              <path key={x} d={`M${x} 22 V50`} />
            ))}
            {[282, 296, 310, 324, 338].map((x) => (
              <path key={x} d={`M${x} 22 V50`} />
            ))}
          </g>
          <g className="a-far">
            <rect x="70" y="72" width="62" height="32" />
            <rect x="136" y="82" width="44" height="22" />
            <rect x="220" y="66" width="70" height="38" />
            <polygon points="214,66 226,56 296,56 296,66" />
          </g>
          <path className="a-wave" fill="none" strokeWidth="1" opacity="0.4" d="M70 72 L132 104 M132 72 L70 104" />
          <path className="a-stroke" fill="none" strokeWidth="1" d="M200 0 V30" />
          <Torch id={id} x={200} y={34} />
          <rect className="a-sil" x="0" y="104" width="400" height="16" />
          <path className="a-wave" fill="none" strokeWidth="1" opacity="0.5" d="M0 110 H60 M90 110 H180 M210 110 H330 M350 110 H400" />
        </>
      );
    case "heath":
      return (
        <>
          <Moon id={id} cx={300} cy={30} r={11} />
          <path className="a-far" d="M0 88 Q100 76 200 88 T400 84 V120 H0Z" />
          <g className="a-win-fill" opacity="0.85">
            {[16, 30, 44, 60, 76, 92, 110, 128].map((x, i) => (
              <rect key={x} x={x} y={86 + (i % 3)} width="2" height="2" />
            ))}
          </g>
          <g className="a-sil">
            <path d="M0 120 V100 Q120 92 220 100 T400 98 V120Z" />
            <path d="M60 100 V70 M60 84 L48 74 M60 78 L72 66 M60 90 L74 82" fill="none" className="a-stroke" strokeWidth="2.2" />
            <path d="M330 100 V64 M330 80 L316 68 M330 72 L346 60 M330 88 L344 80" fill="none" className="a-stroke" strokeWidth="2.2" />
            <Wolf x={170} y={104} s={1.6} />
          </g>
          <rect x="0" y="84" width="400" height="36" fill={`url(#${id}-fog)`} />
          <Bats at={[[120, 30, 0.7], [220, 46, 0.6]]} />
        </>
      );
    case "river":
      return (
        <>
          <Moon id={id} cx={90} cy={28} r={10} />
          <path className="a-far" d="M0 74 Q100 64 200 72 T400 68 V120 H0Z" />
          <Waves y={82} rows={5} />
          <g className="a-sil">
            <path d="M0 74 Q20 56 14 38 M24 74 Q42 58 36 40 M370 72 Q386 56 380 40 M392 72 Q400 60 398 46" fill="none" className="a-stroke" strokeWidth="1.8" />
            <path d="M250 92 L336 92 L328 100 L258 100Z" />
            <rect x="268" y="80" width="40" height="12" />
            <rect x="272" y="68" width="3" height="12" />
            <path d="M262 94 L246 106 M322 94 L338 106" fill="none" className="a-stroke" strokeWidth="1.4" />
            <path d="M100 94 L174 94 L166 103 L108 103Z" />
            <rect x="124" y="78" width="3" height="16" />
            <rect x="112" y="84" width="18" height="10" />
            <Figure x={152} y={94} s={0.8} />
            <Figure x={162} y={94} s={0.8} />
          </g>
          <g className="a-fog-fill" opacity="0.4">
            <ellipse cx="126" cy="66" rx="14" ry="5" />
            <ellipse cx="138" cy="56" rx="18" ry="6" />
          </g>
        </>
      );
    case "road":
      return (
        <>
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.4" />
          <path className="a-far" d="M0 84 L60 66 L130 82 L210 60 L290 80 L400 64 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V100 Q120 90 220 98 T400 94 V120Z" />
            <path d="M0 108 L400 100 L400 106 L0 114Z" opacity="0.6" />
            <rect x="170" y="78" width="46" height="16" />
            <rect x="176" y="68" width="30" height="10" />
            <circle cx="180" cy="98" r="7" />
            <circle cx="208" cy="98" r="7" />
            <Figure x={236} y={98} s={1} />
            <Figure x={252} y={98} s={1} />
            <Figure x={146} y={100} s={1} />
            <Pine x={40} y={112} h={50} />
            <Pine x={66} y={114} h={38} />
            <Pine x={350} y={110} h={46} />
            <Pine x={376} y={112} h={36} />
          </g>
          <path className="a-stroke" fill="none" strokeWidth="1.2" d="M342 70 L356 64" />
        </>
      );
    case "ring":
      return (
        <>
          <Moon id={id} cx={316} cy={26} r={10} />
          <path className="a-far" d="M0 88 L60 70 L130 86 L210 66 L290 86 L400 72 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V102 Q120 94 220 102 T400 100 V120Z" />
            <Wolf x={36} y={106} s={1.5} />
            <Wolf x={90} y={104} s={1.4} />
            <Wolf x={300} y={106} s={1.5} />
            <Wolf x={350} y={104} s={1.4} />
            <Figure x={188} y={104} s={1.3} />
            <Figure x={206} y={104} s={1.3} />
            <Figure x={197} y={106} s={1.1} cloak />
            <rect x="228" y="62" width="30" height="42" />
            <polygon points="224,62 243,48 262,62" />
          </g>
          <ellipse className="a-wave" fill="none" strokeWidth="1.8" cx="198" cy="106" rx="46" ry="9" opacity="0.9" />
          <g className="a-moon" opacity="0.75">
            <Figure x={120} y={98} s={1.4} cloak />
            <Figure x={136} y={96} s={1.4} cloak />
            <Figure x={152} y={98} s={1.4} cloak />
          </g>
          <Torch id={id} x={262} y={90} />
        </>
      );
    case "quay":
      return (
        <>
          <Moon id={id} cx={330} cy={26} r={9} />
          <path className="a-far" d="M0 84 H400 V120 H0Z" />
          <Waves y={98} rows={3} />
          <g className="a-sil">
            <rect x="0" y="86" width="400" height="6" />
            <rect x="170" y="62" width="130" height="24" />
            <path d="M160 86 L310 86 L296 98 L176 98Z" />
            <rect x="210" y="30" width="9" height="32" />
            <rect x="260" y="42" width="2.4" height="20" />
            <rect x="30" y="40" width="3" height="46" />
            <path d="M30 40 L96 44 L96 52" fill="none" className="a-stroke" strokeWidth="2" />
            <rect x="330" y="60" width="50" height="26" />
            <polygon points="326,60 355,44 384,60" />
            <Figure x={120} y={86} s={1.1} />
            <Figure x={136} y={86} s={1.1} cloak />
          </g>
          <g className="a-win-fill">
            <rect x="186" y="70" width="5" height="6" />
            <rect x="206" y="70" width="5" height="6" />
            <rect x="226" y="70" width="5" height="6" />
            <rect x="346" y="68" width="5" height="7" />
          </g>
          <Torch id={id} x={108} y={72} />
          <rect x="0" y="62" width="400" height="40" fill={`url(#${id}-fog)`} />
        </>
      );
    case "mina-ENDING_1A":
      return (
        <>
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.8" />
          <circle className="a-moon" cx="300" cy="80" r="16" opacity="0.9" />
          <path className="a-far" d="M0 90 L60 70 L120 86 L190 62 L250 82 L320 74 L400 88 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V100 L100 96 L220 102 L340 96 L400 100 V120Z" />
            <rect x="150" y="84" width="36" height="12" />
            <rect x="156" y="76" width="24" height="8" />
            <circle cx="158" cy="100" r="6" />
            <circle cx="180" cy="100" r="6" />
            <Figure x={110} y={100} s={1.1} />
            <Figure x={124} y={100} s={1.1} />
            <Figure x={206} y={100} s={1.1} />
            <Figure x={220} y={100} s={1.1} />
            <Figure x={234} y={100} s={1.1} />
          </g>
          <path className="a-stroke" fill="none" strokeWidth="1.2" d="M104 86 L112 96 M240 86 L232 96" />
        </>
      );
    case "mina-ENDING_1B":
      return (
        <>
          <Moon id={id} cx={330} cy={28} r={10} />
          <path className="a-far" d="M0 92 L70 72 L140 90 L220 66 L300 88 L400 74 V120 H0Z" />
          <g className="a-sil">
            <rect x="0" y="100" width="400" height="20" />
            <rect x="176" y="88" width="48" height="14" />
            <polygon points="176,88 224,88 232,78 184,78" />
            {[120, 140, 160, 240, 260, 280].map((x) => (
              <Figure key={x} x={x} y={102} s={1.05} />
            ))}
            <Figure x={200} y={100} s={1.25} />
          </g>
          <rect className="a-moon" x="196" y="84" width="8" height="5" />
          <Torch id={id} x={110} y={84} />
          <Torch id={id} x={292} y={84} />
        </>
      );
    case "mina-ENDING_1C":
      return (
        <>
          <Moon id={id} cx={70} cy={28} r={10} />
          <path className="a-far" d="M0 90 Q100 74 200 90 T400 86 V120 H0Z" />
          <g className="a-sil">
            <rect x="0" y="100" width="400" height="20" />
            <rect x="236" y="62" width="74" height="38" />
            <polygon points="230,62 273,42 316,62" />
            <rect x="312" y="40" width="18" height="60" />
            <polygon points="310,40 321,14 332,40" />
            <rect x="350" y="76" width="30" height="24" />
            <polygon points="346,76 365,62 384,76" />
            <path d="M100 100 L184 100 L192 92 L186 92 L180 96 L106 96Z" />
            <rect x="124" y="84" width="38" height="12" />
            <Figure x={84} y={100} s={1.1} />
            <Figure x={70} y={100} s={1.1} />
          </g>
          <path className="a-stroke" fill="none" strokeWidth="1" d="M124 90 H162 M143 84 V96" />
          <circle cx="266" cy="82" r="22" fill={`url(#${id}-glow)`} />
          <rect className="a-win-fill" x="262" y="76" width="7" height="12" />
        </>
      );
    case "mina-ENDING_1D":
      return (
        <>
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.7" />
          <circle className="a-moon" cx="320" cy="84" r="12" opacity="0.85" />
          <path className="a-far" d="M0 92 L80 74 L150 90 L230 70 L310 88 L400 76 V120 H0Z" />
          <polygon className="a-moon" opacity="0.12" points="190,0 236,0 222,88 196,88" />
          <g className="a-sil">
            <rect x="0" y="100" width="400" height="20" />
            <rect x="180" y="88" width="46" height="14" />
            <polygon points="180,88 226,88 232,66 186,66" />
            <Figure x={150} y={102} s={1.0} />
          </g>
          <path className="a-moon" fill="none" strokeWidth="1.4" d="M206 84 q10 -8 20 -2" />
        </>
      );
    case "mina-ENDING_2A":
      return (
        <>
          <Moon id={id} cx={70} cy={30} r={10} />
          <path className="a-far" d="M0 90 L70 74 L150 88 L230 68 L320 86 L400 72 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V104 L400 96 V120Z" />
            <g transform="rotate(-6 200 92)">
              <rect x="164" y="76" width="60" height="16" />
              <rect x="176" y="66" width="36" height="10" />
              <circle cx="176" cy="96" r="7" />
              <circle cx="214" cy="96" r="7" />
            </g>
            <Figure x={104} y={100} s={0.95} />
            <Figure x={128} y={102} s={0.95} />
            <Figure x={262} y={98} s={0.95} />
            <Figure x={286} y={96} s={0.95} />
            <Figure x={340} y={96} s={1.1} />
            <Pine x={30} y={112} h={44} />
          </g>
          <path className="a-stroke" fill="none" strokeWidth="1.4" d="M340 84 L356 78" />
        </>
      );
    case "mina-ENDING_2B":
      return (
        <>
          <Moon id={id} cx={330} cy={26} r={10} />
          <path className="a-far" d="M0 70 Q100 62 200 70 T400 66 V120 H0Z" />
          <Waves y={80} rows={5} />
          <g className="a-sil">
            <path d="M150 80 L240 80 L230 92 L160 92Z" />
            <rect x="190" y="58" width="3" height="22" />
            <rect x="170" y="68" width="24" height="12" />
            <Figure x={214} y={80} s={0.95} />
            <Figure x={226} y={80} s={0.95} />
            <path d="M0 70 Q20 54 14 40 M24 70 Q40 56 34 42" fill="none" className="a-stroke" strokeWidth="1.6" />
          </g>
          <g className="a-wave" fill="none" strokeWidth="0.9">
            <ellipse cx="300" cy="94" rx="10" ry="3" />
            <ellipse cx="300" cy="94" rx="22" ry="6" opacity="0.7" />
            <ellipse cx="300" cy="94" rx="38" ry="10" opacity="0.45" />
          </g>
          <path className="a-stroke" fill="none" strokeWidth="1" strokeDasharray="2 2" d="M240 80 Q270 84 296 92" />
        </>
      );
    case "mina-ENDING_2C":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <rect className="a-far" x="110" y="14" width="180" height="90" />
          <rect className="a-moon" opacity="0.3" x="122" y="22" width="156" height="82" />
          <path className="a-stroke" fill="none" strokeWidth="2" d="M0 14 L200 -6 L400 14" />
          <g className="a-sil">
            <rect x="54" y="84" width="62" height="5" />
            <rect x="60" y="89" width="4" height="16" />
            <rect x="106" y="89" width="4" height="16" />
            <rect x="168" y="80" width="64" height="24" />
            <rect x="0" y="104" width="400" height="16" />
            <Figure x={140} y={104} s={1.25} />
            <Figure x={262} y={104} s={1.25} />
            <Figure x={84} y={84} s={1} />
          </g>
          <circle className="a-win-fill" cx="200" cy="90" r="3.5" />
          <rect className="a-moon" opacity="0.8" x="66" y="82" width="14" height="3" />
        </>
      );
    case "mina-ENDING_2D":
      return (
        <>
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.7" />
          <circle className="a-moon" cx="200" cy="74" r="12" opacity="0.8" />
          <path className="a-far" d="M0 88 L90 72 L160 86 L240 70 L320 86 L400 74 V120 H0Z" />
          <g className="a-sil">
            <polygon points="0,104 196,98 204,98 400,104 400,108 204,102 196,102 0,108" />
            <polygon points="192,98 208,98 262,120 138,120" />
            <Figure x={40} y={106} s={1} />
            <Figure x={52} y={106} s={1} />
            <Figure x={356} y={106} s={1} />
            <Figure x={368} y={106} s={1} />
            <Figure x={200} y={98} s={0.7} />
            <Figure x={188} y={118} s={1.2} />
            <rect x="300" y="50" width="2" height="52" />
            <rect x="290" y="56" width="22" height="2" />
          </g>
          <path className="a-wave" fill="none" strokeWidth="0.9" opacity="0.7" d="M0 56 Q150 70 300 56 T400 54" />
        </>
      );
    case "mina-ENDING_3A":
      return (
        <>
          <Moon id={id} cx={60} cy={28} r={9} />
          <g className="a-wave" fill="none" strokeWidth="1" opacity="0.5">
            <circle cx="290" cy="36" r="24" />
            <path d="M290 8 V64 M262 36 H318" />
          </g>
          <polygon className="a-moon" opacity="0.7" points="290,14 294,36 290,58 286,36" />
          <path className="a-far" d="M0 92 L70 76 L150 90 L240 72 L330 88 L400 78 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V104 L140 100 L250 94 L400 98 V120Z" />
            <g transform="translate(330 94) scale(0.5)">
              <Castle />
            </g>
            <Figure x={110} y={106} s={1.6} cloak />
          </g>
          <path className="a-stroke" fill="none" strokeWidth="1.6" d="M94 90 L128 90" />
        </>
      );
    case "mina-ENDING_3B":
      return (
        <>
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.6" />
          <circle className="a-moon" cx="330" cy="72" r="12" opacity="0.8" />
          <path className="a-far" d="M0 90 L80 72 L160 88 L250 70 L330 86 L400 76 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V104 L120 100 L260 98 L400 102 V120Z" />
            <Figure x={150} y={106} s={1.6} />
            <ellipse cx="150" cy="86" rx="9" ry="2" />
            <Figure x={174} y={106} s={1.7} />
            <Pine x={50} y={112} h={36} />
            <Pine x={360} y={112} h={40} />
          </g>
        </>
      );
    case "mina-ENDING_3C":
      return (
        <>
          <Moon id={id} cx={330} cy={26} r={10} />
          <path className="a-far" d="M0 90 L80 74 L150 88 L240 70 L330 88 L400 78 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V104 L400 100 V120Z" />
            <Pine x={30} y={112} h={52} />
            <Pine x={58} y={114} h={40} />
            <Pine x={90} y={112} h={46} />
            <Pine x={312} y={112} h={48} />
            <Pine x={342} y={114} h={38} />
            <Pine x={376} y={112} h={50} />
            <Figure x={174} y={106} s={1.6} cloak />
            <Figure x={214} y={106} s={2.1} cloak />
          </g>
          <path className="a-stroke" fill="none" strokeWidth="1.4" d="M184 88 L204 86" />
          <path className="a-wave" fill="none" strokeWidth="1.4" d="M60 80 l8 -10 M338 82 l-8 -10" />
        </>
      );
    case "mina-ENDING_3D":
      return (
        <>
          <Moon id={id} cx={80} cy={28} r={10} />
          <circle cx="296" cy="74" r="50" fill={`url(#${id}-glow)`} />
          <path className="a-far" d="M0 94 L90 78 L170 92 L260 70 L400 82 V120 H0Z" />
          <g className="a-sil">
            <path d="M0 120 V110 L150 102 L260 76 L282 76 L274 86 L190 108 L400 112 V120Z" />
            <g transform="translate(262 78) scale(0.9)">
              <Castle />
            </g>
            <Figure x={190} y={104} s={1.1} />
            <Figure x={206} y={102} s={1.5} cloak />
            <Figure x={56} y={110} s={1} />
            <Figure x={74} y={110} s={1} />
            <Figure x={92} y={112} s={0.8} />
          </g>
        </>
      );
    case "mina-ENDING_CRISIS_NERVE":
      return (
        <>
          <rect className="a-far" x="0" y="0" width="400" height="120" />
          <g className="a-sil" opacity="0.5">
            {Array.from({ length: 6 }, (_, r) =>
              Array.from({ length: 16 }, (_, c) => <path key={`${r}-${c}`} d={`M${c * 26} ${r * 22 + 11} l13 -11 l13 11 l-13 11Z`} />)
            )}
          </g>
          <rect className="a-win-fill" x="170" y="16" width="60" height="28" opacity="0.85" />
          <g className="a-sil">
            {[180, 191, 202, 213, 224].map((x) => (
              <rect key={x} x={x} y="16" width="3" height="28" />
            ))}
          </g>
          <rect className="a-sil" x="0" y="100" width="400" height="20" />
          <g className="a-sil">
            <rect x="66" y="78" width="68" height="4" />
            <rect x="72" y="82" width="4" height="22" />
            <rect x="124" y="82" width="4" height="22" />
            <Figure x={300} y={104} s={0.85} />
          </g>
          <path className="a-moon" d="M96 76 L80 54 L108 54Z" />
          <rect className="a-moon" x="104" y="71" width="14" height="5" />
        </>
      );
    case "mina-ENDING_CRISIS_BLOOD":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <rect x="0" y="0" width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.35" />
          <ArchWindow x={256} y={14} w={44} h={62} />
          <g className="a-far">
            <rect x="40" y="78" width="180" height="6" />
            <rect x="48" y="84" width="5" height="20" />
            <rect x="206" y="84" width="5" height="20" />
            <rect x="100" y="64" width="44" height="14" />
            <rect x="104" y="60" width="36" height="4" />
            <rect x="236" y="90" width="144" height="14" />
            <rect x="186" y="72" width="6" height="6" />
          </g>
          <rect className="a-moon" x="114" y="40" width="18" height="24" />
          <rect className="a-moon" opacity="0.5" x="340" y="84" width="30" height="8" />
          <rect className="a-sil" x="0" y="104" width="400" height="16" />
          <Torch id={id} x={189} y={68} />
        </>
      );
    case "mina-ENDING_CRISIS_FELLOWSHIP":
      return (
        <>
          <rect className="a-sil" x="0" y="0" width="400" height="120" />
          <ArchWindow x={170} y={8} w={60} h={44} />
          <rect x="0" y="30" width="400" height="40" fill={`url(#${id}-fog)`} />
          <polygon className="a-far" points="40,88 360,88 382,106 18,106" />
          <g className="a-far">
            {[56, 116, 176, 236, 296].map((x) => (
              <g key={x}>
                <rect x={x} y="58" width="18" height="30" />
                <rect x={x - 2} y="86" width="22" height="4" />
              </g>
            ))}
          </g>
          <g className="a-moon" opacity="0.7">
            <rect x="96" y="94" width="14" height="4" />
            <rect x="262" y="96" width="14" height="4" />
            <rect x="330" y="92" width="12" height="4" />
          </g>
          <Torch id={id} x={200} y={74} />
        </>
      );
    default:
      return null;
  }
}

/** A frontispiece for a scene: the place, at night, in silhouette. `place` is an id from the seat's ui.map; anything else gets a plain moonlit ridge. */
export function SceneBanner({ place, tint, className = "" }: { place: string; tint?: "dread" | "dawn"; className?: string }) {
  // two banners can be on one page (a track plate above a scene), so each needs ids of its own for its gradients
  const id = "banner" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" className={`art-banner ${className}`} aria-hidden="true" focusable="false">
      <Defs id={id} />
      <rect width="400" height="120" fill={`url(#${id}-sky)`} />
      <Stars limit={place === "dawn" ? 6 : 16} />
      <PlaceArt id={id} place={place} />
      {tint === "dawn" && <rect width="400" height="120" fill={`url(#${id}-dawn)`} opacity="0.8" />}
      {tint === "dread" && (
        <>
          <rect width="400" height="120" fill={`url(#${id}-dread)`} />
          <path d="M0 26 L34 38 L48 30 L92 54 L108 44 L150 64" className="a-wave" fill="none" strokeWidth="0.8" opacity="0.45" />
          <path d="M400 20 L360 40 L346 32 L300 58 L284 50" className="a-wave" fill="none" strokeWidth="0.8" opacity="0.45" />
        </>
      )}
    </svg>
  );
}

/** The title screen: moon, ridge, the castle, bats, fog. The title is set in HTML over its lower edge. */
export function TitleScene({ className = "", variant = "castle" }: { className?: string; variant?: "castle" | "cliff" }) {
  const id = "title";
  if (variant === "cliff") {
    return (
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className={`art-title ${className}`} aria-hidden="true" focusable="false">
        <Defs id={id} />
        <rect width="400" height="300" fill={`url(#${id}-sky)`} />
        <Stars />
        <Moon id={id} cx={290} cy={92} r={36} />
        <Bats at={[[240, 66, 1.4], [262, 108, 1.1], [336, 44, 1.2], [120, 140, 0.9]]} />
        <path className="a-far" d="M0 196 Q100 170 200 192 T400 184 V300 H0Z" />
        <g className="a-sil">
          <path d="M0 300 V124 L90 116 L170 128 L230 202 L300 234 L400 238 V300Z" />
          <g transform="translate(8 28) scale(2.1)">
            <path fillRule="evenodd" d="M14 44 V20 L24 16 L34 22 L46 14 L60 20 L72 14 L84 22 L96 18 V44Z M24 42 V28 Q29 19 34 28 V42Z M44 42 V28 Q49 19 54 28 V42Z M64 42 V28 Q69 19 74 28 V42Z" />
            <path fillRule="evenodd" d="M96 44 V12 L104 0 L112 12 V44Z M101 40 V16 Q104 10 107 16 V40Z" />
          </g>
          <Row base={268} buildings={[[210, 22, 26], [232, 26, 34], [258, 20, 24], [278, 28, 40], [306, 22, 28], [328, 26, 34], [356, 24, 26]]} lit={1} />
          <rect x="284" y="212" width="10" height="56" />
          <polygon points="283,212 289,190 295,212" />
          <rect x="0" y="286" width="400" height="14" />
        </g>
        <Waves y={276} rows={3} />
        <g className="fog-a">
          <ellipse className="a-fog-fill" cx="110" cy="238" rx="150" ry="14" opacity="0.26" />
          <ellipse className="a-fog-fill" cx="320" cy="262" rx="150" ry="14" opacity="0.22" />
        </g>
        <rect className="title-fade" y="214" width="400" height="86" fill={`url(#${id}-fade)`} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className={`art-title ${className}`} aria-hidden="true" focusable="false">
      <Defs id={id} />
      <rect width="400" height="300" fill={`url(#${id}-sky)`} />
      <Stars scale={1.0} />
      <g>
        <Moon id={id} cx={116} cy={92} r={34} />
      </g>
      <Bats at={[[150, 70, 1.6], [172, 112, 1.2], [248, 44, 1.4], [330, 120, 1.0], [60, 150, 1.1]]} />
      <path className="a-far" d="M0 190 L50 150 L96 178 L150 128 L210 176 L262 140 L320 182 L400 150 V300 H0Z" />
      <g className="a-sil">
        <path d="M96 300 L140 244 L190 246 L222 214 L240 198 L330 198 L372 214 L400 224 V300Z" />
        <g transform="translate(232 198) scale(1.35)">
          <Castle />
        </g>
        <Pine x={22} y={290} h={110} />
        <Pine x={58} y={296} h={80} />
        <Pine x={92} y={300} h={58} />
        <Pine x={382} y={300} h={70} />
        <path d="M0 300 V262 L40 252 L80 264 L120 258 V300Z" />
      </g>
      <g className="fog-a">
        <ellipse className="a-fog-fill" cx="90" cy="250" rx="140" ry="14" opacity="0.28" />
        <ellipse className="a-fog-fill" cx="320" cy="270" rx="150" ry="16" opacity="0.25" />
      </g>
      <g className="fog-b">
        <ellipse className="a-fog-fill" cx="200" cy="228" rx="170" ry="11" opacity="0.2" />
      </g>
      <rect className="title-fade" y="214" width="400" height="86" fill={`url(#${id}-fade)`} />
    </svg>
  );
}

/** A wide night scene for banners and social cards: moon and castle on the right, empty sky on the left for the title. `vh` is the viewBox height (180 for a 3.55:1 banner, 336 for a 1.9:1 card). */
export function WideScene({ vh = 180, className = "" }: { vh?: number; className?: string }) {
  const id = "wide";
  const k = vh / 180;
  const b = vh;
  const moonY = vh * 0.36;
  return (
    <svg viewBox={`0 0 640 ${vh}`} preserveAspectRatio="xMidYMax slice" className={`art-title ${className}`} aria-hidden="true" focusable="false">
      <Defs id={id} />
      <rect width="640" height={vh} fill={`url(#${id}-sky)`} />
      <Stars scale={1.6} />
      <g transform={`translate(0 ${vh * 0.12})`}>
        <Stars scale={1.6} limit={12} />
      </g>
      <Moon id={id} cx={452} cy={moonY} r={30 * k} />
      <Bats at={[[386, moonY - 16 * k, 1.1 * k], [414, moonY + 30 * k, 0.9 * k], [524, moonY - 30 * k, 1.0 * k], [350, moonY + 6 * k, 0.8 * k], [560, moonY + 24 * k, 0.8 * k]]} />
      <path className="a-far" d={`M0 ${b - 52 * k} L60 ${b - 82 * k} L120 ${b - 58 * k} L190 ${b - 98 * k} L250 ${b - 62 * k} L330 ${b - 86 * k} L400 ${b - 54 * k} L520 ${b - 84 * k} L640 ${b - 60 * k} V${b} H0Z`} />
      <g className="a-sil">
        <path d={`M290 ${b} L335 ${b - 38 * k} L388 ${b - 46 * k} L420 ${b - 62 * k} L476 ${b - 64 * k} L526 ${b - 54 * k} L580 ${b - 58 * k} L640 ${b - 44 * k} V${b}Z`} />
        <g transform={`translate(${452} ${b - 62 * k}) scale(${1.25 * k})`}>
          <Castle />
        </g>
        <Pine x={26} y={b} h={120 * k} />
        <Pine x={60} y={b + 2} h={86 * k} />
        <Pine x={92} y={b + 4} h={60 * k} />
        <Pine x={618} y={b + 2} h={96 * k} />
        <Pine x={594} y={b + 4} h={64 * k} />
      </g>
      <g className="fog-a">
        <ellipse className="a-fog-fill" cx="170" cy={b - 22 * k} rx="190" ry={9 * k} opacity="0.22" />
        <ellipse className="a-fog-fill" cx="470" cy={b - 12 * k} rx="210" ry={9 * k} opacity="0.2" />
      </g>
    </svg>
  );
}

/** A square mark: the moon behind the castle on its crag, bats, pines. For the icon. */
export function IconScene({ className = "" }: { className?: string }) {
  const id = "icon";
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false" style={{ display: "block", width: "100%", height: "100%" }}>
      <Defs id={id} />
      <rect width="200" height="200" fill={`url(#${id}-sky)`} />
      <Stars scale={0.52} limit={14} />
      <Moon id={id} cx={100} cy={82} r={52} />
      <Bats at={[[48, 44, 1.2], [152, 60, 1.0], [132, 26, 0.9]]} />
      <path className="a-far" d="M0 150 L36 122 L74 144 L116 112 L160 142 L200 124 V200 H0Z" />
      <g className="a-sil">
        <path d="M0 200 V160 L40 150 L70 156 L100 138 L130 156 L160 150 L200 160 V200Z" />
        <g transform="translate(66 142) scale(1.15)">
          <Castle />
        </g>
        <Pine x={22} y={198} h={74} />
        <Pine x={48} y={200} h={50} />
        <Pine x={180} y={198} h={70} />
        <Pine x={156} y={200} h={46} />
        <rect x="0" y="176" width="200" height="24" />
      </g>
    </svg>
  );
}

/** The bat that stands in for the printer's flower in a rule. */
export function BatMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-14 -9 28 14" className={className} aria-hidden="true" focusable="false" fill="currentColor">
      <path d={BAT} />
    </svg>
  );
}

/** A small mark for a reserve, by the ids the two seats use. Anything else gets nothing. */
export function ResourceIcon({ id, className = "" }: { id: string; className?: string }) {
  const common = { viewBox: "0 0 16 16", className, "aria-hidden": true as const, focusable: "false" as const, fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (id) {
    case "strength":
      return (
        <svg {...common}>
          <path d="M2.5 3h11M4 3l1.8 10L7.5 3M8.5 3l1.7 10L12 3" />
        </svg>
      );
    case "secrecy":
      return (
        <svg {...common}>
          <path d="M1 8q7-7 14 0q-7 7-14 0z" />
          <circle cx="8" cy="8" r="2" />
        </svg>
      );
    case "dominion":
      return (
        <svg {...common}>
          <path d="M2 12.5V5l3.5 3L8 3l2.5 5L14 5v7.5z" />
        </svg>
      );
    case "nerve":
      return (
        <svg {...common}>
          <path d="M6 7.5h4V14H6zM8 2q2.2 3 0 4.2Q5.8 5 8 2z" />
        </svg>
      );
    case "blood":
      return (
        <svg {...common}>
          <path d="M8 2q5 6 5 8.2a5 5 0 0 1-10 0Q3 8 8 2z" />
        </svg>
      );
    case "fellowship":
      return (
        <svg {...common}>
          <circle cx="5.2" cy="8" r="3.4" />
          <circle cx="10.8" cy="8" r="3.4" />
        </svg>
      );
    default:
      return null;
  }
}
