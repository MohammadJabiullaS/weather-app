import { useId, useMemo } from 'react';
import type { Scene as SceneType } from '../lib/weatherCodes';
import type { MascotPose } from '../lib/tips';

interface Props {
  scene: SceneType;
  isDay: boolean;
  pose?: MascotPose;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed * 999) * 10000;
  return x - Math.floor(x);
}

function gradientFor(scene: SceneType, isDay: boolean, pose?: MascotPose): string {
  if (pose === 'hot') {
    return isDay
      ? 'linear-gradient(180deg, #7dd3fc 0%, #fbbf77 55%, #eab676 100%)'
      : 'linear-gradient(180deg, #1e2a4a 0%, #6b4a2f 100%)';
  }
  if (scene === 'thunderstorm') return 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)';
  if (scene === 'snow') {
    return isDay
      ? 'linear-gradient(180deg, #dbeafe 0%, #93c5fd 100%)'
      : 'linear-gradient(180deg, #1e293b 0%, #334155 100%)';
  }
  if (scene === 'rain' || scene === 'drizzle') {
    return isDay
      ? 'linear-gradient(180deg, #64748b 0%, #334155 100%)'
      : 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)';
  }
  if (scene === 'fog') {
    return isDay
      ? 'linear-gradient(180deg, #cbd5e1 0%, #94a3b8 100%)'
      : 'linear-gradient(180deg, #334155 0%, #1e293b 100%)';
  }
  if (scene === 'overcast') {
    return isDay
      ? 'linear-gradient(180deg, #94a3b8 0%, #64748b 100%)'
      : 'linear-gradient(180deg, #1e293b 0%, #334155 100%)';
  }
  if (scene === 'cloudy') {
    return isDay
      ? 'linear-gradient(180deg, #7dd3fc 0%, #38bdf8 100%)'
      : 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)';
  }
  // clear
  return isDay
    ? 'linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)'
    : 'linear-gradient(180deg, #0f172a 0%, #1e2a4a 100%)';
}

// Puffs that make up a cumulus silhouette. Rendered into a <mask> so a single
// smooth gradient can shade the whole cloud with no seams between circles.
const CLOUD_PUFFS = [
  { cx: 26, cy: 54, r: 20 },
  { cx: 50, cy: 46, r: 25 },
  { cx: 78, cy: 40, r: 27 },
  { cx: 106, cy: 44, r: 24 },
  { cx: 132, cy: 54, r: 18 },
  { cx: 62, cy: 26, r: 17 },
  { cx: 92, cy: 24, r: 16 },
];

function Cloud({ style, opacity = 1 }: { style: React.CSSProperties; opacity?: number }) {
  const uid = useId();
  const gradId = `cloud-grad-${uid}`;
  const maskId = `cloud-mask-${uid}`;

  return (
    <svg viewBox="0 0 160 80" className="absolute" style={{ ...style, opacity }} aria-hidden>
      <defs>
        <radialGradient id={gradId} cx="32%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f4f8fc" />
          <stop offset="100%" stopColor="#cfdbe8" />
        </radialGradient>
        <mask id={maskId}>
          <g fill="white">
            {CLOUD_PUFFS.map((p, i) => (
              <circle key={i} cx={p.cx} cy={p.cy} r={p.r} />
            ))}
          </g>
        </mask>
      </defs>
      <rect x="0" y="0" width="160" height="80" fill={`url(#${gradId})`} mask={`url(#${maskId})`} />
    </svg>
  );
}

export function Scene({ scene, isDay, pose }: Props) {
  const isHot = pose === 'hot';
  const isAuroraCold = pose === 'cold' && !isDay;
  const showClouds = scene !== 'clear' && !isHot;
  const showRain = (scene === 'rain' || scene === 'drizzle' || scene === 'thunderstorm') && !isHot;
  const showSnow = scene === 'snow' && !isHot;
  const showFog = scene === 'fog' && !isHot;
  const showLightning = scene === 'thunderstorm' && !isHot;

  const drops = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        left: seededRandom(i) * 100,
        delay: seededRandom(i + 50) * 2,
        duration: 0.6 + seededRandom(i + 100) * 0.5,
        height: 12 + seededRandom(i + 150) * 10,
      })),
    [],
  );

  const flakes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        left: seededRandom(i + 200) * 100,
        delay: seededRandom(i + 250) * 6,
        duration: 6 + seededRandom(i + 300) * 5,
        size: 3 + seededRandom(i + 350) * 4,
      })),
    [],
  );

  const clouds = useMemo(
    () =>
      Array.from({ length: scene === 'overcast' || scene === 'thunderstorm' ? 5 : 3 }, (_, i) => ({
        top: 8 + seededRandom(i + 400) * 45,
        width: 90 + seededRandom(i + 450) * 90,
        duration: 35 + seededRandom(i + 500) * 40,
        delay: -seededRandom(i + 550) * 40,
        opacity: 0.55 + seededRandom(i + 600) * 0.4,
      })),
    [scene],
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 45 }, (_, i) => ({
        left: seededRandom(i + 700) * 100,
        top: seededRandom(i + 750) * 55,
        delay: seededRandom(i + 800) * 3,
        size: 1 + seededRandom(i + 850) * 1.5,
      })),
    [],
  );

  const sandGrains = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        top: 50 + seededRandom(i + 900) * 42,
        delay: seededRandom(i + 950) * 6,
        duration: 5 + seededRandom(i + 1000) * 4,
        size: 2 + seededRandom(i + 1050) * 2,
      })),
    [],
  );

  return (
    <div
      className="absolute inset-0 overflow-hidden transition-[background] duration-700"
      style={{ background: gradientFor(scene, isDay, pose) }}
      aria-hidden
    >
      {isAuroraCold && (
        <div className="absolute inset-x-0 top-0 h-2/3 overflow-hidden">
          <div
            className="absolute left-[-10%] right-[-10%] top-[6%] h-24 blur-xl animate-aurora-wave"
            style={{ background: 'linear-gradient(90deg, transparent, #4ade80, #a78bfa, transparent)' }}
          />
          <div
            className="absolute left-[-10%] right-[-10%] top-[18%] h-20 blur-xl animate-aurora-wave"
            style={{
              background: 'linear-gradient(90deg, transparent, #34d399, #818cf8, transparent)',
              animationDelay: '-2.5s',
            }}
          />
        </div>
      )}

      {isHot && (
        <div className="absolute inset-0">
          {sandGrains.map((g, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-amber-100/70"
              style={{
                top: `${g.top}%`,
                width: g.size,
                height: g.size,
                left: '-4%',
                animation: `sand-drift ${g.duration}s linear infinite`,
                animationDelay: `${g.delay}s`,
              }}
            />
          ))}
          <div
            className="absolute left-0 right-0 bottom-[8%] h-10 bg-amber-100/30 blur-md animate-heat-shimmer"
          />
          <div
            className="absolute left-0 right-0 bottom-[18%] h-8 bg-amber-100/20 blur-md animate-heat-shimmer"
            style={{ animationDelay: '-1.1s' }}
          />
        </div>
      )}

      {!isDay && scene !== 'thunderstorm' && (
        <div className="absolute inset-0">
          {stars.map((s, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {scene === 'clear' && isDay && (
        <div className="absolute right-[4%] top-[5%] sm:right-[12%] sm:top-[14%] animate-float-y">
          <div className="relative w-12 h-12 sm:w-28 sm:h-28">
            <div className="absolute inset-0 rounded-full bg-amber-300/40 blur-xl animate-sun-pulse" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-amber-200 to-amber-500 animate-sun-pulse" />
          </div>
        </div>
      )}

      {scene === 'clear' && !isDay && (
        <div className="absolute right-[6%] top-[5%] sm:right-[14%] sm:top-[12%] w-9 h-9 sm:w-20 sm:h-20 animate-moon-glow">
          <svg viewBox="0 0 24 24" className="w-full h-full text-slate-100">
            <path
              d="M20 14.5a8 8 0 1 1-9-11 6.3 6.3 0 0 0 9 9 8 8 0 0 1 0 2z"
              fill="currentColor"
            />
          </svg>
        </div>
      )}

      {showFog && (
        <>
          <div
            className="absolute left-0 right-0 h-16 bg-white/30 blur-md animate-fog-drift"
            style={{ top: '30%', animationDelay: '0s' }}
          />
          <div
            className="absolute left-0 right-0 h-20 bg-white/25 blur-md animate-fog-drift"
            style={{ top: '55%', animationDelay: '-4s' }}
          />
          <div
            className="absolute left-0 right-0 h-14 bg-white/20 blur-md animate-fog-drift"
            style={{ top: '75%', animationDelay: '-8s' }}
          />
        </>
      )}

      {showClouds &&
        clouds.map((c, i) => (
          <Cloud
            key={i}
            opacity={c.opacity}
            style={{
              top: `${c.top}%`,
              width: c.width,
              animation: `cloud-drift ${c.duration}s linear infinite`,
              animationDelay: `${c.delay}s`,
            }}
          />
        ))}

      {showLightning && (
        <>
          <div
            className="absolute inset-0 bg-white"
            style={{ opacity: 0, animation: 'lightning-flash 7s ease-in-out infinite' }}
          />
          <div
            className="absolute inset-0 bg-white"
            style={{
              opacity: 0,
              animation: 'lightning-flash 11s ease-in-out infinite',
              animationDelay: '3s',
              animationFillMode: 'backwards',
            }}
          />
        </>
      )}

      {showRain && (
        <div className="absolute inset-0">
          {drops.map((d, i) => (
            <span
              key={i}
              className="absolute w-[2px] rounded-full bg-sky-100/70"
              style={{
                left: `${d.left}%`,
                height: d.height,
                top: '-5%',
                animation: `raindrop-fall ${d.duration}s linear infinite`,
                animationDelay: `${d.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {showSnow && (
        <div className="absolute inset-0">
          {flakes.map((f, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                top: '-5%',
                animation: `snowflake-fall ${f.duration}s linear infinite`,
                animationDelay: `${f.delay}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
