import { Composition } from "remotion";
import { FPS, H, W, Walkthrough, totalFrames, type Lang } from "./Walkthrough";
import videos from "./videos.json";

const langs: Lang[] = ["en", "id"];

// One composition per page and language: connecting-a-screen-en, connecting-a-screen-id, ...
export const RemotionRoot: React.FC = () => (
  <>
    {videos.flatMap(({ slug }) =>
      langs.map((lang) => (
        <Composition
          key={`${slug}-${lang}`}
          id={`${slug}-${lang}`}
          component={Walkthrough}
          durationInFrames={totalFrames(slug, lang)}
          fps={FPS}
          width={W}
          height={H}
          defaultProps={{ slug, lang }}
        />
      )),
    )}
  </>
);
