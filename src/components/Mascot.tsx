import { useId } from 'react';
import type { MascotPose } from '../lib/tips';
import { ANIMAL_INFO } from '../lib/animals';

interface Props {
  pose: MascotPose;
  className?: string;
  /** True when rendered as a roaming background creature — swaps idle
   * poses for a walking/flying gait (legs stepping, wings flapping). */
  walking?: boolean;
}

// Ten original, hand-drawn animals — each one naturally embodies its
// weather condition (a fennec fox for desert heat, a polar bear for snow,
// an owl for clear night...) rather than a single character wearing
// weather-appropriate gear. All gradient-shaded SVG, no external art assets.
export function Mascot({ pose, className = 'w-40 h-40', walking = false }: Props) {
  const info = ANIMAL_INFO[pose];

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={`${info.name}, embodying ${info.archetype.toLowerCase()}`}
    >
      <ellipse cx="100" cy="183" rx="40" ry="7" fill="#0f172a" opacity="0.15" />
      {pose === 'hot' && <FennecFox walking={walking} />}
      {pose === 'sunny' && <RedFox walking={walking} />}
      {pose === 'rain' && <TreeFrog />}
      {pose === 'storm' && <Wolf walking={walking} />}
      {pose === 'snow' && <PolarBear walking={walking} />}
      {pose === 'cold' && <Reindeer walking={walking} />}
      {pose === 'fog' && <Deer walking={walking} />}
      {pose === 'windy' && <Falcon />}
      {pose === 'cloudy' && <Sheep walking={walking} />}
      {pose === 'night' && <Owl walking={walking} />}
    </svg>
  );
}

function Highlight({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="white" opacity="0.25" />;
}

/**
 * A radial gradient (light upper-left → base → shadow lower-right) that
 * gives flat shapes a soft, rounded "toy figurine" volume. Since SVG
 * gradients use objectBoundingBox by default, one definition can be reused
 * across a body, head, ears, and tail of different sizes and still shade
 * each one consistently.
 */
function ShadeGradient({
  id,
  light,
  base,
  dark,
}: {
  id: string;
  light: string;
  base: string;
  dark: string;
}) {
  return (
    <radialGradient id={id} cx="35%" cy="25%" r="85%">
      <stop offset="0%" stopColor={light} />
      <stop offset="55%" stopColor={base} />
      <stop offset="100%" stopColor={dark} />
    </radialGradient>
  );
}

/** A rect-shaped leg that swings on a hip pivot when `walking`, phase A vs B alternate. */
function Leg({
  x,
  y,
  width,
  height,
  fill,
  walking,
  phase,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  walking: boolean;
  phase: 'a' | 'b';
}) {
  return (
    <g
      className={walking ? (phase === 'a' ? 'animate-leg-swing-a' : 'animate-leg-swing-b') : undefined}
      style={{ transformOrigin: `${x + width / 2}px ${y}px` }}
    >
      <rect x={x} y={y} width={width} height={height} rx={width / 2} fill={fill} />
    </g>
  );
}

// ---------- Fennec Fox · Desert Heat ----------
function FennecFox({ walking }: { walking: boolean }) {
  const uid = useId();
  const fur = `fennec-fur-${uid}`;
  const cream = `fennec-cream-${uid}`;
  const sock = `fennec-sock-${uid}`;

  return (
    <g className={walking ? 'animate-body-bounce' : 'animate-bob-y'} style={{ transformOrigin: '100px 170px' }}>
      <defs>
        <ShadeGradient id={fur} light="#f8d9b0" base="#eab887" dark="#b8824a" />
        <ShadeGradient id={cream} light="#fffaf0" base="#fdf1e0" dark="#d9c4a3" />
        <ShadeGradient id={sock} light="#e0a86e" base="#c98a4f" dark="#8a5a37" />
      </defs>
      <path d="M78 168 Q60 150 68 130 Q82 145 84 165z" fill={`url(#${sock})`} />
      <ellipse cx="72" cy="172" rx="10" ry="5" fill={`url(#${sock})`} />
      <ellipse cx="128" cy="172" rx="10" ry="5" fill={`url(#${sock})`} />
      <Leg x={80} y={150} width={12} height={24} fill={`url(#${sock})`} walking={walking} phase="a" />
      <Leg x={108} y={150} width={12} height={24} fill={`url(#${sock})`} walking={walking} phase="b" />
      <ellipse cx="100" cy="132" rx="40" ry="34" fill={`url(#${fur})`} />
      <ellipse cx="100" cy="148" rx="22" ry="16" fill={`url(#${cream})`} />
      <Highlight cx={85} cy={112} rx={12} ry={8} />
      <g className="animate-ear-twitch">
        <path d="M76 78 L52 20 L92 68 Z" fill={`url(#${fur})`} />
        <path d="M74 68 L60 32 L84 62 Z" fill="#f6cba3" />
      </g>
      <g className="animate-ear-twitch" style={{ animationDelay: '0.4s' }}>
        <path d="M124 78 L148 20 L108 68 Z" fill={`url(#${fur})`} />
        <path d="M126 68 L140 32 L116 62 Z" fill="#f6cba3" />
      </g>
      <circle cx="100" cy="96" r="27" fill={`url(#${fur})`} />
      <ellipse cx="100" cy="106" rx="13" ry="10" fill={`url(#${cream})`} />
      <circle cx="88" cy="92" r="4.5" fill="#0f172a" />
      <circle cx="112" cy="92" r="4.5" fill="#0f172a" />
      <circle cx="89.5" cy="90.5" r="1.3" fill="white" />
      <circle cx="113.5" cy="90.5" r="1.3" fill="white" />
      <ellipse cx="100" cy="104" rx="3" ry="2.2" fill="#78350f" />
      <path d="M100 106 Q100 112 94 113" stroke="#0f172a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="100" cy="118" rx="7" ry="5" fill="#fb7185" className="animate-sun-pulse" style={{ transformOrigin: '100px 116px' }} />
      {/* sunglasses — "seek shade" */}
      <g>
        <rect x="80" y="87" width="15" height="11" rx="5.5" fill="#0f172a" />
        <rect x="105" y="87" width="15" height="11" rx="5.5" fill="#0f172a" />
        <rect x="95" y="90" width="10" height="3" rx="1.5" fill="#0f172a" />
        <path d="M80 90 L70 87" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        <path d="M120 90 L130 87" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="85" cy="90.5" rx="3" ry="1.8" fill="white" opacity="0.5" />
        <ellipse cx="110" cy="90.5" rx="3" ry="1.8" fill="white" opacity="0.5" />
      </g>
      {/* water canteen — "drink plenty of water" */}
      <g>
        <rect x="138" y="152" width="14" height="20" rx="4" fill="#7dd3fc" />
        <rect x="142" y="146" width="6" height="7" rx="2" fill="#0284c7" />
        <rect x="139" y="159" width="12" height="4" fill="#0284c7" opacity="0.5" />
      </g>
    </g>
  );
}

// ---------- Red Fox · Pleasant & Mild ----------
function RedFox({ walking }: { walking: boolean }) {
  const uid = useId();
  const fur = `fox-fur-${uid}`;
  const cream = `fox-cream-${uid}`;
  const sock = `fox-sock-${uid}`;

  return (
    <g className={walking ? 'animate-body-bounce' : 'animate-bob-y'} style={{ transformOrigin: '100px 170px' }}>
      <defs>
        <ShadeGradient id={fur} light="#fdba74" base="#ea580c" dark="#9a3412" />
        <ShadeGradient id={cream} light="#ffffff" base="#fdf6ee" dark="#dcd0c0" />
        <ShadeGradient id={sock} light="#ea580c" base="#c2410c" dark="#7c2d12" />
      </defs>
      <g className="animate-tail-swish">
        <path d="M132 155 Q168 140 162 100 Q150 130 122 148z" fill={`url(#${fur})`} />
        <path d="M162 100 Q168 92 160 86 Q158 100 150 112z" fill={`url(#${cream})`} />
      </g>
      <Leg x={82} y={150} width={11} height={24} fill={`url(#${sock})`} walking={walking} phase="a" />
      <Leg x={107} y={150} width={11} height={24} fill={`url(#${sock})`} walking={walking} phase="b" />
      <ellipse cx="100" cy="132" rx="38" ry="34" fill={`url(#${fur})`} />
      <ellipse cx="100" cy="150" rx="19" ry="16" fill={`url(#${cream})`} />
      <Highlight cx={86} cy={112} rx={11} ry={7} />
      <path d="M78 80 L64 42 L94 72 Z" fill={`url(#${fur})`} />
      <path d="M122 80 L136 42 L106 72 Z" fill={`url(#${fur})`} />
      <path d="M79 76 L70 52 L90 70 Z" fill="#0f172a" />
      <path d="M121 76 L130 52 L110 70 Z" fill="#0f172a" />
      <circle cx="100" cy="96" r="26" fill={`url(#${fur})`} />
      <path d="M100 100 L84 112 Q80 122 92 122 Q100 122 100 112z" fill={`url(#${cream})`} />
      <path d="M100 100 L116 112 Q120 122 108 122 Q100 122 100 112z" fill={`url(#${cream})`} />
      <circle cx="89" cy="93" r="4" fill="#0f172a" />
      <circle cx="111" cy="93" r="4" fill="#0f172a" />
      <circle cx="90.3" cy="91.5" r="1.2" fill="white" />
      <circle cx="112.3" cy="91.5" r="1.2" fill="white" />
      <ellipse cx="100" cy="107" rx="3.4" ry="2.6" fill="#0f172a" />
      {/* sunglasses — "wear sunscreen, sunglasses" */}
      <g>
        <rect x="81" y="88" width="15" height="10" rx="5" fill="#0f172a" />
        <rect x="104" y="88" width="15" height="10" rx="5" fill="#0f172a" />
        <rect x="96" y="91" width="8" height="3" rx="1.5" fill="#0f172a" />
        <ellipse cx="86" cy="91.5" rx="2.6" ry="1.6" fill="white" opacity="0.5" />
        <ellipse cx="109" cy="91.5" rx="2.6" ry="1.6" fill="white" opacity="0.5" />
      </g>
      {/* sunscreen bottle, applied with a squeeze + drip — "apply sunscreen" */}
      <g className="animate-squeeze" style={{ transformOrigin: '124px 172px' }}>
        <rect x="118" y="150" width="13" height="20" rx="4" fill="#fef3c7" />
        <rect x="121" y="143" width="7" height="8" rx="2" fill="#f59e0b" />
        <circle cx="124.5" cy="159" r="3" fill="#f59e0b" opacity="0.75" />
      </g>
      <ellipse cx="124.5" cy="141" rx="2" ry="3" fill="#fde68a" className="animate-drip" />
    </g>
  );
}

// ---------- Tree Frog · Tropical Rain ----------
function TreeFrog() {
  const uid = useId();
  const skin = `frog-skin-${uid}`;
  const belly = `frog-belly-${uid}`;

  return (
    <g>
      <defs>
        <ShadeGradient id={skin} light="#86efac" base="#4ade80" dark="#16a34a" />
        <ShadeGradient id={belly} light="#ffffff" base="#d9fbe0" dark="#a7d9b5" />
      </defs>
      <ellipse cx="100" cy="176" rx="46" ry="8" fill="#166534" opacity="0.7" />
      <g className="animate-hop">
        <path d="M60 145 Q55 158 68 160 Q66 148 72 140z" fill={`url(#${skin})`} />
        <path d="M140 145 Q145 158 132 160 Q134 148 128 140z" fill={`url(#${skin})`} />
        <ellipse cx="100" cy="140" rx="42" ry="34" fill={`url(#${skin})`} />
        <ellipse cx="100" cy="152" rx="24" ry="16" fill={`url(#${belly})`} />
        <Highlight cx={84} cy={122} rx={12} ry={8} />
        <circle cx="72" cy="98" r="16" fill={`url(#${skin})`} />
        <circle cx="128" cy="98" r="16" fill={`url(#${skin})`} />
        <circle cx="72" cy="98" r="10" fill="white" />
        <circle cx="128" cy="98" r="10" fill="white" />
        <circle cx="74" cy="99" r="6" fill="#0f172a" />
        <circle cx="126" cy="99" r="6" fill="#0f172a" />
        <circle cx="76" cy="96.5" r="1.6" fill="white" />
        <circle cx="128" cy="96.5" r="1.6" fill="white" />
        <path d="M78 128 Q100 138 122 128" stroke="#166534" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="86" cy="118" r="3" fill="#166534" opacity="0.6" />
        <circle cx="114" cy="118" r="3" fill="#166534" opacity="0.6" />
      </g>
      {/* umbrella — "grab an umbrella" */}
      <g className="animate-flutter" style={{ transformOrigin: '150px 75px' }}>
        <path d="M118 80 Q150 44 182 80 L182 85 Q150 66 118 85 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
        <path d="M126 82 Q150 68 174 82" fill="none" stroke="#0284c7" strokeWidth="1.5" opacity="0.6" />
        <circle cx="150" cy="45" r="2.5" fill="#0284c7" />
        <line x1="150" y1="83" x2="150" y2="114" stroke="#78716c" strokeWidth="2.5" />
        <path d="M150 114 Q145 120 150 122" fill="none" stroke="#78716c" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </g>
  );
}

// ---------- Wolf · Thunderstorm ----------
function Wolf({ walking }: { walking: boolean }) {
  const uid = useId();
  const furDark = `wolf-dark-${uid}`;
  const furLight = `wolf-light-${uid}`;
  const chest = `wolf-chest-${uid}`;

  return (
    <g>
      <defs>
        <ShadeGradient id={furDark} light="#64748b" base="#475569" dark="#1e293b" />
        <ShadeGradient id={furLight} light="#94a3b8" base="#64748b" dark="#334155" />
        <ShadeGradient id={chest} light="#cbd5e1" base="#94a3b8" dark="#64748b" />
      </defs>
      <path d="M64 168 Q60 150 70 138 Q78 152 76 166z" fill={`url(#${furDark})`} />
      <Leg x={78} y={148} width={12} height={26} fill={`url(#${furDark})`} walking={walking} phase="a" />
      <Leg x={110} y={148} width={12} height={26} fill={`url(#${furDark})`} walking={walking} phase="b" />
      <ellipse cx="100" cy="130" rx="38" ry="32" fill={`url(#${furLight})`} />
      <path d="M76 118 Q100 108 124 118 L120 138 Q100 130 80 138z" fill={`url(#${chest})`} />
      {/* rain cloak — "stay indoors, or bundle up if you're out" */}
      <path d="M68 134 Q100 120 132 134 L128 158 Q100 148 72 158z" fill="#facc15" opacity="0.92" />
      <path d="M68 134 Q100 120 132 134" fill="none" stroke="#eab308" strokeWidth="2" />
      <g className="animate-howl-tilt">
        <path d="M78 76 L62 40 L92 66 Z" fill={`url(#${furDark})`} />
        <path d="M122 76 L138 40 L108 66 Z" fill={`url(#${furDark})`} />
        <circle cx="100" cy="92" r="25" fill={`url(#${furLight})`} />
        <path d="M100 96 Q80 100 78 118 Q100 112 100 112z" fill={`url(#${chest})`} />
        <path d="M100 96 Q120 100 122 118 Q100 112 100 112z" fill={`url(#${chest})`} />
        <path d="M92 96 L84 106 L100 108z" fill="#e2e8f0" />
        <path d="M108 96 L116 106 L100 108z" fill="#e2e8f0" />
        <ellipse cx="87" cy="88" rx="4" ry="3" fill="#facc15" />
        <ellipse cx="113" cy="88" rx="4" ry="3" fill="#facc15" />
        <circle cx="87" cy="88" r="1.6" fill="#0f172a" />
        <circle cx="113" cy="88" r="1.6" fill="#0f172a" />
        <ellipse cx="100" cy="106" rx="3.5" ry="2.6" fill="#0f172a" />
        <ellipse cx="100" cy="114" rx="6" ry="8" fill="#1e293b" />
      </g>
    </g>
  );
}

// ---------- Polar Bear · Arctic Snow ----------
function PolarBear({ walking }: { walking: boolean }) {
  const uid = useId();
  const fur = `bear-fur-${uid}`;
  const belly = `bear-belly-${uid}`;
  const leg = `bear-leg-${uid}`;

  return (
    <g className={walking ? 'animate-body-bounce' : 'animate-shiver'}>
      <defs>
        <ShadeGradient id={fur} light="#ffffff" base="#f8fafc" dark="#cbd5e1" />
        <ShadeGradient id={belly} light="#ffffff" base="#eef4fb" dark="#c7d2e0" />
        <ShadeGradient id={leg} light="#f1f5f9" base="#e2e8f0" dark="#94a3b8" />
      </defs>
      <Leg x={78} y={150} width={14} height={26} fill={`url(#${leg})`} walking={walking} phase="a" />
      <Leg x={108} y={150} width={14} height={26} fill={`url(#${leg})`} walking={walking} phase="b" />
      <ellipse cx="85" cy="178" rx="11" ry="5" fill="#0f172a" opacity="0.5" />
      <ellipse cx="115" cy="178" rx="11" ry="5" fill="#0f172a" opacity="0.5" />
      <ellipse cx="100" cy="132" rx="44" ry="38" fill={`url(#${fur})`} />
      <ellipse cx="100" cy="148" rx="24" ry="18" fill={`url(#${belly})`} />
      <Highlight cx={84} cy={110} rx={13} ry={9} />
      <circle cx="76" cy="72" r="10" fill={`url(#${fur})`} />
      <circle cx="124" cy="72" r="10" fill={`url(#${fur})`} />
      <circle cx="76" cy="73" r="5" fill={`url(#${belly})`} />
      <circle cx="124" cy="73" r="5" fill={`url(#${belly})`} />
      <circle cx="100" cy="96" r="30" fill={`url(#${fur})`} />
      <ellipse cx="100" cy="106" rx="15" ry="12" fill={`url(#${belly})`} />
      <circle cx="89" cy="93" r="3.6" fill="#0f172a" />
      <circle cx="111" cy="93" r="3.6" fill="#0f172a" />
      <ellipse cx="100" cy="108" rx="5" ry="3.6" fill="#0f172a" />
      {/* mittens — "wear gloves" */}
      <ellipse cx="85" cy="177" rx="9" ry="7" fill="#ef4444" />
      <ellipse cx="115" cy="177" rx="9" ry="7" fill="#ef4444" />
      {/* scarf — "bundle up" */}
      <path d="M72 118 Q100 132 128 118 L124 129 Q100 141 76 129z" fill="#ef4444" />
      <rect x="94" y="126" width="10" height="22" rx="3" fill="#dc2626" />
      {/* knit hat — "wear a warm coat, hat" */}
      <path d="M72 68 Q100 38 128 68 Q100 58 72 68z" fill="#ef4444" />
      <circle cx="100" cy="41" r="5" fill="white" />
    </g>
  );
}

// ---------- Reindeer · Polar Night ----------
function Reindeer({ walking }: { walking: boolean }) {
  const uid = useId();
  const fur = `deer-fur-${uid}`;
  const antler = `deer-antler-${uid}`;
  const cream = `deer-cream-${uid}`;

  return (
    <g className={walking ? 'animate-body-bounce' : 'animate-bob-y'} style={{ transformOrigin: '100px 170px' }}>
      <defs>
        <ShadeGradient id={fur} light="#c98a52" base="#a3673f" dark="#6b4423" />
        <ShadeGradient id={antler} light="#a3673f" base="#8a5a37" dark="#5c3a22" />
        <ShadeGradient id={cream} light="#f5e1c4" base="#e9c9a4" dark="#c2a377" />
      </defs>
      <Leg x={80} y={150} width={11} height={26} fill={`url(#${antler})`} walking={walking} phase="a" />
      <Leg x={109} y={150} width={11} height={26} fill={`url(#${antler})`} walking={walking} phase="b" />
      <ellipse cx="85" cy="178" rx="8" ry="4" fill="#5c3a22" />
      <ellipse cx="115" cy="178" rx="8" ry="4" fill="#5c3a22" />
      <ellipse cx="100" cy="132" rx="36" ry="32" fill={`url(#${fur})`} />
      <ellipse cx="100" cy="148" rx="18" ry="15" fill={`url(#${cream})`} />
      <Highlight cx={86} cy={112} rx={10} ry={7} />
      <path
        d="M82 70 Q76 48 62 44 Q70 40 80 46 Q78 34 88 28 Q84 42 92 50 Q90 58 84 68z"
        fill={`url(#${antler})`}
      />
      <path
        d="M118 70 Q124 48 138 44 Q130 40 120 46 Q122 34 112 28 Q116 42 108 50 Q110 58 116 68z"
        fill={`url(#${antler})`}
      />
      <circle cx="100" cy="94" r="25" fill={`url(#${fur})`} />
      <ellipse cx="100" cy="106" rx="12" ry="10" fill={`url(#${cream})`} />
      <circle cx="89" cy="90" r="3.8" fill="#0f172a" />
      <circle cx="111" cy="90" r="3.8" fill="#0f172a" />
      <circle cx="90.3" cy="88.6" r="1.1" fill="white" />
      <circle cx="112.3" cy="88.6" r="1.1" fill="white" />
      <circle cx="100" cy="110" r="5.5" fill="#ef4444" />
      <Highlight cx={98} cy={108} rx={1.8} ry={1.2} />
      <ellipse
        cx="112"
        cy="116"
        rx="6"
        ry="4"
        fill="#f1f5f9"
        opacity="0.85"
        className="animate-rise-fade"
      />
      {/* scarf — "layer up and cover exposed skin" */}
      <path d="M78 108 Q100 120 122 108 L118 116 Q100 126 82 116z" fill="#16a34a" />
      <rect x="94" y="114" width="9" height="18" rx="3" fill="#15803d" />
    </g>
  );
}

// ---------- Deer · Misty Fog ----------
function Deer({ walking }: { walking: boolean }) {
  const uid = useId();
  const fur = `deer2-fur-${uid}`;
  const leg = `deer2-leg-${uid}`;
  const cream = `deer2-cream-${uid}`;
  const fogFade = `fog-fade-${uid}`;
  const fogMask = `fog-mask-${uid}`;

  return (
    <g opacity="0.92">
      <defs>
        <ShadeGradient id={fur} light="#c2ab90" base="#a0876f" dark="#6e5a45" />
        <ShadeGradient id={leg} light="#a0876f" base="#8d7a66" dark="#5c4a38" />
        <ShadeGradient id={cream} light="#f7efe1" base="#e7dcc9" dark="#c4b494" />
        <linearGradient id={fogFade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="55%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0.15" />
        </linearGradient>
        <mask id={fogMask}>
          <rect x="0" y="0" width="200" height="200" fill={`url(#${fogFade})`} />
        </mask>
      </defs>
      <g mask={`url(#${fogMask})`}>
        <Leg x={81} y={152} width={10} height={24} fill={`url(#${leg})`} walking={walking} phase="a" />
        <Leg x={109} y={152} width={10} height={24} fill={`url(#${leg})`} walking={walking} phase="b" />
        <ellipse cx="100" cy="132" rx="34" ry="30" fill={`url(#${fur})`} />
        <ellipse cx="100" cy="148" rx="17" ry="13" fill={`url(#${cream})`} />
        <Highlight cx={87} cy={114} rx={9} ry={6} />
        <ellipse cx="115" cy="150" rx="6" ry="8" fill="white" />
        <g className="animate-ear-twitch">
          <path d="M80 82 Q58 68 60 48 Q80 58 88 78z" fill={`url(#${fur})`} />
          <path d="M82 78 Q68 68 70 56 Q80 62 84 76z" fill="#e7c9b4" />
        </g>
        <g className="animate-ear-twitch" style={{ animationDelay: '0.5s' }}>
          <path d="M120 82 Q142 68 140 48 Q120 58 112 78z" fill={`url(#${fur})`} />
          <path d="M118 78 Q132 68 130 56 Q120 62 116 76z" fill="#e7c9b4" />
        </g>
        <circle cx="100" cy="98" r="24" fill={`url(#${fur})`} />
        <ellipse cx="100" cy="108" rx="11" ry="9" fill={`url(#${cream})`} />
        <ellipse cx="88" cy="93" rx="5" ry="6" fill="#0f172a" />
        <ellipse cx="112" cy="93" rx="5" ry="6" fill="#0f172a" />
        <circle cx="89.5" cy="90.5" r="1.4" fill="white" />
        <circle cx="113.5" cy="90.5" r="1.4" fill="white" />
        <ellipse cx="100" cy="109" rx="3" ry="2.2" fill="#3f2a1c" />
        {/* lantern — "use low beams", lighting the way through the fog */}
        <g className="animate-lantern-glow">
          <path d="M136 145 Q139 138 142 145" fill="none" stroke="#78716c" strokeWidth="2" />
          <rect x="132" y="145" width="14" height="16" rx="2" fill="#fde68a" stroke="#78716c" strokeWidth="1.5" />
          <circle cx="139" cy="153" r="4" fill="#facc15" />
        </g>
      </g>
    </g>
  );
}

// ---------- Falcon · Strong Winds ----------
function Falcon() {
  const uid = useId();
  const body = `falcon-body-${uid}`;
  const wing = `falcon-wing-${uid}`;
  const chest = `falcon-chest-${uid}`;

  return (
    <g>
      <defs>
        <ShadeGradient id={body} light="#94a3b8" base="#64748b" dark="#334155" />
        <ShadeGradient id={wing} light="#64748b" base="#475569" dark="#1e293b" />
        <ShadeGradient id={chest} light="#ffffff" base="#e2e8f0" dark="#94a3b8" />
      </defs>
      <g stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" opacity="0.55">
        <path d="M20 110 Q40 106 56 112" fill="none" />
        <path d="M16 128 Q38 122 58 130" fill="none" />
        <path d="M24 146 Q42 142 56 148" fill="none" />
      </g>
      <g className="animate-bob-y" style={{ transformOrigin: '100px 170px' }}>
        <path d="M92 178 L88 168 L96 172z" fill="#eab308" />
        <path d="M108 178 L112 168 L104 172z" fill="#eab308" />
        <g className="animate-wing-flap" style={{ transformOrigin: '76px 128px' }}>
          <path d="M70 118 Q20 108 8 138 Q40 138 58 150 Q60 132 70 118z" fill={`url(#${wing})`} />
        </g>
        <g className="animate-wing-flap" style={{ transformOrigin: '124px 128px', animationDelay: '0.05s' }}>
          <path d="M130 118 Q180 108 192 138 Q160 138 142 150 Q140 132 130 118z" fill={`url(#${wing})`} />
        </g>
        <ellipse cx="100" cy="132" rx="26" ry="36" fill={`url(#${body})`} />
        <ellipse cx="100" cy="150" rx="14" ry="20" fill={`url(#${chest})`} />
        <path d="M92 152 L100 148 L108 152" stroke="#94a3b8" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M90 162 L100 158 L110 162" stroke="#94a3b8" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="100" cy="94" r="20" fill={`url(#${body})`} />
        <path d="M86 88 Q100 78 114 88 Q112 100 100 100 Q88 100 86 88z" fill="#334155" />
        <circle cx="91" cy="90" r="3.6" fill="#facc15" />
        <circle cx="109" cy="90" r="3.6" fill="#facc15" />
        <circle cx="91" cy="90" r="1.8" fill="#0f172a" />
        <circle cx="109" cy="90" r="1.8" fill="#0f172a" />
        <path d="M96 98 L100 104 L104 98z" fill="#eab308" />
        {/* windbreaker bandana — "secure loose items, windbreaker" */}
        <g className="animate-flutter" style={{ transformOrigin: '100px 106px' }}>
          <path d="M84 104 Q100 120 116 104 L100 130z" fill="#ef4444" />
        </g>
      </g>
    </g>
  );
}

// ---------- Sheep · Overcast Calm ----------
const SHEEP_WOOL_PUFFS = [
  { cx: 70, cy: 120, r: 20 },
  { cx: 92, cy: 106, r: 24 },
  { cx: 118, cy: 104, r: 25 },
  { cx: 138, cy: 118, r: 20 },
  { cx: 100, cy: 138, r: 26 },
  { cx: 76, cy: 140, r: 18 },
  { cx: 126, cy: 140, r: 18 },
];

function Sheep({ walking }: { walking: boolean }) {
  const uid = useId();
  const face = `sheep-face-${uid}`;
  const wool = `sheep-wool-${uid}`;
  const woolMask = `sheep-wool-mask-${uid}`;

  return (
    <g className="animate-wool-bounce">
      <defs>
        <ShadeGradient id={face} light="#475569" base="#334155" dark="#0f172a" />
        <radialGradient id={wool} cx="35%" cy="22%" r="85%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#c7d2e0" />
        </radialGradient>
        <mask id={woolMask}>
          <g fill="white">
            {SHEEP_WOOL_PUFFS.map((p, i) => (
              <circle key={i} cx={p.cx} cy={p.cy} r={p.r} />
            ))}
          </g>
        </mask>
      </defs>
      <Leg x={80} y={156} width={10} height={20} fill={`url(#${face})`} walking={walking} phase="a" />
      <Leg x={110} y={156} width={10} height={20} fill={`url(#${face})`} walking={walking} phase="b" />
      <rect x="42" y="76" width="124" height="94" fill={`url(#${wool})`} mask={`url(#${woolMask})`} />
      <g>
        <path d="M62 130 Q54 118 60 108 Q68 116 68 128z" fill={`url(#${face})`} />
        <path d="M64 128 Q60 120 64 114 Q68 120 68 128z" fill="#475569" />
      </g>
      <ellipse cx="80" cy="132" rx="22" ry="20" fill={`url(#${face})`} />
      <ellipse cx="80" cy="140" rx="11" ry="8" fill="#475569" />
      <circle cx="72" cy="126" r="3.6" fill="white" />
      <circle cx="88" cy="126" r="3.6" fill="white" />
      <circle cx="72" cy="126" r="1.8" fill="#0f172a" />
      <circle cx="88" cy="126" r="1.8" fill="#0f172a" />
      <ellipse cx="80" cy="140" rx="3" ry="2" fill="#0f172a" />
      {/* bandana — "a light jacket should keep you comfortable" */}
      <path d="M62 146 Q80 158 98 146 L80 166z" fill="#3b82f6" />
    </g>
  );
}

// ---------- Owl · Clear Night ----------
function Owl({ walking }: { walking: boolean }) {
  const uid = useId();
  const fur = `owl-fur-${uid}`;
  const cream = `owl-cream-${uid}`;

  return (
    <g className="animate-bob-y" style={{ transformOrigin: '100px 172px' }}>
      <defs>
        <ShadeGradient id={fur} light="#ab8f68" base="#8b7355" dark="#5c4a38" />
        <ShadeGradient id={cream} light="#f7efe1" base="#e7dcc9" dark="#c4b494" />
      </defs>
      <path d="M70 172 L64 180 L74 178z" fill="#eab308" />
      <path d="M130 172 L136 180 L126 178z" fill="#eab308" />
      <g
        className={walking ? 'animate-wing-flap' : undefined}
        style={{ transformOrigin: '58px 130px' }}
      >
        <path d="M68 122 Q40 128 42 150 Q58 146 70 136z" fill={`url(#${fur})`} />
      </g>
      <g
        className={walking ? 'animate-wing-flap' : undefined}
        style={{ transformOrigin: '142px 130px', animationDelay: '0.05s' }}
      >
        <path d="M132 122 Q160 128 158 150 Q142 146 130 136z" fill={`url(#${fur})`} />
      </g>
      <ellipse cx="100" cy="138" rx="38" ry="42" fill={`url(#${fur})`} />
      <ellipse cx="100" cy="150" rx="20" ry="24" fill={`url(#${cream})`} />
      {/* shawl — "a light layer will keep you comfortable" */}
      <path d="M66 118 Q100 134 134 118 L129 132 Q100 148 71 132z" fill="#7c3aed" opacity="0.92" />
      <circle cx="88" cy="140" r="2.4" fill="#8b7355" />
      <circle cx="112" cy="146" r="2.4" fill="#8b7355" />
      <circle cx="94" cy="158" r="2.4" fill="#8b7355" />
      <circle cx="108" cy="164" r="2.4" fill="#8b7355" />
      <path d="M84 66 L76 44 L96 64z" fill={`url(#${fur})`} />
      <path d="M116 66 L124 44 L104 64z" fill={`url(#${fur})`} />
      <circle cx="100" cy="94" r="34" fill={`url(#${fur})`} />
      <circle cx="100" cy="96" r="26" fill={`url(#${cream})`} />
      <g className="animate-blink-slow" style={{ transformOrigin: '86px 94px' }}>
        <circle cx="86" cy="94" r="14" fill="white" />
        <circle cx="86" cy="94" r="9" fill="#c2740c" />
        <circle cx="86" cy="94" r="4.5" fill="#0f172a" />
        <circle cx="82.5" cy="90.5" r="1.6" fill="white" />
      </g>
      <g className="animate-blink-slow" style={{ transformOrigin: '114px 94px', animationDelay: '0.15s' }}>
        <circle cx="114" cy="94" r="14" fill="white" />
        <circle cx="114" cy="94" r="9" fill="#c2740c" />
        <circle cx="114" cy="94" r="4.5" fill="#0f172a" />
        <circle cx="110.5" cy="90.5" r="1.6" fill="white" />
      </g>
      <path d="M96 106 L100 114 L104 106z" fill="#eab308" />
    </g>
  );
}
