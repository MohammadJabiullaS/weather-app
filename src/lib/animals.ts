import type { MascotPose } from './tips';

export interface AnimalInfo {
  name: string;
  archetype: string;
}

// Each weather mood is embodied by an animal naturally suited to that
// climate, rather than a generic character wearing weather-appropriate gear.
export const ANIMAL_INFO: Record<MascotPose, AnimalInfo> = {
  hot: { name: 'Fennec Fox', archetype: 'Desert Heat' },
  sunny: { name: 'Red Fox', archetype: 'Pleasant & Mild' },
  rain: { name: 'Tree Frog', archetype: 'Tropical Rain' },
  storm: { name: 'Wolf', archetype: 'Thunderstorm' },
  snow: { name: 'Polar Bear', archetype: 'Arctic Snow' },
  cold: { name: 'Reindeer', archetype: 'Polar Night' },
  fog: { name: 'Deer', archetype: 'Misty Fog' },
  windy: { name: 'Falcon', archetype: 'Strong Winds' },
  cloudy: { name: 'Sheep', archetype: 'Overcast Calm' },
  night: { name: 'Owl', archetype: 'Clear Night' },
};
