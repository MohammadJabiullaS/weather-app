import { Mascot } from './Mascot';
import type { MascotPose } from '../lib/tips';

// Birds cross the sky rather than walk the ground.
const FLIES: Partial<Record<MascotPose, boolean>> = { windy: true, night: true };

interface Props {
  pose: MascotPose;
}

// A second, decorative copy of the mascot that wanders across the fixed
// weather background — the AdviceCard keeps the accessible, static portrait.
// Kept deliberately understated (small, slow, translucent) so it reads as a
// considered brand touch rather than competing with the weather data for
// attention; it's opt-in (see the header toggle in App.tsx) for that reason.
export function RoamingAnimal({ pose }: Props) {
  const flies = Boolean(FLIES[pose]);

  return (
    <div
      aria-hidden="true"
      className="absolute left-0 opacity-60"
      style={{
        bottom: flies ? undefined : '5%',
        top: flies ? '12%' : undefined,
        animation: `${flies ? 'roam-fly' : 'roam-walk'} ${flies ? 46 : 55}s ease-in-out infinite`,
      }}
    >
      <Mascot pose={pose} walking className="w-12 h-12 sm:w-16 sm:h-16 drop-shadow-sm" />
    </div>
  );
}
