import {Composition} from 'remotion';
import {YouTubeIntro} from './YouTubeIntro';
import {YouTubeIntroPortrait} from './YouTubeIntroPortrait';
import {SoftwareDeliveredBadge} from './SoftwareDeliveredBadge';
import {YouTubeIntroOctopus} from './YouTubeIntroOctopus';
import {YouTubeIntroPortraitOctopus} from './YouTubeIntroPortraitOctopus';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="YouTubeIntro"
        component={YouTubeIntro}
        durationInFrames={256}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YouTubeIntroPortrait"
        component={YouTubeIntroPortrait}
        durationInFrames={256}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="YouTubeIntroOctopus"
        component={YouTubeIntroOctopus}
        durationInFrames={256}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YouTubeIntroPortraitOctopus"
        component={YouTubeIntroPortraitOctopus}
        durationInFrames={256}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SoftwareDeliveredBadge"
        component={SoftwareDeliveredBadge}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1080}
      />
    </>
  );
};
