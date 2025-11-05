//1.  Using Dimentions and PixelRatio api

import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 365;

export const normalizeFontsize = (size: number) => {
  const newSize = size * scale;
  return Math.floor(PixelRatio.roundToNearestPixel(newSize));
};

// 2. Using third party plugins;
//
