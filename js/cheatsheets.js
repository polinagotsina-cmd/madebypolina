/*
  CHEAT SHEETS DATA
  =================
  This is the only file you need to edit to add a cheat sheet.

  To add a new one:
    1. Make a folder:  images/cheatsheets/<folder>/
    2. Put the slides in it named 1.png, 2.png, 3.png ... (slide 1 is the card cover)
    3. Add one entry to CHEATSHEETS below.

  Fields:
    id        unique, lowercase-with-dashes. Used in the link: cheat-sheets.html#<id>
              and in the PDF name: <id>-cheat-sheet.pdf. Don't change it after
              publishing, or old shared links stop working.
    title     the name shown under the card (search looks at this)
    category  one of the ids in CHEATSHEET_CATEGORIES: colors, fonts, composition, mistakes
    description (optional) one short line about what the sheet teaches
    slides    how many slides are in the folder
    folder    the folder name inside images/cheatsheets/
    pdf       (optional) a ready PDF file inside the same folder, e.g. 'color-match.pdf',
              or a path from the site root if it lives elsewhere, e.g. 'files/carousels/fonts.pdf'.
              If there's none, the PDF is made from the slides in the browser.
    cover     (optional) a separate image for the card cover, e.g. 'images/carousels/fonts-cover.webp'.
              If there's none, slide 1.png is the cover.
    isNew     (optional) true shows the "NEW" label on the card

  Cards appear in the same order as in this list.
*/

window.CHEATSHEET_CATEGORIES = [
  { id: 'colors',      title: 'Colors' },
  { id: 'fonts',       title: 'Fonts' },
  { id: 'composition', title: 'Composition' },
  { id: 'mistakes',    title: 'Common Mistakes' }
];

window.CHEATSHEETS = [
  {
    id: 'color-match',
    title: 'Color match',
    category: 'colors',
    description: 'Why two great colors can still clash, and a quick grayscale check to catch it.',
    slides: 7,
    folder: 'color-match'
  },
  {
    id: 'brand-colors',
    title: 'Brand colors',
    category: 'colors',
    description: 'How to build a brand palette from a mood board, associations and a few test combos.',
    slides: 6,
    folder: 'brand-colors'
  },
  {
    id: 'contrasts',
    title: 'Contrasts',
    category: 'colors',
    description: 'The main types of color contrast (warm/cool, light/dark, complementary) and how to use them.',
    slides: 5,
    folder: 'contrasts'
  },
  {
    id: 'color-wheel',
    title: 'Color wheel',
    category: 'colors',
    description: 'Itten\'s color wheel and its classic color schemes, with movie examples.',
    slides: 9,
    folder: 'color-wheel'
  },
  {
    id: 'complementary-colors',
    title: 'Complementary colors',
    category: 'colors',
    description: 'Why some complementary pairs clash, and the lightness test that tells you which.',
    slides: 6,
    folder: 'complementary-colors'
  },
  {
    id: 'fonts',
    title: 'Fonts',
    category: 'fonts',
    description: 'Common font red flags, sizing with the golden ratio, and a few favorite fonts to try.',
    slides: 5,
    folder: 'fonts',
    pdf: 'files/carousels/fonts.pdf',
    cover: 'images/carousels/fonts-cover.webp'
  },
  {
    id: 'just-use-2-fonts',
    title: 'Just use 2 fonts',
    category: 'fonts',
    description: 'How to pair two fonts that work together: one loud, one quiet, matching proportions.',
    slides: 10,
    folder: 'just-use-2-fonts',
    pdf: 'files/carousels/just-use-2-fonts.pdf',
    cover: 'images/carousels/just-use-2-fonts-cover.webp'
  },
  {
    id: 'sans-serif-vs-serif',
    title: 'Sans serif vs serif',
    category: 'fonts',
    description: 'What sets serif and sans serif apart, and when to pick each one.',
    slides: 6,
    folder: 'sans-serif-vs-serif',
    pdf: 'files/carousels/sans-serif-vs-serif.pdf',
    cover: 'images/carousels/sans-serif-vs-serif-cover.webp'
  },
  {
    id: 'composition',
    title: 'Composition',
    category: 'composition',
    description: '4 simple rules (hierarchy, balance, contrast and rhythm) that make a design feel cohesive.',
    slides: 5,
    folder: 'composition',
    pdf: 'composition.pdf',
    isNew: true
  },
  {
    id: 'hierarchy',
    title: 'Hierarchy',
    category: 'composition',
    description: 'How to guide the eye with size, contrast and spacing, so the main thing reads first.',
    slides: 7,
    folder: 'hierarchy',
    pdf: 'hierarchy.pdf',
    isNew: true
  },
  {
    id: 'contrast-composition',
    title: 'Contrast in composition',
    category: 'composition',
    description: 'Four kinds of contrast that make the important stuff pop, and why too much of it backfires.',
    slides: 7,
    folder: 'contrast-composition',
    pdf: 'contrast-composition.pdf',
    isNew: true
  }
];
