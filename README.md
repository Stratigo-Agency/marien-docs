# Marien Docs

The guides for running screens on Marien. Published at **https://docs.marien.co.id/** — it rebuilds itself about a minute after any change here lands on `main`.

## Editing a page (no tools needed)

1. Open the page on the site and click the **pencil** at the top right. (Or open the file under `docs/` here on GitHub and click the pencil.)
2. Change the text. The **Preview** tab shows how it will look.
3. Press **Commit changes** — leave the options as they are.

That's it. About a minute later the site shows your change. You need a free GitHub account and to be a collaborator on this repo — ask Bryan to add you.

## Writing tips

Pages are Markdown. The few things worth knowing:

- `# Title` once at the top; `## Section` and `### Sub-section` for headings.
- `1.` `2.` `3.` for numbered steps. To add a note under a step, indent the next line by four spaces.
- Commands go between triple backticks: ```` ```bash ```` … ```` ``` ````.
- A highlighted box:

  ```
  !!! note "Optional title"
      The text, indented by four spaces.
  ```

  Use `note`, `tip` or `warning`. Any other word looks like a note.

- A list to tick off: start each line with `- [ ]`.

- A link to another guide: `[Connecting a Screen](connecting-a-screen.md)`.

## Two languages

The site is in English (`docs.marien.co.id/`) and Indonesian (`docs.marien.co.id/id/`); readers switch with the language button in the header. Every page is a pair of files: `creating-a-campaign.md` is English, `creating-a-campaign.id.md` is its Indonesian twin. When you change one, change the other. Indonesian copy uses "kamu", never "Anda", and uses the button names of the Indonesian CMS, e.g. klik **Hubungkan layar**, with screenshots from `docs/images/ui-id/`.

## Adding a page

1. Add a new `.md` file in `docs/` (all lowercase, hyphens for spaces, e.g. `power-schedules.md`) and its Indonesian twin `power-schedules.id.md`.
2. In `mkdocs.yml`, add it to a group in the `nav` list so it appears in the menu, its Indonesian title under `nav_translations`, and an icon under `extra.icons` (the names are in `theme/icons.html`).
3. Add a line for it on `docs/index.md` and `docs/index.id.md`, like the ones there: `- [Power schedules](power-schedules.md): when a screen sleeps`. It becomes a card.

## Adding an image

Drag the image into the `docs/` folder on GitHub (or a `docs/images/` folder), then in the page write `![What it shows](images/the-file.png)`.

## Adding a video to a page

Some pages start with a short silent video: the same screenshots as the page, with the next click circled and one line of text per step. They live in `docs/videos/` (`name.mp4` in English, `name-id.mp4` in Indonesian, plus a `.jpg` of each that shows before play).

To make or change one:

1. Put the page's screenshots under `docs/images/` as usual.
2. In `video/src/videos.json`, add the page (or edit its steps): the screenshot, the box to circle as `[x, y, width, height]` in the screenshot's own pixels, and the caption in `en` and `id`. The Indonesian video shows the Indonesian CMS, so each step also has `idImg` (a screenshot under `docs/images/ui-id/`, taken with the CMS language set to Indonesian) and `idFocus` (its own box, because the layout shifts), and the `id` caption uses the button names as they appear in that screenshot.
3. In `video/`, run `npm install` once, then `npm run render name-of-the-page` (`npm run render` alone redoes all of them; add `-- --lang=id` to redo only the Indonesian ones). `npm run dev` opens a preview to check the result first. Needs Node 20+ and ffmpeg.
4. Under the page's title, in both languages, paste:

   ```html
   <figure class="walkthrough">
     <video controls preload="none" playsinline poster="/videos/name.jpg">
       <source src="/videos/name.mp4" type="video/mp4">
     </video>
     <figcaption>22-second video, no sound</figcaption>
   </figure>
   ```

   In the Indonesian page use `name-id` and "Video 22 detik, tanpa suara".

Keep each video under about 1 MB: the whole site is served from GitHub Pages.

## Changing how the site looks

The look is our own and lives in `theme/`. It follows the documentation inside Marien Monitoring, so the two should stay alike. Pages, pictures and videos are not in there, so a change to the look never touches a guide.

- `base.html` is the frame around every page (header, menu, search), `main.html` is a guide, `404.html` is the page for a wrong address.
- `strings.html` has the site's own words (buttons, search) in both languages.
- `assets/docs.css` has the colours, sizes and spacing, `assets/docs.js` what happens on a click.
- `hooks.py` turns the lists on the home page into cards, adds the icons to boxes and writes the search.

To see the site on your own computer you need Python (the site itself is built with 3.12). In this folder, once:

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
```

Then start it and open http://127.0.0.1:8000. It follows every change you save, except in `hooks.py`: stop it with Ctrl+C and start it again for that.

```bash
.venv/bin/mkdocs serve -w theme
```

On Windows, use `.venv\Scripts\` in place of `.venv/bin/`.

## If the site didn't update

Look at the **Actions** tab. A red run means the build failed — usually a link to a page that doesn't exist, or a page not listed in `nav`. The run's log says which.
