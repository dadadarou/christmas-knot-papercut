# Christmas Knot — Papercut Animation

A 45-second vertical (1080 × 1920, 24 fps) papercut-style animated short, drawn entirely in code — paper figures, a Christmas town, a Ferris wheel, a postbox, and a heart made of paper scraps. No image assets. 10 scenes with match-cut transitions through objects already in frame. Built with Remotion + Canvas.

## Run

Requires Node.js 22 or 24.

```bash
npm install
npm start          # Remotion Studio, composition "ChristmasKnot"
```

## Audio

Music is **not included** (copyright). Put your own 45-second track at `public/music.wav` before previewing or rendering. The original cut was timed to a Christmas ballad segment; any slow 45-second track works, and timings live in `src/timeline.mjs`.

## Render

```bash
npm run studio-render   # Remotion export
npm run render          # standalone Node renderer (needs FFmpeg with libx264)
npm run render -- --no-captions
```

## Layout

- `src/timeline.mjs` — scene timings, captions, transition coordinates
- `src/film.mjs` — camera, paper grain, transitions, caption styling (540 × 960 logical canvas)
- `src/art.mjs` — paper figures and shared decorations
- `src/room.mjs`, `city.mjs`, `ribbon.mjs`, `post.mjs` — scene art
- `src/index.tsx` — Remotion entry
- `render.mjs` — standalone frame renderer piping to FFmpeg

## License

MIT — see [LICENSE](LICENSE). The music you add remains yours / its owners'.
