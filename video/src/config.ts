import screensData from '../screens.json' with { type: 'json' };

export const FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const TRANSITION_DURATION = 20; // frames for crossfade

export interface Section {
  name: string;
  yStart: number;
  yEnd: number;
  duration: number;
  description: string;
}

export interface ScreenData {
  id: string;
  title: string;
  imagePath: string;
  width: number;
  height: number;
  sections: Section[];
}

export const screens: ScreenData[] = screensData.screens as unknown as ScreenData[];
export const projectName = screensData.projectName;
