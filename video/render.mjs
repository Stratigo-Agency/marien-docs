// Renders every walkthrough into ../docs/videos: <slug>.mp4 (English) and <slug>-id.mp4 (Indonesian).
// Also writes <name>.jpg next to each video, used as its poster.
// Usage: npm run render            (all)    npm run render connecting-a-screen   (one page)
import { readFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

const all = JSON.parse(readFileSync("src/videos.json", "utf8")).map((v) => v.slug);
const only = process.argv.slice(2);
const slugs = only.length ? only : all;
mkdirSync("../docs/videos", { recursive: true });

for (const slug of slugs) {
  for (const lang of ["en", "id"]) {
    const out = `../docs/videos/${slug}${lang === "id" ? "-id" : ""}.mp4`;
    // crf 30 and no audio keep each video well under 1 MB, so the site stays light.
    execFileSync("npx", ["remotion", "render", `${slug}-${lang}`, out, "--crf=30", "--muted", "--codec=h264"], { stdio: "inherit" });
    // The picture shown before play: the first screen, before the caption appears, so the player's own controls never sit on text.
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", "0.15", "-i", out, "-frames:v", "1", "-q:v", "4", out.replace(/\.mp4$/, ".jpg")]);
  }
}
