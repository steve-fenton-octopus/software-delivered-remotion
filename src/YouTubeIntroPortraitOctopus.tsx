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

// Chevron geometry, same as YouTubeIntroPortrait.
const tipX = 540;
const tipY = 960;
const edgeX = 1140; // run from the tip to where the path turns down
const slope = 748 / edgeX;

// The whole chevron animation sits this much higher, so its tip reaches into
// the bottom of the letters at the hit. After the slide, the title rests on the
// slope's line, so it looks like it lands on the slope and then slides down it.
// This is the landscape intro's 60px, scaled to the smaller title (84px / 136px).
const chevronRaise = 37;

// Same motion as YouTubeIntroPortrait, drawn in the Octopus podcast thumbnail style.
export const YouTubeIntroPortraitOctopus: React.FC = () => {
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
    [0, -48, 12, 0],
    clamp,
  );
  const exitProgress = interpolate(frame, [150, 195], [0, 1], clamp);
  const exitTravel = exitProgress * exitProgress;
  const titleSlideX = interpolate(slideProgress, [0, 1], [0, -180]);
  const titleSlideY = interpolate(slideProgress, [0, 1], [0, 118]);
  const titleExitX = 1080 * exitTravel;
  const titleExitY = titleExitX * (118 / 180);
  const chevronExitProgress = interpolate(frame, [195, 225], [0, 1], clamp);
  const chevronDrop = chevronExitProgress ** 1.5 * 2600;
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
        centerY={700}
        height={60}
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
          viewBox="0 0 1080 1920"
          width="100%"
          preserveAspectRatio="xMidYMid meet"
          style={{
            transform: `translateY(${interpolate(arrowProgress, [0, 1], [1900, 0]) - chevronRaise}px) scale(1.1)`,
            transformOrigin: 'center center',
            overflow: 'visible',
          }}
        >
          <path
            d={`M ${tipX} ${tipY} L ${tipX + edgeX} ${tipY + edgeX * slope} L ${tipX + edgeX} 5000 L ${tipX - edgeX} 5000 L ${tipX - edgeX} ${tipY + edgeX * slope} Z`}
            fill={octopus.chevron}
          />
          <path
            d={`M ${tipX - edgeX} ${tipY + edgeX * slope} L ${tipX} ${tipY} L ${tipX + edgeX} ${tipY + edgeX * slope}`}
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
          top: '50%',
          left: 0,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          opacity: titleOpacity,
          transform: `translate(${titleSlideX - titleExitX}px, calc(-50% + ${interpolate(titleProgress, [0, 1], [-36, 0]) + titleSlideY + impactBounce - 50 + titleExitY}px)) scale(${interpolate(slideProgress, [0, 1], [1, 0.62])}) rotate(${interpolate(tiltProgress, [0, 1], [-3, -33.3])}deg)`,
        }}
      >
        <div
          style={{
            color: octopus.text,
            fontFamily: monoFont,
            fontWeight: 700,
            fontSize: 84,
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
