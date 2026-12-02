/*
 * Research Star Map — data file. This is the only file you need to edit.
 *
 * Each record is one star. Records in the same category cluster in one region
 * of the sphere and are linked, in date order, into a constellation.
 *
 * Fields (only `title` is required):
 *   id          unique id, used for share links …/#id (auto-generated if omitted)
 *   title       title
 *   date        "YYYY-MM" or "YYYY-MM-DD" (used for ordering)
 *   category    category name, matching a key in `categories` below
 *   summary     body text; separate paragraphs with a blank line
 *   highlights  list of key points
 *   tags        list of tags
 *   links       [{ label, url }] — papers, code, slides, posts…
 *   image       image path (e.g. "img/setup.png") or full URL
 *   size        0–3, makes the star bigger and brighter (optional)
 *   lat, lon    pin the star to a position on the sphere, in degrees (optional)
 *
 * DEMO CONTENT: every record below is fictional sample data.
 */

window.STARMAP_CONFIG = {
  name: 'Research Star Map',
  handle: 'Demo',
  tagline: 'A demo of an interactive notebook: every star is a research note. Drag the sphere, open a star. All notes here are fictional samples.',
  links: [],
  categories: {
    Experiment: { color: '#ffcf7a' },
    Theory:     { color: '#c9a6ff' },
    Tools:      { color: '#7ef0c5' },
    Notes:      { color: '#8ec5ff' }
  }
};

window.RESEARCH = [
  {
    id: 'pendulum-g',
    title: 'Measuring g with a pendulum',
    date: '2025-03',
    category: 'Experiment',
    size: 1,
    summary: 'Demo note. A classic first experiment: time many swings of a simple pendulum and estimate the gravitational acceleration.\n\nMost of the work is in understanding where the uncertainty comes from.',
    highlights: ['Time 20 swings, not one', 'Small-angle approximation and its error', 'Length measured to the centre of mass'],
    tags: ['mechanics', 'uncertainty']
  },
  {
    id: 'speed-of-sound',
    title: 'Speed of sound with two microphones',
    date: '2025-05',
    category: 'Experiment',
    summary: 'Demo note. Clap once, record on two microphones a known distance apart, and read the delay from the cross-correlation.',
    highlights: ['Cross-correlation peak gives the delay', 'Temperature dependence of the result'],
    tags: ['acoustics', 'signal processing']
  },
  {
    id: 'fourier-intuition',
    title: 'Building intuition for the Fourier transform',
    date: '2025-02',
    category: 'Theory',
    size: 1,
    summary: 'Demo note. Notes on reading a spectrum: why a short pulse is broad in frequency, and what windowing really does.',
    highlights: ['Time–bandwidth trade-off', 'Leakage and window functions'],
    tags: ['math', 'signals']
  },
  {
    id: 'random-walks',
    title: 'Random walks and diffusion',
    date: '2025-06',
    category: 'Theory',
    summary: 'Demo note. From a coin-flipping walker to the diffusion equation, and why the spread grows like the square root of time.',
    tags: ['statistics', 'physics']
  },
  {
    id: 'plotting-template',
    title: 'A reusable plotting template',
    date: '2025-07',
    category: 'Tools',
    size: 2,
    summary: 'Demo note. One small script that makes every figure look consistent: fonts, sizes, colours and export settings in one place.\n\nIt saves ten minutes on every figure.',
    highlights: ['Shared style file', 'Export to PDF and PNG at once', 'Colour-blind-safe palette'],
    tags: ['python', 'figures']
  },
  {
    id: 'lab-logbook',
    title: 'Plain-text lab logbook',
    date: '2025-09',
    category: 'Tools',
    summary: 'Demo note. Keeping a dated Markdown logbook under version control, so every result can be traced back to the day it was taken.',
    tags: ['workflow', 'markdown']
  },
  {
    id: 'reading-feynman',
    title: 'Reading notes: a classic physics lecture series',
    date: '2025-01',
    category: 'Notes',
    summary: 'Demo note. Short structured notes per chapter: the main idea, one worked example, and one open question.',
    tags: ['reading']
  },
  {
    id: 'how-i-take-notes',
    title: 'How these notes are organised',
    date: '2025-10',
    category: 'Notes',
    summary: 'Demo note. Each note gets a category, a date and a few tags. Categories become constellations on the sphere; dates decide the order of the links.',
    tags: ['meta']
  }
];
