<div align="center">

<a href="https://pietro.works/in/content-automation/"><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/open-still.webp">
  <source type="image/avif" srcset="docs/assets/open.avif">
  <img src="docs/assets/open-still.webp" width="100%" alt="Time Capsule Tapes. The opening photograph shrinks into the studio's website, the logo is held for three counts, and the page opens for editing.">
</picture></a>

### Hold the logo. Change the page.

Time Capsule Tapes photographs people and places in Malta.
This is how their site gets edited, how their cards get made, and the design that holds both together.

[See it move](https://pietro.works/in/content-automation/) &nbsp;·&nbsp; [Card studio](https://pietro.works/in/content-automation/cards/) &nbsp;·&nbsp; By [Pietro Impagliazzo](https://pietro.works)

</div>

<br>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="docs/assets/t-layers-dark.webp"><img src="docs/assets/t-layers-light.webp" height="28" alt="Five layers, no database"></picture></h3>

<div align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/layers-still.webp">
  <source type="image/avif" srcset="docs/assets/layers.avif">
  <img src="docs/assets/layers-still.webp" width="100%" alt="The website comes apart into editing hooks, words, photograph, content file and a stack of earlier versions, then closes again.">
</picture>
</div>

The editor is called PetrusCMS and it sits inside the page. The owners press the logo for five seconds, sign in, and type where the words already are. Every text, crop and running order goes into one file that weighs 42 KB.

Before a save, the live version is copied into the history. Going back is a button, and a replaced photograph is never deleted, so an old version still finds its pictures. [How it works](docs/petruscms.md).

<br>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="docs/assets/t-card-dark.webp"><img src="docs/assets/t-card-light.webp" height="28" alt="The same line makes a card"></picture></h3>

<div align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/card-still.webp">
  <source type="image/avif" srcset="docs/assets/card.avif">
  <img src="docs/assets/card-still.webp" width="62%" alt="The photograph and the headline leave the content file and become a card, which then changes from 4 by 5 to square, wide and story. The words find new line breaks each time.">
</picture>
</div>

Four formats share one margin and one signature size, and the wide one has its own. The headline does the adjusting. It starts large and steps down three points at a time until it fits, so nobody nudges a line break.

<br>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="docs/assets/t-studio-dark.webp"><img src="docs/assets/t-studio-light.webp" height="28" alt="Forty cards in step"></picture></h3>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/studio-still.webp">
  <source type="image/avif" srcset="docs/assets/studio.avif">
  <img src="docs/assets/studio-still.webp" width="100%" alt="In the card studio, all the cards move from 4 by 5 to square to story together.">
</picture>

The studio holds forty lines. Change the format, ground or layout and all of them move at once. Press Edit to rewrite a line, add a photograph of your own, then take one card or the whole set as pictures. It runs in the browser and nothing you add leaves it. [Open it](https://pietro.works/in/content-automation/cards/).

<br>

<h3><picture><source media="(prefers-color-scheme: dark)" srcset="docs/assets/t-rules-dark.webp"><img src="docs/assets/t-rules-light.webp" height="28" alt="The rules, written down"></picture></h3>

<div align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/standard-still.webp">
  <source type="image/avif" srcset="docs/assets/standard.avif">
  <img src="docs/assets/standard-still.webp" width="100%" alt="One card shows its colours, its light and dark modes, its type sizes, its margins in two formats and its movement curve.">
</picture>
</div>

One card goes through colour, type, margins, depth and movement, and turns into each of them as you scroll. [Walk through it](https://pietro.works/in/content-automation/docs/design-standard.html), or read the same rules with every number in [DESIGN.md](docs/DESIGN.md).

<br>

### Run it

```bash
git clone https://github.com/pietro-works/TCT && cd TCT
python3 -m http.server 8000
```

Then open `http://localhost:8000`. There is nothing to install or build. The type and the two small libraries behind the studio's export come from the web, so the first visit needs a connection.

### What's inside

| | |
|---|---|
| [`index.html`](index.html), [`show/`](show) | the showcase page, with a small working copy of the editor |
| [`cards/`](cards) | the card studio |
| [`docs/design-standard.html`](docs/design-standard.html) | the design standard, shown on one card |
| [`docs/DESIGN.md`](docs/DESIGN.md) | the same standard in writing |
| [`docs/petruscms.md`](docs/petruscms.md) | how the editor works |

The site is live at [timecapsuletapes.com](https://timecapsuletapes.com) and its own code stays private. What is here is free to use under the [MIT licence](LICENSE), except the Time Capsule Tapes name, logo, photographs and texts, which belong to the studio.

<br>

<div align="center">
<a href="https://pietro.works"><img src="docs/pietro.webp" width="80" height="80" alt="Pietro Impagliazzo"></a>
<br>
<a href="https://pietro.works">Pietro Impagliazzo</a>
<br>
<sub><a href="mailto:amazing@pietro.works">amazing@pietro.works</a> &nbsp;·&nbsp; <a href="https://www.linkedin.com/in/pietro-works/">LinkedIn</a></sub>
<br>
<sub>Wrocław, Poland &nbsp;·&nbsp; <a href="https://pietro.works/cv/">CV</a> &nbsp;·&nbsp; <a href="https://pietro.works/in/brand-design/">Brand design</a></sub>
</div>
