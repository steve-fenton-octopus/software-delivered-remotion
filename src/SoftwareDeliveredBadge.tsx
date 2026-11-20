import {loadFont} from '@remotion/google-fonts/Bangers';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const {fontFamily} = loadFont('normal', {
  weights: ['400'],
  subsets: ['latin'],
});

const title = 'SOFTWARE DELIVERED';

// Same slope as the portrait chevron (rise 748 over run 1140, about 33.3°).
const slope = 748 / 1140;
const angle = (Math.atan(slope) * 180) / Math.PI;

// Zoomed in on the left slope: the title runs nearly corner to corner and the
// tip sits just inside the right edge.
const tipX = 1040;
const tipY = 330;
const textStartX = 95;
const textStartY = tipY + (tipX - textStartX) * slope;

// The corners outside this radius are transparent, so render with an alpha
// channel (see the build:badge script).
const cornerRadius = 120;

const clamp = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

// One loop is 300 frames (10s at 30 fps). The badge rests for most of it, then
// the chevron gives a small push and the title hops and lands. Every value
// returns to its resting state well before the last frame, so the loop is seamless.
export const SoftwareDeliveredBadge: React.FC = () => {
  const frame = useCurrentFrame();

  const chevronPush = interpolate(
    frame,
    [210, 218, 226, 236, 246],
    [0, -26, 6, -2, 0],
    clamp,
  );
  const titleHop = interpolate(
    frame,
    [214, 226, 238, 243, 249, 254],
    [0, -60, 0, -12, 0, 0],
    clamp,
  );
  const titleSquash = interpolate(
    frame,
    [236, 239, 244, 248],
    [1, 0.9, 1.03, 1],
    clamp,
  );
  const titleTilt = interpolate(frame, [214, 226, 238], [0, -3, 0], clamp);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#48d9f1',
        overflow: 'hidden',
        borderRadius: cornerRadius,
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            'radial-gradient(circle at 10px 10px, rgba(0, 133, 205, 0.16) 10px, transparent 10.5px), radial-gradient(circle at 30px 30px, rgba(0, 133, 205, 0.16) 10px, transparent 10.5px)',
          backgroundSize: '40px 40px',
        }}
      />

      <svg
        aria-hidden
        height="100%"
        viewBox="0 0 1080 1080"
        width="100%"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'visible',
          transform: `translateY(${chevronPush}px)`,
        }}
      >
        <defs>
          <pattern
            height="40"
            id="arrow-dots-badge"
            patternUnits="userSpaceOnUse"
            width="40"
          >
            <rect fill="#1675e5" height="40" width="40" />
            <circle cx="10" cy="10" fill="#0757bd" fillOpacity="0.72" r="10" />
            <circle cx="30" cy="30" fill="#0757bd" fillOpacity="0.72" r="10" />
          </pattern>
        </defs>
        <path
          d={`M ${tipX} ${tipY} L ${tipX + 1400} ${tipY + 1400 * slope} L ${tipX + 1400} 2400 L ${tipX - 1400} 2400 L ${tipX - 1400} ${tipY + 1400 * slope} Z`}
          fill="url(#arrow-dots-badge)"
          stroke="#05070a"
          strokeLinejoin="round"
          strokeWidth="28"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: textStartX,
          top: textStartY,
          transformOrigin: 'left top',
          transform: `translateY(${chevronPush}px) rotate(${-angle}deg) translateY(calc(-100% - 8px))`,
        }}
      >
        <div
          style={{
            transformOrigin: 'center bottom',
            transform: `translateY(${titleHop}px) rotate(${titleTilt}deg) scale(${1 / titleSquash}, ${titleSquash})`,
            color: '#fff',
            fontFamily,
            fontSize: 150,
            lineHeight: 1,
            letterSpacing: 1,
            whiteSpace: 'nowrap',
            WebkitTextStroke: '14px #05070a',
            paintOrder: 'stroke fill',
            textShadow:
              '5px 5px 0 #05070a, 10px 10px 0 #05070a, 15px 15px 0 #05070a',
          }}
        >
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};
