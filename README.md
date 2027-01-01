# Between Sessions

A private companion app for the days between therapy appointments.

**[Try it live](https://starlit-boba-6b176d.netlify.app)** (works best on a phone; you start with your own empty copy, and nothing you type leaves your device)

## Why I made it

Therapy is an hour a week. This app is for the rest of it: noticing how a day went, keeping track of what to bring to a session, and having something steady to open in a hard moment.

Many wellness apps rely on streaks and scores. I wanted the opposite: **self-awareness, not self-surveillance.** You can check in when it helps, and nothing counts the days you don't.

## What it does

- **Today:** rate how light the day feels and your energy, write a note, and tick off small things
- **Box:** a wooden feelings box seen from above, where a gremlin, squirrels (anxiety), and a baby lamb (sadness) live among pebbles that hold feelings and experiences
- **Therapy:** collects notes to bring to your next session
- **"I'm having a hard time":** text a safe person, read your own evidence and letters, or do a 5-4-3-2-1 grounding exercise
- **History:** look back on days you wrote something, with no gaps or averages shown
- **Settings:** edit your people, evidence, letters, and daily things, and back up or restore your data

## Design decisions

- **Private by default.** There are no accounts, servers, or analytics. Data stays in the browser, and people can export their own backup. The tradeoff is that it doesn't sync between devices.
- **No scorekeeping.** I removed the 7-day counts, averages, and "no check-in" labels because they turned reflection into a grade.
- **Forgiving with data.** Older saved data is filled in to match the current format, and unreadable data is set aside instead of deleted.

The full list is in the [design principles](between-sessions/docs/DESIGN_PRINCIPLES.md).

## Built with

React 19, React Router, Tailwind CSS 4, and Vite. It's an installable web app that works offline, deployed on Netlify from this repo.

## Run it yourself

You'll need Node.js 22 or newer.

```bash
git clone https://github.com/clairesophie30/Wellness-app.git
cd Wellness-app/between-sessions
npm install
npm run dev
```

The [app README](between-sessions/README.md) explains how the code is organized.

## How it was made

I came up with the concept, features, and design principles, and I decide what goes in and what comes out. The code was written with AI assistance (Claude Opus 5.6).

The original source was lost, leaving only the compiled site. The codebase was rebuilt from that compiled JavaScript into readable React components, keeping the same saved-data format so existing entries would carry over.

## Status

In active development. Changes are checked with a production build and scripted browser tests; adding those tests to the repo is on the list.

---

This is a personal project, not medical care or a replacement for it. In the US, you can call or text 988 at any time for crisis support.
