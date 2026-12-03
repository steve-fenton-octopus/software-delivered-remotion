import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  DiamondBackground,
  monoFont,
  octopus,
  OctopusLogo,
} from './octopus/OctopusStyle';

const title = 'Software Delivered';

const clamp = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

// Chevron geometry, same as YouTubeIntro.
const tipX = 960;
const tipY = 238;
const sideY = 842;
const slope = (sideY - tipY) / tipX;
const overreach = 200;

// How far the title and the chevron sit below their YouTubeIntro positions.
// Both move by the same amount, so the chevron tip still meets the bottom of
// the title at frame 70, which is what sets the title moving. The title's
// centre starts just above the middle of the frame.
const drop = 350;
// The whole chevron animation sits this much higher than the title's box, so
// its tip reaches into the bottom of the letters at the hit. After the slide,
// the title rests on the slope's line rather than just above it, so it looks
// like the title lands on the slope and then slides down it.
const chevronRaise = 60;

// Same motion as YouTubeIntro, drawn in the Octopus podcast thumbnail style.
export const YouTubeIntroOctopus: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  const arrowProgress = spring({
    frame: frame - 60,
    fps,
    config: {damping: 14, stiffness: 100},
  });
  const titleProgress = spring({
    frame: frame - 30,
    fps,
    config: {damping: 13, stiffness: 125},
  });
  const tiltProgress = spring({
    frame: frame - 70,
    fps,
    config: {damping: 22, stiffness: 45},
  });
  const slideProgress = spring({
    frame: frame - 87,
    fps,
    config: {damping: 22, stiffness: 45},
  });
  const impactBounce = interpolate(
    frame,
    [70, 73, 78, 83],
    [0, -64, 16, 0],
    clamp,
  );
  const exitProgress = interpolate(frame, [150, 195], [0, 1], clamp);
  const exitTravel = exitProgress * exitProgress;
  const chevronExitProgress = interpolate(frame, [195, 225], [0, 1], clamp);
  const chevronDrop = chevronExitProgress ** 3 * 2200;
  const titleOpacity = interpolate(frame, [30, 39], [0, 1], clamp);

  // The logo takes its thumbnail spot once the title has moved onto the
  // chevron, and leaves with the chevron.
  const logoIn = spring({
    frame: frame - 105,
    fps,
    config: {damping: 20, stiffness: 90},
  });
  const logoOut = interpolate(frame, [195, 210], [0, 1], clamp);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <DiamondBackground height={height} width={width} />

      <OctopusLogo
        centerY={69}
        height={54}
        offsetY={interpolate(logoIn, [0, 1], [-24, 0]) - 40 * logoOut}
        opacity={Math.min(logoIn, 1) * (1 - logoOut)}
      />

      <AbsoluteFill
        style={{
          transform: `translateY(${chevronDrop}px) rotate(${chevronExitProgress * 45}deg)`,
          transformOrigin: 'left bottom',
        }}
      >
        <svg
          aria-hidden
          height="100%"
          viewBox="0 0 1920 1080"
          width="100%"
          preserveAspectRatio="xMidYMid meet"
          style={{
            transform: `translateY(${interpolate(arrowProgress, [0, 1], [1100, 0]) + drop - chevronRaise}px) scale(1.1)`,
            transformOrigin: 'center center',
            overflow: 'visible',
          }}
        >
          <path
            d={`M ${tipX} ${tipY} L ${tipX * 2 + overreach} ${sideY + slope * overreach} L ${tipX * 2 + overreach} 1400 L ${-overreach} 1400 L ${-overreach} ${sideY + slope * overreach} Z`}
            fill={octopus.chevron}
          />
          <path
            d={`M ${-overreach} ${sideY + slope * overreach} L ${tipX} ${tipY} L ${tipX * 2 + overreach} ${sideY + slope * overreach}`}
            fill="none"
            stroke={octopus.theme}
            strokeLinejoin="miter"
            strokeMiterlimit={20}
            strokeWidth={5}
          />
        </svg>
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          top: 48 + drop,
          left: 0,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          opacity: titleOpacity,
          transform: `translate(${interpolate(slideProgress, [0, 1], [0, -440]) - 1100 * exitTravel}px, ${interpolate(titleProgress, [0, 1], [-36, 0]) + interpolate(slideProgress, [0, 1], [0, 283]) + impactBounce + 693 * exitTravel}px) scale(${interpolate(slideProgress, [0, 1], [1, 0.62])}) rotate(${interpolate(tiltProgress, [0, 1], [-3, -32])}deg)`,
        }}
      >
        <div
          style={{
            color: octopus.text,
            fontFamily: monoFont,
            fontWeight: 700,
            fontSize: 136,
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};
