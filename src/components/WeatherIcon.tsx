import type { Scene } from '../lib/weatherCodes';

interface Props {
  scene: Scene;
  isDay?: boolean;
  className?: string;
}

// Hand-built weather glyphs (no emoji, no external icon set match for weather
// states) so every condition gets a crisp, consistent SVG at any size.
export function WeatherIcon({ scene, isDay = true, className = 'w-6 h-6' }: Props) {
  const common = { className, viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' };

  switch (scene) {
    case 'clear':
      return isDay ? (
        <svg {...common}>
          <circle cx="12" cy="12" r="4.5" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M12 2.5v2.5M12 19v2.5M21.5 12H19M5 12H2.5M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8M18.4 18.4l-1.8-1.8M7.4 7.4 5.6 5.6" />
          </g>
        </svg>
      ) : (
        <svg {...common}>
          <path
            d="M20 14.5a8 8 0 1 1-9-11 6.3 6.3 0 0 0 9 9 8 8 0 0 1 0 2z"
            fill="currentColor"
          />
        </svg>
      );
    case 'cloudy':
      return (
        <svg {...common}>
          {isDay && <circle cx="8" cy="9" r="3.2" fill="currentColor" opacity="0.85" />}
          <path
            d="M7 18a4 4 0 0 1-.6-7.95A5 5 0 0 1 16 9a4.5 4.5 0 0 1-.5 9H7z"
            fill="currentColor"
            opacity="0.95"
          />
        </svg>
      );
    case 'overcast':
      return (
        <svg {...common}>
          <path
            d="M6 17a4 4 0 0 1-.6-7.95 5.5 5.5 0 0 1 10.7-1.6A4.5 4.5 0 0 1 17.5 17H6z"
            fill="currentColor"
          />
        </svg>
      );
    case 'fog':
      return (
        <svg {...common}>
          <path
            d="M6.5 10.5a4 4 0 0 1 7.8-1.3A4.2 4.2 0 0 1 19 13H7a3.5 3.5 0 0 1-.5-2.5z"
            fill="currentColor"
            opacity="0.8"
          />
          <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M4 17h16M6 20h12" />
          </g>
        </svg>
      );
    case 'drizzle':
    case 'rain':
      return (
        <svg {...common}>
          <path
            d="M6.5 13.5a4 4 0 0 1 .3-8 5.5 5.5 0 0 1 10.4 1.6A4.2 4.2 0 0 1 16.5 15H7z"
            fill="currentColor"
          />
          <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M8 17.5 7 20M12.5 17.5l-1 2.5M17 17.5l-1 2.5" />
          </g>
        </svg>
      );
    case 'snow':
      return (
        <svg {...common}>
          <path
            d="M6.5 12.5a4 4 0 0 1 .3-8 5.5 5.5 0 0 1 10.4 1.6A4.2 4.2 0 0 1 16.5 14H7z"
            fill="currentColor"
          />
          <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M8 17v4M6 18.5l4 2M10 18.5l-4 2M16 17v4M14 18.5l4 2M18 18.5l-4 2" />
          </g>
        </svg>
      );
    case 'thunderstorm':
      return (
        <svg {...common}>
          <path
            d="M6.5 12.5a4 4 0 0 1 .3-8 5.5 5.5 0 0 1 10.4 1.6A4.2 4.2 0 0 1 16.5 14H7z"
            fill="currentColor"
          />
          <path
            d="M13 14.5 10 19h2.6l-1.6 4.5 5-6.5h-2.6l1.6-2.5z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" fill="currentColor" />
        </svg>
      );
  }
}
