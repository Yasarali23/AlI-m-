# Meri Khushi ❤️ — setup notes

Everything works out of the box, except two things only you can supply:

## 1. Music
Drop a romantic piano MP3 at:
`assets/music/romantic-piano.mp3`
(any royalty-free piano track works — the play/pause + volume controls are already wired up, autoplay is disabled until she taps play, per browser rules and the brief.)

## 2. Photos
The Memory Gallery currently uses placeholder images from picsum.photos so you can see the layout immediately.
To use your real photos, open `script.js`, find this section:

```js
const src = `https://picsum.photos/seed/khushi${i}/600/${700 + (i%3)*100}`;
```

Replace it with your own image paths, e.g.:

```js
const src = `assets/images/memory-${i}.jpg`;
```

and put matching files (`memory-1.jpg` ... `memory-9.jpg`) in `assets/images/`.

## Files
- `index.html` — structure & content
- `style.css` — design system (colors, type, glass, animation)
- `script.js` — loader, particles, scroll reveals, music, forgiveness interaction

Everything is plain HTML/CSS/JS + GSAP + Three.js from CDN — no build step, just open `index.html` or host the folder anywhere.
