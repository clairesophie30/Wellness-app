# Roadmap

## Step 1: Rebuild the codebase ✅

Clean, readable source rebuilt from the deployed app, with the same behaviour and data format.

## Step 2: Fixes from the review

- [ ] Put 988 and Crisis Text Line links on the main "I'm having a hard time" screen, not only at the bottom of Reach out. Consider an international helpline directory link.
- [ ] Protect data: call `navigator.storage.persist()`, record when the last backup was exported and suggest one after a few weeks, and encourage adding the app to the home screen (which also protects storage from Safari's automatic cleanup).
- [ ] Review gremlin lines where it sounds distressed (e.g. "I was starting to think about things", "I have been thinking. It went poorly.") against the design principles.
- [ ] Delete old quarantine copies (`between-sessions/quarantine/*`) after a while, or keep only the newest few.
- [ ] **Add editors in Settings for contacts, evidence, letters and today's things.** The app points people to Settings to edit these, but Settings currently only has the gremlin's name, colour and backup, so the default "Someone safe" contact and starter cards can't be changed.

## Step 3: Intensity check

- [ ] A 1–10 "how strong is this right now?" scale, reachable from the hard-moment hub and from Today.
- [ ] **1–3, name it:** the feeling gets a name and identity and goes into the feelings box.
- [ ] **4–6, settle then explore:** offer a coping skill (journaling prompt, breathing timer), re-rate, then move toward naming the feeling.
- [ ] **7–10, regulate first:** show only regulation strategies (no questions or writing), re-rate, and offer naming once intensity comes down.
- [ ] Re-rating keeps a record showing the intensity coming down.
- [ ] Strategies editable in Settings. Defaults: ice dive (with a note to check with a doctor first if you have a heart condition or an eating disorder), running, a walk, drinking a big glass of cold water.

## Step 4: Reflection (from IOP work)

Only shown at intensity 6 or below; every question skippable, with "save for later".

- [ ] Trigger: was it set off by something missing or something present?
- [ ] What's underneath: fear of being a burden, fear of vulnerability or rejection, need for control, or something else (editable list).
- [ ] Rumination check: is this thinking helping, or trying to prevent something by thinking? ("Thinking about it harder doesn't change what happens.")
- [ ] Finish with "one thing to stay engaged in today".
- [ ] The gremlin closes the lid after a check-in: "That's enough noticing for today."

## Step 5: The feelings box

- [ ] The Gremlin page becomes a wooden box with the gremlin living inside.
- [ ] **Rocks** are experiences: processed feelings, evidence cards, moments of reaching out. Each has a name, size (intensity), colour (kind of feeling), date and note; tap to open.
- [ ] **Animals** are recurring feelings, chosen from original drawings and named by the user. Starting set: squirrels for anxiety (multiply and dart when intense, settle as it eases) and a lamb for sadness (curls up close when intense, wanders and grazes as it eases).
- [ ] Animals react during the intensity check and carry new rocks into the box; tap an animal to see its rocks.
- [ ] The gremlin manages rocks and animals: finds new rocks a spot, sits with heavy ones, polishes old ones smooth over time, hands acorns to squirrels, sits beside the lamb.
- [ ] New gremlin line contexts for rocks and animals.
