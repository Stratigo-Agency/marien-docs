# Walkthrough videos

Remotion project that turns the screenshots in `../docs/images/` into the short videos in `../docs/videos/`. English videos use the English screenshots; Indonesian ones use `../docs/images/ui-id/` (the CMS in Indonesian).
The steps and captions are in `src/videos.json`; the look is in `src/Walkthrough.tsx`.
See "Adding a video to a page" in the repo's main README.

```bash
npm install
npm run dev               # preview in the browser
npm run render            # all videos
npm run render live-control   # one page
npm run render -- --lang=id   # one language only
```
