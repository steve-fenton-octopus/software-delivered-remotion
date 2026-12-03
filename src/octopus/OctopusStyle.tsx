import {loadFont} from '@remotion/google-fonts/CourierPrime';
import {useMemo} from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

// Matches the dark mode of the Octopus podcast image generator
// (podcast-image-generator/octo-podcast-images).
export const octopus = {
  canvas: '#272d3a',
  diamond: '#151b28', // the canvas colour shifted by -18 on each channel
  chevron: '#141820',
  theme: '#1a6be0',
  text: '#ffffff',
} as const;

export const {fontFamily: monoFont} = loadFont('normal', {
  weights: ['700'],
  subsets: ['latin'],
});

export const logoSrc = staticFile('octopus-logo-dark.png');
// The logo file is trimmed to its visible area, so this is its true shape.
export const logoAspect = 934 / 212;

// The generator lays out a 2560px-wide canvas. Video sizes scale from that by
// their longest edge, so the diamonds look the same in landscape and portrait.
const diamondPath = (width: number, height: number) => {
  const scale = Math.max(width, height) / 2560;
  const spacing = 44 * scale;
  const sizeTop = 4 * scale;
  const sizeBottom = 15 * scale;
  const half = spacing / 2;
  const parts: string[] = [];
  let row = 0;
  for (let y = half; y < height + spacing; y += half, row++) {
    const shiftX = row % 2 === 0 ? half : 0;
    const t = Math.min(Math.max(y / height, 0), 1);
    const size = sizeTop + (sizeBottom - sizeTop) * t;
    for (let x = shiftX; x < width + spacing; x += spacing) {
      parts.push(
        `M${x.toFixed(1)} ${(y - size).toFixed(1)}l${size.toFixed(1)} ${size.toFixed(1)}l${(-size).toFixed(1)} ${size.toFixed(1)}l${(-size).toFixed(1)} ${(-size).toFixed(1)}z`,
      );
    }
  }
  return parts.join('');
};

export const DiamondBackground: React.FC<{width: number; height: number}> = ({
  width,
  height,
}) => {
  const d = useMemo(() => diamondPath(width, height), [width, height]);
  return (
    <AbsoluteFill style={{backgroundColor: octopus.canvas}}>
      <svg
        aria-hidden
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        width={width}
      >
        <path d={d} fill={octopus.diamond} />
      </svg>
    </AbsoluteFill>
  );
};

export const OctopusLogo: React.FC<{
  centerY: number;
  height: number;
  opacity: number;
  offsetY?: number;
}> = ({centerY, height, opacity, offsetY = 0}) => (
  <Img
    src={logoSrc}
    style={{
      position: 'absolute',
      left: '50%',
      top: centerY - height / 2,
      height,
      width: height * logoAspect,
      opacity,
      transform: `translate(-50%, ${offsetY}px)`,
    }}
  />
);
