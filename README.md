# Research Star Map

An interactive star sphere of research notes: **https://HanaeRiki.github.io/**

Drag to rotate · scroll or pinch to zoom · click a star to open a note · ← / → to step through notes · Esc to close.

## Adding a note

Edit [`research.js`](research.js) and add an entry to `RESEARCH`:

```js
{
  id: 'my-note',              // used in the share link https://HanaeRiki.github.io/#my-note
  title: 'Title of the note',
  date: '2026-12',
  category: 'Experiment',     // Experiment / Theory / Tools / Notes, or add your own in `categories`
  summary: 'First paragraph.\n\nSecond paragraph.',
  highlights: ['Key point one', 'Key point two'],
  tags: ['optics'],
  links: [{ label: 'Paper', url: 'https://…' }],
  image: 'img/figure.png'     // optional
}
```

Push, and GitHub Pages updates the site within a minute or two. No build step — it's one HTML file and one data file.
