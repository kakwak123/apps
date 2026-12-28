---
title: Building with Claude
slug: /guides
description: How one developer uses Claude Code and other AI agents to build and maintain several apps, written as steps you can copy.
---

# Building with Claude

I'm one developer with several projects. AI agents write most of the code; my job is to say what to build, read what comes back, and decide what ships. These pages describe the setup I actually use, so you can copy the parts that suit you.

| Guide | What you get |
|---|---|
| [Every way I build, start to finish](/guides/build-methods) | Six ways of building with agents, each walked through with screenshots: by hand, plan-first, specs from an issue, scheduled teams, many agents at once, and the review gate. **Start here.** |
| [How the pieces fit together](/guides/architecture) | One diagram of the whole setup: where ideas enter, which agent does what, where it runs, and what has to be true before anything merges. |
| [From idea to shipped feature](/guides/spec-pipeline) | Write an idea as a GitHub issue. An agent turns it into a spec and a plan, and a reviewer agent approves them (you approve the ones that open as drafts). Other agents then build it one small task at a time. |
| [Set up the spec pipeline yourself](/guides/setup) | The copy-and-paste version: the skill file, the cloud task prompt, the trigger and the first test. About twenty minutes. |
| [Rules that keep agents honest](/guides/agent-rules) | The handful of rules that stopped most of my agent problems: separate folders, pull requests only, a second model as reviewer, and proof for every claim. |
| [Release checklists](/guides/release-checklist) | Twenty legal and compliance checks before an app goes to the store, and seventeen before a website launches. Each says what "done" means, with links to the official rules. |

## What I use

- **[Claude Code](https://claude.com/claude-code)** on my PC for the work I direct by hand.
- **Claude Code cloud sessions and scheduled tasks** for work that should run without my PC: an agent in the cloud clones the repository, works on its own branch, and opens a pull request.
- **A second model** (Gemini) that does a short review of open pull requests in the app repositories, from the diff, the pull request text and the check results, up to a daily cap. Claude does everything else. *(Corrected 2026-12-18: this said "every pull request ... from the diff alone". The reviewer also gets the pull request text and the check results, and its daily cap means not every pull request is certain to be reviewed.)* *(Corrected 2026-12-17: this site's own repository is an exception, see [the note on the gate](/guides/architecture#the-gate).)*
- **A virtual Android phone** that checks user-visible changes against the real backend before review, and my own real phone for beta testing. *(Added 2026-12-29: that is the rule as intended. This site holds no record that every user-visible change went through it, and "real backend" means the backend the development build has; see [the gate](/guides/architecture#the-gate).)*
- **GitHub** as the place where everything meets: issues for ideas, pull requests for every change, and automated checks on them. *(Corrected 2026-12-18: this said "checks that must pass". Checks run where CI is working, but they are not enforced everywhere: this site's main branch has no branch protection, and the [progress pages](/progress) list CI as an open problem for Tile Floor Designer, SingK and Fishing Bucket.)*

## How the docs stay current

- **Automatic:** the [progress pages](/progress) are rebuilt every morning from the work merged in the last seven days and from issues labelled `출시 준비` (release prep), which form each project's release checklist. Screenshots there are meant to be retaken weekly; the set there now is mixed: 22 of the 36 images were replaced on 2026-12-28 in #34, and the other 14 are still the 2026-12-21 files. *(Corrected 2026-12-17: the project pages said the screenshots were taken "today".)* *(Corrected 2026-12-28: this still said "one set, taken on 2026-12-14". The images were replaced on 2026-12-21 in #26 and have not changed since.)* *(Corrected 2026-12-29: that went stale the same day. #34 replaced 22 of the 36 images on 2026-12-28 and did not update this line, which still said "taken on 2026-12-21".)* *(Added 2026-12-19: the script that rebuilds them is not in this repository, and a rebuild has overwritten earlier corrections on those pages, which were then put back by hand in #19. Until the script is changed, a correction there can disappear again.)* *(Corrected 2026-12-20: that read as if it had happened once. It happened again the next day: the rebuild in #21 overwrote the same corrections, and they were put back by hand in the same pull request. It has happened on both daily rebuilds since the corrections were made.)* *(Corrected 2026-12-21: it happened a third time. The rebuild in #23 overwrote the corrections again, and the second commit of #23 put them back. That is every one of the three daily rebuilds since the corrections were made.)* *(Added 2026-12-28: and on every rebuild since. The rebuilds in #26 and #28 to #32 each overwrote the corrections, and a second commit in the same pull request put them back, as the commit messages on main record. The script is still unchanged.)*
- **With the change:** when an agent team changes something users can see, the same pull request updates that project's docs site. Screenshots come from the virtual phone run that checked the change.
- **Which page for what:** Fishing Bucket keeps the full list on its docs site, in [How these docs stay up to date](https://kakwak123.github.io/fisherman/docs/app/keeping-current).

## What this is not

It isn't hands-off. Agents make confident mistakes, so in the app repositories nothing is meant to merge without a review by a different model, and the important decisions come back to me as questions. It also isn't free: agent runs use up a subscription's limits quickly when many run at once.
