"""
What the pages need beyond plain Markdown. MkDocs runs this by itself (`hooks` in mkdocs.yml), so whoever
writes a guide only writes Markdown:

- the lists of guides on the home page become cards
- `!!! tip` boxes and their like get an icon, and lose a title that only says "Tip"
- a table gets a box around it, so a wide one scrolls by itself on a phone
- in a list to tick off (`- [ ]`), the words can be tapped too, not only the little box
- the text of every guide goes in a file per language, which the search reads
"""

import json
import re
from html import unescape
from html.parser import HTMLParser
from pathlib import Path

# What a screen reader calls the box, and the icon in it. Any other kind of box looks like a note.
BOXES = {
    "tip": ("lightbulb", {"en": "Tip", "id": "Tips"}),
    "warning": ("triangle-alert", {"en": "Warning", "id": "Perhatian"}),
    "note": ("info", {"en": "Note", "id": "Catatan"}),
}


def icon(name):
    return f'<svg class="icon" aria-hidden="true"><use href="#i-{name}"/></svg>'


def slug(url):
    """The name of a guide in an address: "../live-control/" is "live-control"."""
    return url.split("#")[0].strip("/").split("/")[-1]


def is_home(page):
    # page.is_homepage says no to a page that sits in a group of the menu, as ours does.
    return page.file.name == "index"


# --- The home page's cards ---

LIST = re.compile(r"<(ul|ol)>\s*((?:<li>.*?</li>\s*)+)</\1>", re.S)
GUIDE = re.compile(r'<li>\s*<a href="([^"]+)">(.*?)</a>:\s*(.*?)\s*</li>', re.S)


def cards(html, icons):
    """Turns each list whose lines are all "[Guide](guide.md): what it is about" into cards."""

    def card(m):
        url, title, about = m.groups()
        name = icons.get(slug(url), "file-text")
        # The link is only the title, and CSS stretches it over the card: some descriptions have a link
        # of their own, and a link can't hold another.
        return (
            f'<li class="card">{icon(name)}<a class="card-link" href="{url}">{title}</a>'
            f"<p>{about[:1].upper()}{about[1:]}</p></li>"
        )

    def convert(m):
        tag, items = m.groups()
        if len(GUIDE.findall(items)) != items.count("<li>"):
            return m.group(0)
        return f'<{tag} class="cards">{GUIDE.sub(card, items)}</{tag}>'

    return LIST.sub(convert, html)


# --- Boxes and tables ---

BOX = re.compile(r'<div class="admonition ([\w-]+)[^"]*">\s*(?:<p class="admonition-title">(.*?)</p>)?', re.S)


def boxes(html, lang):
    def convert(m):
        kind, title = m.groups()
        look = kind if kind in BOXES else "note"
        name, labels = BOXES[look]
        # Without a title of its own, Markdown writes the kind there ("Tip"). The icon says that already.
        own = title if title and title.lower() != kind else None
        return (
            f'<div class="box box-{look}" role="note" aria-label="{labels.get(lang, labels["en"])}">{icon(name)}'
            + (f'<p class="box-title">{own}</p>' if own else "")
        )

    return BOX.sub(convert, html)


TICK = re.compile(r'(<li class="task-list-item">)(<input type="checkbox"[^>]*>)\s*(.*?)(</li>)', re.S)


def ticks(html):
    """The words of a line to tick off belong to its box, so a tap on them ticks it too."""
    return TICK.sub(r"\1<label>\2<span>\3</span></label>\4", html)


TABLE = re.compile(r"(<script.*?</script>)|(<table>)|(</table>)", re.S)


def tables(html):
    # A script stays as it is: the one on the page of player versions writes a table of its own.
    return TABLE.sub(lambda m: m[1] or (m[2] and '<div class="table"><table>') or "</table></div>", html)


# --- Search ---


class Parts(HTMLParser):
    """Cuts a page into its headings, each with the text under it: a result opens at the right place."""

    SKIP = {"script", "style", "noscript", "svg", "video"}
    # Without a space after these, the last word of one would stick to the first of the next.
    BLOCKS = {"p", "li", "td", "th", "tr", "pre", "div", "figcaption", "label", "br"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = [{"hash": "", "title": "", "text": ""}]
        self.skipping = 0
        self.heading = False
        self.in_link = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in self.SKIP:
            self.skipping += 1
        elif tag in ("h2", "h3"):
            self.parts.append({"hash": attrs.get("id", ""), "title": "", "text": ""})
            self.heading = True
        elif tag == "h1":
            self.skipping += 1  # the guide's name is known already
        elif tag == "a" and "headerlink" in (attrs.get("class") or ""):
            self.in_link = True
        if tag in self.BLOCKS:
            self.parts[-1]["text"] += " "

    def handle_endtag(self, tag):
        if tag in self.SKIP or tag == "h1":
            self.skipping -= 1
        elif tag in ("h2", "h3"):
            self.heading = False
        elif tag == "a":
            self.in_link = False
        if tag in self.BLOCKS:
            self.parts[-1]["text"] += " "

    def handle_data(self, data):
        if self.skipping or self.in_link:
            return
        self.parts[-1]["title" if self.heading else "text"] += data


# Per language, the parts of each guide by its address. MkDocs builds the site once per language, one inside
# the other, so this outlives a single build.
FOUND = {}
ORDER = {}


def collect(html, page, icons):
    parser = Parts()
    parser.feed(html)
    parser.close()
    FOUND.setdefault(page.file.locale, {})[page.url] = {
        "url": page.url,
        "title": unescape(page.title),
        "group": page.parent.title if page.parent else "",
        "icon": icons.get(slug(page.file.src_uri.split(".")[0]), "file-text"),
        "parts": [{k: " ".join(v.split()) for k, v in part.items()} for part in parser.parts],
    }


# --- What MkDocs calls ---


def on_nav(nav, config, files):
    for at, page in enumerate(nav.pages):
        ORDER[page.url] = at
    return nav


def on_page_content(html, page, config, files):
    icons = config.extra.get("icons", {})
    html = tables(ticks(boxes(html, page.file.locale)))
    if is_home(page):
        # Found by its name only: its words are about the other guides, and it would come before them.
        collect("", page, icons)
        return cards(html, icons)
    collect(html, page, icons)
    return html


def on_env(env, config, files):
    env.tests["home"] = is_home
    return env


def on_post_template(output, template_name, config):
    # The site is built once per language, and each would write over the 404 page of the one before.
    if template_name == "404.html" and '<html lang="en">' not in output:
        return ""
    return output


def on_post_build(config):
    for lang, pages in FOUND.items():
        out = Path(config.site_dir, "search", f"{lang}.json")
        out.parent.mkdir(parents=True, exist_ok=True)
        ordered = sorted(pages.values(), key=lambda p: ORDER.get(p["url"], len(ORDER)))
        out.write_text(json.dumps(ordered, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
