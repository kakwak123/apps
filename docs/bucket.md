---
title: Fishing Bucket
slug: /bucket
hide_title: true
hide_table_of_contents: true
---

<AppHero slug="bucket">

For Australians who fish from the shore. Not from a boat, and not for fish: for squid, cuttlefish, crabs, prawns and yabbies, the things you can walk to a pier or a sandflat and take home in a bucket.

It answers one question: when should I go, where, and what should I use?

</AppHero>

## What it does

- Ranks the next seven days into time windows for squid, crab, prawn or yabby
- Logs what you caught, including the nights you got nothing
- Shows your state's bag limits
- Planned: checking a photo of your catch against the size rule for that animal (not in the app yet)

Always check your state's current fishing rules before you keep a catch.

## The new look

<img src={require('@site/static/img/bucket/icon.png').default} alt="The Fishing Bucket icon: a cream crab, squid, prawn and scallop in a ring on green" width="96" style={{float: 'right', marginLeft: '1rem', borderRadius: '22px'}} />

In December 2026 every main screen was redesigned for its beta testers, people aged about 40 to 60: less text, bigger pictures, one background, green as the only accent, and green, amber and red used only to say whether today is good. Each screen was built to match a design picked from AI mockups ([how that works](/guides/build-methods#design-first-ai-mockups-as-the-target)).

- **A new icon.** A crab, a squid, a prawn and a scallop in a ring, instead of a fish.
- **Sign in** over a dusk pier picture, with Google as the main button.
- **Tonight** shows a photo of your spot and one card: the best time today, a score in its colour with a word (Good, Okay, Not today), and a tide curve you can drag along to read the score at any hour. **Why?** opens one big bar for each reason.
- **Spots** opens zoomed in on you. Each pin shows the creature in a ring coloured by today's conditions, and the three closest spots sit in big cards under the map.
- **Community** leads with photos, adds a Bucket tip from Tonight when the feed is quiet, and no longer shows test posts.
- **You** shows a photo, three counts (catches, spots, species) and your recent catches.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', margin: '1.5rem 0'}}>

![Sign-in screen with a dusk pier illustration and the Bucket mark](/img/bucket/login.webp)

![Tonight card: best time 6:30pm to 10:30pm, 8.8 Good, and a tide curve with a score band](/img/bucket/tonight-card.webp)

![Spots near you: a zoomed-in map with a crab pin and the closest spots rated Good](/img/bucket/spots.webp)

</div>

![Left: the AI target mockup of the Community screen. Right: the built screen on a virtual phone](/img/bucket/community-compare.webp)

*Screenshots are from a virtual Android phone running the development build with a test account. In the last picture the left half is the AI mockup the screen was built to match, not the app. More detail on [the docs site](https://kakwak123.github.io/fisherman/docs/app/redesign-2026-12).*

<Aside>

## Where it's up to

**In development.** It hasn't been published yet. The redesign is in beta testing.

## More

- [Progress, updated daily](/progress/fisherman)
- [How it is built (docs)](https://kakwak123.github.io/fisherman/)
- [What changed in the redesign](https://kakwak123.github.io/fisherman/docs/app/redesign-2026-12)
- [Privacy](./privacy.md)
- [Support](./support.md)

</Aside>
