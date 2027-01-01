# Between Sessions

A small companion for the days between therapy sessions. A daily check-in, a gremlin that lives with you, a place to collect what you want to bring to therapy, and tools for hard moments: texting someone safe, reading your own evidence and letters, and a 5-4-3-2-1 grounding exercise.

Everything is stored only in the browser on the person's device. The app makes no network requests and has no accounts.

## Running it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

To make a production build in `dist/`:

```bash
npm run build
npm run preview   # optional: try the built version locally
```

## Deploying to Netlify

`netlify.toml` already tells Netlify how to build the app. In Netlify, open the existing site, go to its build settings, and link it to this GitHub repository. After that, every push to the main branch redeploys automatically.

**Deploy to the same site** (`starlit-boba-6b176d.netlify.app`) to keep existing data. Browser storage belongs to a web address, so a new site or domain starts empty. If you ever move, export a backup from Settings first and import it on the new address.

## Project layout

```
src/
  main.jsx               app entry: router + data provider
  App.jsx                routes, bottom nav, "I'm having a hard time" button
  index.css              colour tokens and gremlin animations
  data/
    defaults.js          starting content for a new user (cards, contacts, skills, animals)
    storage.js           load/save, upgrading old data, backup import/export
    AppDataProvider.jsx  shared app state and the useAppData() hook
    dates.js, stats.js   day keys and 7-day counts
  gremlin/
    Gremlin.jsx          the SVG drawing
    useGremlin.js        its "life": blinking, moods, petting, what it says
    behaviour.js         mood rules and idle animations
    lines.js             everything it says, and the noises it makes
    SpeechBubble.jsx
  box/                   the feelings box: layout, pebbles, animals, and waking up
  components/            small shared pieces (rating scale, nav, pager, styles)
  screens/               Today, Gremlin, History, Therapy, Settings
    now/                 the hard-moment screens: hub, reach out, evidence, letters, grounding
docs/
  DESIGN_PRINCIPLES.md   rules every feature is checked against
  ROADMAP.md             planned features and known issues
```

## About this codebase

This code was rebuilt from the deployed app's compiled JavaScript after the original source was lost. Behaviour, text and stored data format match the live version, so existing users keep their data. Two things differ:

- **Colours** were recreated by eye, since the original stylesheet wasn't available. Adjust them in `src/index.css`.
- **App icons** in `public/` are new.
