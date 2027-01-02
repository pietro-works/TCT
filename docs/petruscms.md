# PetrusCMS

The editor inside the Time Capsule Tapes site. There is no dashboard and no database. The owners press and hold the logo, sign in, and the page they are looking at opens for editing.

[Try it on the page](https://pietro.works/in/content-automation/#edit)

## One file

Everything the owners can change lives in `data/state.json`. The live one weighs 42 KB, with 74 texts and the place of 154 photographs in it.

```json
{
  "updated": "2026-11-25T05:54:48-08:00",
  "hero": { "slides": [
    { "src": "photos/uploaded/1794236000785-3cities-18.webp", "w": 2400, "h": 1920, "fit": "auto", "fx": 50, "fy": 50 }
  ] },
  "texts": { "home:home-h1": "A DOCUMENTARY ARCHIVE OF CULTURE, CRAFT & COMMUNITY ACROSS MALTA" },
  "backgrounds": { "family:philosophy": { "src": "img/photos/…", "posY": 44, "scrim": 0.2 } },
  "projects": { "order": ["cottonera-commons"], "items": { "cottonera-commons": { "title": "Cottonera Commons" } } },
  "hidden": { "home:works": true }
}
```

Keys start with the page they belong to, so two pages can't overwrite each other. A background stores only the framing that differs from neutral. If a value is missing, the page shows the text it shipped with.

## What a visitor gets

PHP reads the file and prints the page with the saved words and the opening photograph already in it. A small script then places the other backgrounds. The default text never flashes first, and the page can be read without scripts.

## What the owners can do

- Type on the page itself, links included.
- Replace a photograph, then set its focus, zoom, darkness and blur.
- Order the opening slides and say how each one fills the screen.
- Add a project, write it, caption its pictures and place them alone or in pairs.
- Hide a section. It stays there for them and disappears for everyone else.
- Step back through earlier versions and put one live again.

## What happens on save

1. The server checks that the page was opened on the version that is live now. A tab left open since before somebody else's save is refused, so it can't undo their work.
2. The live file is copied into `data/history/` with the time as its name. If that copy fails, nothing is saved.
3. The new file is written beside the old one and swapped in by renaming. A visitor gets one or the other, never half of each.

Saving without changing anything leaves no copy. The newest 300 versions are kept. A photograph is never deleted, so an old version still finds its pictures.

## Making something editable

One attribute is enough.

| Attribute | Goes on | What it does |
|---|---|---|
| `data-petrus-text="key"` | any text | it can be typed over |
| `data-petrus-img="key"` | a picture | it can be replaced |
| `data-petrus-href="key"` | a link | its address can change |
| `data-petrus-gallery` | a group of pictures | add, remove, order |
| `data-petrus-hold` | the logo | press and hold opens the editor |

## The parts

| File | Job |
|---|---|
| `inc/boot.php` | reads the state and prints it into the page |
| `petrus/petrus.js` | everything the owners see while editing |
| `api/` | sign in, save, upload, history, photo library |
| `data/state.json` | the content |
| `data/history/` | earlier versions |

It suits a site with a few owners who edit one at a time. It has no roles, no drafts and no review step, and a shop or a newsroom would outgrow it quickly.

The code for the live site isn't in this repository. The editor on the showcase page is a small working copy of the idea, written for the page, and it forgets everything when you leave.
