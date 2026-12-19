import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import videos from "./videos.json";

const { fontFamily } = loadFont("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export const W = 1280;
export const H = 720;
export const FPS = 30;

// Screenshots are 1600x1025 (the webview ones are not used here).
const IW = 1600;
const IH = 1025;
const BASE = W / IW;
const FADE = 8; // frames a new screenshot takes to fade in
const MOVE = 20; // frames the camera takes to reach the next highlight

const NAVY = "#0a1233"; // dark end of the Marien blues, for the caption card
const BLUE = "#0036e8";
const RING = "#ff4d3d";
const TRACK = "#4d86ff";

export type Lang = "en" | "id";
type Step = {
  img: string;
  focus: number[];
  en: string;
  id: string;
  // Indonesian videos use screenshots of the Indonesian CMS; the layout differs, so the focus box does too.
  idImg?: string;
  idFocus?: number[];
};
type Video = { slug: string; steps: Step[] };

export const findVideo = (slug: string): Video => {
  const v = (videos as Video[]).find((x) => x.slug === slug);
  if (!v) throw new Error(`No video data for ${slug}`);
  return v;
};

// Longer captions stay longer: about 16 characters a second, plus a moment to look.
export const stepFrames = (step: Step, lang: Lang) =>
  Math.min(150, Math.max(90, Math.round(FPS * (1.6 + step[lang].length / 14))));

export const stepsFor = (slug: string, lang: Lang): Step[] =>
  findVideo(slug).steps.map((s) =>
    lang === "id" && s.idImg
      ? { ...s, img: s.idImg, focus: s.idFocus ?? s.focus }
      : s,
  );

export const totalFrames = (slug: string, lang: Lang) =>
  stepsFor(slug, lang).reduce((sum, s) => sum + stepFrames(s, lang), 0);

type Cam = { s: number; left: number; top: number };

// Where the screenshot sits so the highlighted box lands in the upper middle of the frame.
const camera = (focus: number[], zoomMul = 1): Cam => {
  const [x, y, w, h] = focus;
  const fit = Math.min(620 / (w * BASE), 330 / (h * BASE));
  const z = Math.max(1, Math.min(1.7, fit) * zoomMul);
  const s = BASE * z;
  const left = Math.min(0, Math.max(W - IW * s, 640 - (x + w / 2) * s));
  const top = Math.min(0, Math.max(H - IH * s, 290 - (y + h / 2) * s));
  return { s, left, top };
};

const Layer: React.FC<{
  step: Step;
  from: Cam;
  lead: number; // frames of fade-in before this step's own time starts
  fade: boolean;
}> = ({ step, from, lead, fade }) => {
  const f = useCurrentFrame();
  const to = camera(step.focus);
  const t = interpolate(f, [lead, lead + MOVE], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const s = from.s + (to.s - from.s) * t;
  const left = from.left + (to.left - from.left) * t;
  const top = from.top + (to.top - from.top) * t;
  const [x, y, w, h] = step.focus;
  const pad = 6;
  const ringIn = interpolate(f, [lead + 8, lead + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return (
    <AbsoluteFill
      style={{
        opacity: fade
          ? interpolate(f, [0, FADE], [0, 1], { extrapolateRight: "clamp" })
          : 1,
      }}
    >
      <Img
        src={staticFile(step.img)}
        style={{
          position: "absolute",
          left,
          top,
          width: IW * s,
          height: IH * s,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: left + (x - pad) * s,
          top: top + (y - pad) * s,
          width: (w + 2 * pad) * s,
          height: (h + 2 * pad) * s,
          borderRadius: 16,
          border: `5px solid ${RING}`,
          // The dim around the box is what pulls the eye to it.
          boxShadow: "0 0 0 3000px rgba(10, 18, 51, 0.34)",
          opacity: ringIn,
          scale: String(1.06 - 0.06 * ringIn),
        }}
      />
    </AbsoluteFill>
  );
};

const Caption: React.FC<{
  n: number;
  text: string;
  atTop: boolean;
}> = ({ n, text, atTop }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [6, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        // At the bottom the player's own control bar sits over the lowest ~120px, so keep clear of it.
        [atTop ? "top" : "bottom"]: atTop ? 44 : 130,
        maxWidth: 1120,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "16px 30px 16px 16px",
        borderRadius: 22,
        background: NAVY,
        color: "#fff",
        fontFamily,
        opacity: t,
        translate: `0 ${(1 - t) * (atTop ? -12 : 12)}px`,
      }}
    >
      <div
        style={{
          flex: "none",
          width: 64,
          height: 64,
          borderRadius: 32,
          background: BLUE,
          fontSize: 34,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {n}
      </div>
      <div
        style={{
          fontSize: 46,
          fontWeight: 700,
          lineHeight: 1.2,
          textWrap: "balance",
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Progress: React.FC<{ durs: number[] }> = ({ durs }) => {
  const f = useCurrentFrame();
  let start = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 8,
        display: "flex",
        gap: 4,
        background: NAVY,
      }}
    >
      {durs.map((d, i) => {
        const p = Math.min(1, Math.max(0, (f - start) / d));
        start += d;
        return (
          <div key={i} style={{ flex: d, background: "rgba(255,255,255,0.22)" }}>
            <div style={{ width: `${p * 100}%`, height: "100%", background: TRACK }} />
          </div>
        );
      })}
    </div>
  );
};

export const Walkthrough: React.FC<{ slug: string; lang: Lang }> = ({
  slug,
  lang,
}) => {
  const steps = stepsFor(slug, lang);
  const durs = steps.map((s) => stepFrames(s, lang));
  let start = 0;
  let prev: Cam | null = null;
  let prevImg = "";
  const layers: React.ReactNode[] = [];
  const captions: React.ReactNode[] = [];

  steps.forEach((step, i) => {
    const same = step.img === prevImg;
    const from = same && prev ? prev : camera(step.focus, 0.93);
    const lead = same || i === 0 ? 0 : FADE;
    const first = start - lead;
    const end = start + durs[i] + (i < steps.length - 1 ? FADE : 0);
    layers.push(
      <Sequence key={`l${i}`} from={first} durationInFrames={end - first}>
        <Layer step={step} from={from} lead={lead} fade={!same && i > 0} />
      </Sequence>,
    );
    const cam = camera(step.focus);
    const ringBottom = cam.top + (step.focus[1] + step.focus[3]) * cam.s;
    captions.push(
      <Sequence key={`c${i}`} from={start} durationInFrames={durs[i]}>
        <Caption n={i + 1} text={step[lang]} atTop={ringBottom > 430} />
      </Sequence>,
    );
    prev = cam;
    prevImg = step.img;
    start += durs[i];
  });

  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {layers}
      {captions}
      <Progress durs={durs} />
    </AbsoluteFill>
  );
};
