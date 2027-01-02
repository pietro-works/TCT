# Time Capsule Tapes, the design standard

How the site, the cards and anything printed should look. Read section 2 before drawing anything, because those are the details that give a copy away. The numbers come from the live site and the card studio.

## 1. The idea

Time Capsule Tapes photographs people, places and crafts in Malta. The design should feel like a warm archive, with sun-faded limestone, terracotta and film grain. Photographs carry the emotion and everything else frames them.

Three decisions settle most arguments.

- **The photograph leads.** Words, lines and colour step back from it.
- **Warm, never cold.** Every neutral leans towards paper or ink.
- **Little is a luxury.** One red and two typefaces, which are really one family.

## 2. Details that give a copy away

- Text is paper `#F4ECDC` or ink `#241F18`. Words are never pure white or pure black. The logo is white, and black on limestone.
- The canvas is a woven gradient from limestone to deep red, and it always carries grain.
- Hairlines are a transparent tint of the text colour. They are never grey.
- Small labels are Chivo Mono, in capitals, widely spaced.
- Headlines are Chivo Bold in capitals with a line height just under 1 on the site and about 1 on cards.
- A link that asks for something is a label with a thin rule that grows. It has no fill.

## 3. Two modes

| | On photographs and canvas | On limestone |
|---|---|---|
| Words | paper `#F4ECDC` | ink `#241F18` |
| Second voice | `rgba(244,236,220,.82)` | `#574E40` |
| Small labels | `rgba(244,236,220,.72)` | `#655C4E` |
| Hairline | `rgba(244,236,220,.26)` | `rgba(36,31,24,.20)` |

The text colours swap and the vignette softens. Type, margins and grain stay where they are. The change takes 1.2 s, together with the background behind it.

```css
body.on-light { --text: var(--ink); --text-2: var(--ink-2); --text-3: var(--ink-3); --line: var(--line-ink) }
```

## 4. Colour

| Name | Token | Value | Use |
|---|---|---|---|
| Paper | `--paper` | `#F4ECDC` | words on dark |
| Limestone | `--stone` | `#E7DECC` | light surfaces |
| Sand | | `#C9BFA6` | the pale end of the canvas |
| Oxide red | `--red` | `#9E2A14` | small marks, selection, the middle of the Deep ground |
| Deep red | `--red-root` | `#7C2113` | under everything, so nothing flashes black |
| Ink | `--ink` | `#241F18` | words on limestone |

The small label colours are set by contrast. They pass 4.5:1 on deep red and on limestone. On oxide red, terracotta or sand, use full paper or full ink and measure it.

## 5. Type

| Role | Face | Size | Weight | Line and spacing |
|---|---|---|---|---|
| Home headline | Chivo | `clamp(2rem, 3.7vw, 3.7rem)` | 700 | under 1, slightly tight |
| Section headline | Chivo | `clamp(2rem, 4vw, 3.9rem)` | 700 | under 1, slightly tight |
| Body | Chivo | `clamp(1.2rem, 1.03rem + .35vw, 1.4rem)` | 400 | 1.6, up to 46 characters |
| Label | Chivo Mono | `clamp(.6rem, .74vw, .72rem)` | 500 | `.26em` |
| Menu | Chivo Mono | `clamp(.62rem, .72vw, .72rem)` | 500 | `.2em` |

Body text is written in ordinary sentences. Never set a paragraph in the mono face, and never label something in the sans.

## 6. Cards

A card is drawn on a canvas 1080 wide, then scaled. Four formats share one margin and one signature size. The wide one has its own.

| Format | Canvas | Side margin | Signature height |
|---|---|---|---|
| 4:5 | 1080 × 1350 | 96 | 98 |
| 1:1 | 1080 × 1080 | 96 | 98 |
| 3:4 | 1080 × 1440 | 96 | 98 |
| 9:16 | 1080 × 1920 | 96 | 98 |
| 16:9 | 1080 × 608 | 64 | 75 |

The headline starts at the size for its kind and steps down three points at a time until it fits. It is never stretched or squeezed.

| Kind | Starts at | On 16:9 |
|---|---|---|
| Quote | 88 | 82 |
| Question | 78 | 84 |
| Call | 72 | 96 |
| Announcement | 70 | 86 |
| Tip | 62 | 88 |
| Number | 150 | 108 |

The Statement layout starts 1.22 times larger. The Document layout starts a little smaller and hangs from the top.

Grounds are a photograph, ember, deep, oxblood, limestone or sand. Limestone and sand take ink. The signature sits bottom left, or in the middle when the layout is Centred.

## 7. Depth

Six layers, and no hard shadow.

1. Canvas, `linear-gradient(150deg, #C9BFA6, #B85A39 46%, #8A2414)` over deep red.
2. Photograph, filling the frame.
3. Scrim, a dark warm gradient that is only as strong as the words need.
4. Grain, fractal noise in soft light at half strength.
5. Vignette, `radial-gradient(130% 120% at 50% 36%, transparent 56%, rgba(40,10,4,.30))`.
6. Words.

Without the grain the page looks rendered. It is the layer people skip. Only photo cards leave it out.

## 8. Movement

- One curve does nearly everything, `cubic-bezier(.22, .65, .18, 1)`. It starts fast and settles.
- The opening uses a longer one, `cubic-bezier(.22, 1, .36, 1)`.
- Small things take .3 to .4 s. A change of scene takes 1.2 s, and the background, the slide and the text colour move together.
- Nothing bounces. Only the slide timer moves at constant speed.
- If someone asks their system for less motion, every entrance shows its final state.

## 9. Space

- Page margin `clamp(22px, 4.2vw, 76px)`, content up to 1680 wide.
- On the home page each block sits `clamp(200px, 28vh, 320px)` from the next, whichever section it belongs to. Half the gap falls on each side of the edge where the background changes.

## 10. Photographs

Real people, places and light. Keep the person in frame when the crop changes, which is why every picture stores the point to hold on to. Colour stays as it was shot, with no cold grading and no gloss.

On a screen close to the picture's own shape the photograph fills it. When the shapes are far apart the picture is shown whole, over a blurred and darkened copy of itself.

## 11. A page to start from

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chivo:wght@400;500;700&family=Chivo+Mono:wght@400;500;700&display=swap">
<style>
  :root { --paper: #F4ECDC; --ink: #241F18; --red: #9E2A14; --stone: #E7DECC; --ease: cubic-bezier(.22, .65, .18, 1) }
  html  { background: #7C2113 }
  body  { margin: 0; min-height: 100svh; display: grid; align-content: end; padding: clamp(22px, 4.2vw, 76px); color: var(--paper);
          background: linear-gradient(150deg, #C9BFA6, #B85A39 46%, #8A2414); font: 400 1.25rem/1.6 Chivo, sans-serif }
  body::before { content: ''; position: fixed; inset: 0; z-index: -1; opacity: .5; mix-blend-mode: soft-light;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E") }
  h1    { margin: 0 0 .5em; max-width: 15ch; font: 700 clamp(2rem, 3.7vw, 3.7rem)/.96 Chivo, sans-serif; text-transform: uppercase; letter-spacing: -.01em; text-wrap: balance }
  .kick { font: 500 .72rem/1.3 'Chivo Mono', monospace; letter-spacing: .26em; text-transform: uppercase }
</style>
<p class="kick">Places in Malta</p>
<h1>Every place has a memory</h1>
<p>We photograph it before it changes.</p>
```

## 12. Before it leaves

- [ ] No words in pure black or pure white
- [ ] The grain is there, except on photo cards
- [ ] Hairlines are tinted with the text colour
- [ ] Headlines are capitals, labels are mono
- [ ] On limestone, red appears in small marks only
- [ ] The signature is in its corner and the margins hold
- [ ] The face is in frame in every format
- [ ] Small labels pass 4.5:1 on what is behind them
- [ ] It still makes sense with motion turned off
