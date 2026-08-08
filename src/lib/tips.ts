import type { Scene } from './weatherCodes';

export type MascotPose =
  | 'sunny'
  | 'hot'
  | 'rain'
  | 'storm'
  | 'snow'
  | 'fog'
  | 'windy'
  | 'cloudy'
  | 'cold'
  | 'night';

export interface Advice {
  pose: MascotPose;
  headline: string;
  message: string;
}

interface AdviceInput {
  scene: Scene;
  isDay: boolean;
  temperatureC: number;
  windSpeedKmh: number;
  uvIndexMax: number;
  precipProbability: number;
}

// Priority-ordered: the first matching rule wins, so severe/actionable
// conditions (storms, snow, extreme heat) always outrank a plain "it's cloudy".
export function getAdvice({
  scene,
  isDay,
  temperatureC,
  windSpeedKmh,
  uvIndexMax,
  precipProbability,
}: AdviceInput): Advice {
  if (scene === 'thunderstorm') {
    return {
      pose: 'storm',
      headline: "It's stormy out",
      message: 'Thunderstorms nearby — stay indoors if you can, and avoid open fields or tall trees.',
    };
  }

  if (scene === 'snow') {
    return {
      pose: 'snow',
      headline: 'Snow is falling',
      message: 'Bundle up! Wear a warm coat, gloves, and a hat, and watch for icy patches underfoot.',
    };
  }

  if (scene === 'rain' || scene === 'drizzle' || precipProbability >= 60) {
    return {
      pose: 'rain',
      headline: 'Rain is likely',
      message: 'Grab an umbrella and a waterproof jacket before you head out today.',
    };
  }

  if (scene === 'fog') {
    return {
      pose: 'fog',
      headline: 'Foggy conditions',
      message: 'Visibility is low — drive slowly, use low beams, and give extra space on the road.',
    };
  }

  if (temperatureC >= 33) {
    return {
      pose: 'hot',
      headline: "It's very hot",
      message: 'High heat today — drink plenty of water, seek shade, and limit time outdoors at midday.',
    };
  }

  if (temperatureC <= 2) {
    return {
      pose: 'cold',
      headline: "It's freezing",
      message: 'Temperatures are near freezing — layer up and cover exposed skin before going out.',
    };
  }

  if (!isDay) {
    return {
      pose: 'night',
      headline: 'Clear night skies',
      message: 'Cool evening ahead — a light layer will keep you comfortable outside.',
    };
  }

  if (scene === 'clear' && uvIndexMax >= 6) {
    return {
      pose: 'sunny',
      headline: "It's sunny",
      message: 'UV is high today — wear sunscreen, sunglasses, and stay hydrated.',
    };
  }

  if (scene === 'clear') {
    return {
      pose: 'sunny',
      headline: 'Clear skies',
      message: 'Sunny and pleasant — still worth a bit of sunscreen if you’ll be out for a while.',
    };
  }

  if (windSpeedKmh >= 35) {
    return {
      pose: 'windy',
      headline: "It's breezy",
      message: 'Strong winds expected — secure loose items and consider a windbreaker.',
    };
  }

  return {
    pose: 'cloudy',
    headline: 'Overcast skies',
    message: 'Mild and cloudy — a light jacket should keep you comfortable today.',
  };
}
