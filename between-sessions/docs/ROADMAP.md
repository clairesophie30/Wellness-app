# Roadmap

## Step 1: Rebuild the codebase ✅

Clean, readable source rebuilt from the deployed app, with the same behaviour and data format.

## Step 2: Fixes from the review

- [ ] Protect data: call `navigator.storage.persist()`, record when the last backup was exported and suggest one after a few weeks, and encourage adding the app to the home screen (which also protects storage from Safari's automatic cleanup).
- [ ] Review gremlin lines where it sounds distressed (e.g. "I was starting to think about things", "I have been thinking. It went poorly.") against the design principles.
- [ ] Delete old quarantine copies (`between-sessions/quarantine/*`) after a while, or keep only the newest few.
- [x] Add editors in Settings for contacts, evidence, letters and today's things.

## Step 3: Intensity check ✅

- [x] A 1–10 "how strong is this right now?" scale, reachable from the hard-moment hub and from Today.
- [x] **1–3, name it:** the feeling gets a name and identity and is kept in History (it moves to the feelings box in Step 5).
- [x] **4–6, settle then explore:** offer a coping skill (journaling, meditation), re-rate, then move toward naming the feeling.
- [x] **7–10, regulate first:** show only regulation strategies (no questions or writing), re-rate, and offer naming once intensity comes down.
- [ ] Guided breathing circle as a coping skill.
- [x] Re-rating keeps a record showing the intensity coming down.
- [x] Strategies editable in Settings. Defaults: ice dive (with a note to check with a doctor first if you have a heart condition or an eating disorder), running, a walk, drinking a big glass of cold water.

## Step 4: Reflection prompts

Only shown at intensity 6 or below; every question skippable, with "save for later".

- [ ] Trigger: was it set off by something missing or something present?
- [ ] What's underneath: fear of being a burden, fear of vulnerability or rejection, need for control, or something else (editable list).
- [ ] Rumination check: is this thinking helping, or trying to prevent something by thinking? ("Thinking about it harder doesn't change what happens.")
- [ ] Finish with "one thing to stay engaged in today".
- [ ] The gremlin closes the lid after a check-in: "That's enough noticing for today."

## Step 5: The feelings box

- [x] A wooden box seen from above, with a fleece blanket in the corner where the gremlin, squirrels and lamb live.
- [x] **Pebbles** are feelings and experiences: named feelings, evidence, days you reached out, and ones added by hand. Bigger means heavier. Colours don't mean anything.
- [x] All pebbles stay. The words on one can be changed, but it can't be taken out.
- [x] **The gremlin** is an introverted soft bear. It wakes up from under the blanket, holds new pebbles, tucks blanket over heavy ones, and moves a couple around while the lid is closed.
- [x] **Squirrels** (anxiety) run around when it's strong. **The lamb** (sadness) stays curled up, and sleeps when it's strong.
- [x] The gremlin naps with an old pebble as its pillow.
- [x] Removing evidence in Settings keeps its pebble.
- [ ] Optional real sounds, off by default.
- [ ] More animals to choose from.
- [x] New app icon to match the gremlin.
