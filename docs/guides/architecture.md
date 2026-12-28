---
title: How the pieces fit together
slug: /guides/architecture
description: The architecture of a one-person, many-agent setup - where ideas enter, which agent does what, where it runs, and what has to be true before anything merges.
---

# How the pieces fit together

Everything meets in GitHub. Ideas go in as issues, every change comes out as a pull request, and in the app repositories nothing is meant to reach a main branch without passing the same gate. *(Corrected 2026-12-18: this said "nothing reaches a main branch without passing the same gate". The gate is not enforced everywhere; see the notes under [The gate](#the-gate).)*

```mermaid
flowchart TB
  me(["Me<br/><small>ideas, approvals, decisions</small>"])

  subgraph gh["GitHub"]
    issue["Issue<br/><small>label: spec</small>"]
    specpr["Pull request, ready for review<br/><small>spec + plan</small>"]
    plan["Approved plan<br/><small>on the development branch</small>"]
    pr["Pull request<br/><small>one small task</small>"]
    dev["Development branch"]
    main["Main branch<br/><small>what gets released</small>"]
  end

  subgraph cloud["Claude cloud"]
    specagent["Spec agent<br/><small>scheduled task, GitHub trigger</small>"]
  end

  subgraph pc["My PC"]
    office["AI Office<br/><small>teams, board, inbox</small>"]
    build["Build agents<br/><small>Claude Code, one worktree per team</small>"]
    review["Reviewer<br/><small>a different model, short review</small>"]
    scout["Weekly scout<br/><small>AI Office floor</small>"]
    phone["Virtual Android phone<br/><small>real backend</small>"]
    interactive["Claude Code session<br/><small>work I direct by hand</small>"]
  end

  subgraph hub["Kakwak Apps hub"]
    progress["Progress pages<br/><small>daily, screenshots from 2026-12-21 and 2026-12-28</small>"]
  end

  me -- "writes" --> issue
  issue -- "label starts" --> specagent
  specagent -- "opens" --> specpr
  review -- "approves (since 2026-12-21)" --> specpr
  me -- "approves the ones opened as drafts" --> specpr
  specpr -- "merges into" --> plan
  office -- "runs" --> build
  scout -- "files at most two ideas" --> issue
  build -- "checks UI on" --> phone
  phone -- "pass, then review" --> pr
  plan -- "next unticked task" --> build
  build -- "opens" --> pr
  interactive -- "opens" --> pr
  review -- "reviews" --> pr
  pr -- "checks pass + approved" --> dev
  dev -- "summarised daily" --> progress
  me -- "beta-tests on a real phone" --> dev
  me -- "promotes" --> main
  dev --> main
```

## Who does what

| Part | Runs where | Job | Can it merge? |
|---|---|---|---|
| Spec agent | Claude cloud, started by a label on an issue | Reads the code, writes the spec and plan, opens a pull request ready for review (a draft only when it needs money, an account, a live database migration, secrets or CI files, or in SingK, AI Office and the trading bot a change to scoring). Since 2026-12-21 the cross-reviewer's approval counts as mine. *(Corrected 2026-12-21: the list of draft cases here left out CI files and scoring changes, and the diagram above still showed me approving every spec pull request.)* | No |
| Build agents | My PC, started by AI Office on a schedule | Implement one task from an approved plan, in their own worktree | No |
| Interactive session | My PC, when I'm at the keyboard | Anything I direct by hand: investigations, one-off fixes, setup | No |
| Reviewer | My PC, every half hour | A different model (Gemini) gives a short review of each open pull request, from the diff, the pull request text and the check results given inline. It explores no files and runs no tests, and has a daily cap because its plan is shared | Only when its conditions hold |
| Weekly scout | My PC, an AI Office floor, once a week | Reads Reddit digest emails, Hacker News and official changelogs, writes a report, and files at most two ideas as `spec` issues. *(Corrected 2026-12-21: this said "I approve before anything is built". Since the decision of 2026-12-21 a `spec` issue from the scout goes down the same pipeline as any other, so the reviewer's approval is enough unless the spec opens as a draft. No scout idea has gone through the new flow yet.)* | No |
| Nightly audit | My PC, once a night ("AGY Code Audit (nightly)") | Claude Opus, read-only, looks for claims with nothing behind them and opens fix pull requests | No |
| Progress pages | This site, daily | Merged work summarised, the release checklist, and screenshots of the development builds of four of the six projects (AI Office and the trading bot have none). The screenshots are meant to be retaken weekly; the set on the pages now is mixed: 22 of the 36 images were replaced on 2026-12-28 in #34, and the other 14 are still the 2026-12-21 files. *(Corrected 2026-12-18: this said "weekly screenshots of each app's development build run with test data".)* *(Corrected 2026-12-28: this row and the diagram above still said "one set, taken on 2026-12-14". The images were replaced once, on 2026-12-21 in #26, and have not changed since: `git log -- static/img/progress` lists two commits, 2026-12-14 and 2026-12-21. A retake was due on Monday 2026-12-28 and is not in this repository as of this note.)* *(Corrected 2026-12-29: that note went stale the same day. #34 replaced 22 of the 36 images on 2026-12-28 (TFT helper 8, Tile Floor Designer 10, Fishing Bucket 4) and left 14 as they were (SingK 8, Fishing Bucket 4, Tile Floor Designer 2), and #34 did not update this row or the diagram, which still said "2026-12-21" and "have not changed since". `git log -- static/img/progress` now lists three commits: 2026-12-14, 2026-12-21 and 2026-12-28. Counts read from `git show --stat f163d8b`.)* | No |
| Me | Anywhere, phone included | Ideas, approvals, anything that costs money or can't be undone, promoting to main | Yes |

## The gate

A pull request merges only when all of these are true:

1. The automated checks pass. *(Added 2026-12-17: this only protects a repository whose checks really run. The [progress pages](/progress) list CI as an open problem for Tile Floor Designer, SingK and Fishing Bucket.)*
2. A reviewer that is not the author approved it at the latest commit.
3. It has no conflicts.
4. It targets the development branch, not main.
5. If the change is user-visible, it was checked on a virtual Android phone against the real backend before review. I also beta-test on a real phone. *(Added 2026-12-18: this is the rule as intended; this site holds no record that every user-visible change went through it. "Real backend" means the backend the development build has: per the [progress pages](/progress), Tile Floor Designer's AI render is still a mock and SingK's server runs only on my PC.)*

Anything that deploys when merged is opened as a draft, so a person has to press the button.

:::note This site is an exception (added 2026-12-15)
The gate above is how the app repositories work. The repository behind this site has no development branch: its pull requests go straight to main and the site deploys on merge. Pull requests #1 to #8 were not drafts and ran no automated checks, and #2 to #8 had no reviewer approval before they merged. Since 2026-12-15 a type check and a full site build, which also catches broken links, run on every pull request here.

*Corrected 2026-12-17:* this said a pull request "has to pass" those checks. They run, and they passed on #9 to #15, but main has no branch protection, so nothing blocks a merge when they fail. It also said #1 had no reviewer approval; it had one. Of #9 to #15, none was a draft, the reviewer approved #9, #10 and #15, and #11 to #14 merged without a reviewer approval (#13 and #14 with no review at all).

*Updated 2026-12-19:* #16 to #19 were not drafts either. The checks passed on each, and the reviewer approved each at its last commit before it merged (#17 and #19 after first asking for changes). The commit message of #19 said the daily update brought "fresh screenshots"; it changed no screenshots.

*Updated 2026-12-20:* #20 and #21 were not drafts either. The check passed on each, and the reviewer approved each at its last commit before it merged (#21 after first asking for changes). The first commit of #21 said "fresh screenshots" again, and #21 changed no screenshots either: it touched seven Markdown files and no image. The first commits of #19 and #21 carry the same message body word for word: "Daily update from progress-publish.py: merged work this week, the release checklist, and fresh screenshots." No file named `progress-publish.py` is in this repository, and the script was not read for this note, so where that sentence comes from is not established here; what is established is that it appeared on both daily updates and was wrong both times. Merged commit messages are left as they are; this note is the correction. The review, check, commit-message and changed-file records in this note are on GitHub, not in this repository: they were read on 2026-12-20 from pull requests #16 to #21 (`gh pr view <number> --json isDraft,reviews,statusCheckRollup,commits,files`).

*Updated 2026-12-21:* #22 to #24 were not drafts either. On #22 and #23 the check passed and the reviewer approved each at its last commit before it merged (both after first asking for changes). #24, which changed these guides to say the reviewer's approval counts as mine, merged with no review at all, 37 seconds after its only commit and about 50 seconds before its check finished (the check then passed). The first commit of #23 said "fresh screenshots" a third time, with the same message body as #19 and #21, and #23 changed no screenshots either: seven Markdown files and no image. The source of that sentence is now established: the script that rebuilds the progress pages, which runs on my PC and is not in this repository, writes it as a fixed commit message on every run, whether or not screenshots were taken. The same script takes screenshots only on Mondays unless told otherwise. That script has not been changed, so later daily updates will carry the sentence too until it is. Read on 2026-12-21 from pull requests #22 to #24 with the same `gh pr view` query, and from the script itself.

*Updated 2026-12-28:* the sentence has appeared on every daily update since. The first commits of #26, #28, #29, #30, #31 and #32 (the updates for 2026-12-21 and 2026-12-23 to 2026-12-27) carry the same message body. On #26 it was true: that pull request replaced the screenshots (38 PNG and 36 WebP files). On #28 to #32 it was false: each changed seven Markdown files and no image. The script is still unchanged: read on 2026-12-28, it still writes "fresh screenshots" as a fixed commit message, still writes "오늘 … 찍은 화면" on each project page whatever the capture date, and still writes no title-only-summary notice, so each daily update needs a second commit by hand to put the corrections back. The file counts were read from the merge commits on main (`git show --stat`); the review and check records of #25 to #32 were not read for this note.

*Updated 2026-12-29:* the first commit of #34 (the update for 2026-12-28) carries the same message body. There it was partly true: #34 changed 22 of the 36 screenshot files and left 14 as the 2026-12-21 files, which the second commit of #34 wrote onto the progress pages. Read from `git show --stat f163d8b` on main; the script was not re-read for this note.
:::

## Why it's shaped this way

- **Cloud for writing documents, PC for building.** The spec agent only needs the repository, so it can run anywhere and from my phone. Building needs installed dependencies, emulators and local services, which live on the PC.
- **Two models.** The model that wrote a change brings the same blind spots to reviewing it. A different model doesn't. Claude does everything else, and the second model only reviews.
- **A phone, not just a screenshot.** Beta testing on a real phone found a backend that was down, test accounts in the feed and contradictory screens, none of which web screenshots with test data had shown.
- **Plans as files.** A plan in the repository survives across sessions and across agents, and it gets reviewed like code.
- **One small task per run.** Small pull requests are easy to review and cheap to throw away.

Next: [how an idea becomes a feature](/guides/spec-pipeline), step by step.
