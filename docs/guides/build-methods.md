---
title: Every way I build, start to finish
slug: /guides/build-methods
description: Six ways of building with AI agents, each shown from the first step to the merged change, with screenshots - by hand in Claude Code, plan-first, label-triggered specs in the cloud, scheduled teams, many agents at once, and the review gate they all end at.
---

# Every way I build, start to finish

There isn't one workflow. There are six, and which one I use depends on how well I know what I want and whether I'm at the keyboard. They all end at the same place: a pull request that a different model reviews before it merges. (This site's own repository has not always followed that: see [the note on the gate](/guides/architecture#the-gate). *Added 2026-12-17.* The reviewer also has a daily cap, so a review of every pull request is the intent, not a guarantee. *Added 2026-12-19.*) User-visible changes are also run on a virtual Android phone first, and a new or redesigned screen starts from a picture: see [Design first](#design-first-ai-mockups-as-the-target).

## Which one, when

| # | Method | Use it when | You do | Runs on |
|---|---|---|---|---|
| 1 | [By hand in Claude Code](#1-by-hand-in-claude-code) | You're exploring, fixing one thing, or setting something up | Direct every step | Your computer |
| 2 | [Plan first, then build](#2-plan-first-then-build) | The change touches several files and you want to agree on the approach | Approve a plan, then watch | Your computer |
| 3 | [Spec from an issue](#3-spec-from-an-issue-in-the-cloud) | You have an idea and no time, or only your phone | Write an issue; a reviewer agent approves it | Claude cloud |
| 4 | [Scheduled teams](#4-scheduled-teams-in-ai-office) | There's an approved plan or a backlog to work through | Nothing until the inbox asks | Your computer |
| 5 | [Many agents at once](#5-many-agents-at-once) | The same job across many repositories or many angles | Set the rules once, read the report | Your computer |
| 6 | [The review gate](#6-the-review-gate-every-method-ends-here) | Always | Decide what the reviewer couldn't | GitHub |

How they fit together: the first five are ways in, and every one of them ends at the same gate.

```mermaid
flowchart LR
  idea([An idea or a fix]) --> m1[1. By hand]
  idea --> m2[2. Plan first]
  idea --> m3[3. Spec from an issue]
  scout([Weekly scout]) -->|at most two spec issues| m3
  m3 -->|approved plan| m4[4. Scheduled teams]
  idea --> m5[5. Many agents at once]
  m1 --> phone[Virtual phone check,<br/>real backend]
  m2 --> phone
  m4 --> phone
  m5 --> phone
  phone --> gate{{6. Review gate}}
  m3 -->|spec and plan| gate
  gate -->|merged| dev[(develop)]
  dev --> prog[Daily progress pages]
  dev -->|I beta-test, then promote| main[(main)]
```

---

## 1. By hand in Claude Code

The starting point, and still what I use most. You open a terminal in the repository and talk.

```mermaid
flowchart LR
  a[Open the repo<br/>run claude] --> b[Ask how it<br/>works today]
  b --> c[Ask for the change<br/>and how to check it]
  c --> d[Read the diffs<br/>and commands]
  d --> e{Checks pass?}
  e -->|no, say what is wrong| c
  e -->|yes| f[Branch, commit,<br/>pull request]
  f --> g{{Review gate}}
```

**Start to finish**

1. Open the repository folder and start Claude Code: `claude`.
2. Ask a question first, not for a change. "How does sign-in work here?" Claude reads the files and answers with file names you can click.
3. Ask for the change, and say how you'll know it worked: "Add a retry to the upload. The existing upload test should still pass and add one for the retry."
4. Read what it did. It shows each edit as a diff and each command it ran.
5. Ask it to run the checks, then to commit on a new branch and open a pull request.

A one-line question from the command line looks like this:

![A terminal showing a claude -p command and its three-bullet answer about the repository](/img/guides/claude-code-terminal.png)

*The text is a real answer from `claude -p` in this site's own repository, drawn as a terminal for readability.*

**What makes it work**

- A `CLAUDE.md` file at the top of the repository with the rules you'd otherwise repeat: the stack, the commands for checks, what never to touch.
- Asking for the test along with the change.
- Stopping it when it drifts. One sentence is enough.

**Where it stops working:** when you're not there. Everything waits for you.

---

## 2. Plan first, then build

For anything bigger than one file, the agent writes a plan to a file before it writes code.

```mermaid
flowchart LR
  a[Describe<br/>the goal] --> b[Questions,<br/>one at a time]
  b --> c[Two or three<br/>approaches]
  c --> d[Spec and plan<br/>saved as files]
  d --> e{You approve<br/>the plan?}
  e -->|change it| c
  e -->|yes| f[Build one task]
  f --> g[Fresh reviewer<br/>checks the task]
  g -->|problem| f
  g -->|next task| f
  g -->|all done| h[Full checks,<br/>pull request]
  h --> i{{Review gate}}
```

**Start to finish**

1. Describe what you want. The agent asks questions one at a time until the goal, the limits and "done" are clear.
2. It proposes two or three approaches and recommends one. You pick.
3. It writes a **spec** (what and why) and a **plan** (numbered tasks, each with its test and the exact files) into the repository.
4. You read the plan. This is the cheap moment to change your mind.
5. It builds task by task. After each task a separate reviewer agent, with a fresh context, checks the work against the plan.
6. It runs the full checks and opens a pull request.

I use a set of open-source skills for this (brainstorm, write a plan, execute the plan with sub-agents). Claude Code's own plan mode does the first half inside one conversation; writing the plan to a file is what lets it survive across sessions and be reviewed.

**What makes it work:** tasks small enough to verify in one sitting, and a plan specific enough that an agent that never saw the conversation could follow it.

---

## 3. Spec from an issue, in the cloud

The same plan-first idea, without your computer. Covered in detail in [From idea to shipped feature](/guides/spec-pipeline) and [Set it up yourself](/guides/setup).

```mermaid
sequenceDiagram
  actor Me
  participant App as Claude app (phone)
  participant GH as GitHub
  participant Cloud as Cloud task
  Me->>App: "spec: one line about the idea"
  App->>Me: two or three tap-to-answer questions
  Me->>App: taps answers
  App->>GH: issue with the spec label
  GH->>Cloud: label added (webhook)
  Cloud->>Cloud: reads the code, writes spec and plan
  Cloud->>GH: pull request (ready, not draft) with open questions
  Cloud->>Me: email with the links
  GH->>GH: AGY reviews; its approval counts as mine
  GH->>GH: review gate merges, plan is approved
```

**Start to finish**

1. Write a GitHub issue and add the `spec` label. From a phone is fine: in a Claude Code session, a message starting with `spec:` asks two or three tap-to-answer questions and files the issue for you (`spec!:` skips the questions).

   ![A new GitHub issue with the title field, the spec label and the Create button outlined](/img/guides/new-issue.png)

2. The label fires a scheduled task in Claude's cloud. The task is just a saved prompt, a repository and a trigger.

   ![A cloud scheduled task: its GitHub trigger on a labelled issue, its repository and model, and one run in its history](/img/guides/cloud-task.png)

3. The run is an ordinary cloud session you can open and read. This one read the code, found that part of the feature already existed, wrote the two documents and opened the pull request.

   ![The cloud session's own summary: it opened a draft pull request with a spec and a nine-task plan and wrote no feature code](/img/guides/cloud-session.png)

4. You get a pull request, ready for review, with the spec, the plan and a list of open questions. Since 2026-12-21 the cross-reviewer (AGY) reviews it, and its approval counts as mine. You can still read it and comment with what to change. A spec that needs money, an account, a live database migration, secrets or CI files, or a SingTutor scoring change still opens as a draft and waits for me to press **Ready for review**. *(Added 2026-12-21: the skill files in AI Office and the trading bot keep a draft for a scoring change too.)*
5. Once it merges, the plan is approved, and method 4 builds it.

**A real run:** label added at 3:00 pm, draft pull request open at 3:06 pm, with ten acceptance criteria, nine tasks and six open questions. No code changed.

---

## 4. Scheduled teams in AI Office

[AI Office](/ai-office) runs a team of agents per project on a schedule (eleven team floors, labelled 2F to 12F: one per project, a community scout and a TFT helper). Each team has one standing order: approved plans first, then issues labelled "release prep" that need no owner decision, then the backlog. If a change is user-visible, the same pull request updates the project's docs site. *(Corrected 2026-12-28: this said "nine floors". The building grew to ten storeys on 2026-12-20 and twelve on 2026-12-22 (AI Office #185 and #194), and the team settings file read on 2026-12-28 lists eleven teams on floors 2F to 12F.)*

```mermaid
flowchart TD
  s([Schedule or<br/>Run now]) --> p{Unticked task in<br/>an approved plan?}
  p -->|yes| t[Take the first<br/>unticked task]
  p -->|no| b[Take a release-prep<br/>issue, then the backlog]
  t --> l[Lead plans<br/>the one task]
  b --> l
  l --> w[Builder codes it<br/>in its worktree]
  w --> c{Checks pass?}
  c -->|no| w
  c -->|yes| ph[Virtual phone check<br/>if user-visible]
  ph --> pr[Commit, push,<br/>pull request into develop]
  pr --> g{{Review gate}}
  g -->|merged| x[Task ticked<br/>in the plan]
  g -->|needs a person| inbox[Inbox]
```

**Start to finish**

1. Give a team its instruction once. Mine starts with: *if an approved plan has an unticked task, do the first one and nothing else.*

   ![A team's standing instruction in AI Office, telling it to take the first unfinished task from an approved plan](/img/guides/ai-office-team-prompt.png)

2. On each run, the team lead plans the one task, a builder implements it in the team's own worktree, and the checks run.
3. The system commits, pushes a branch and opens a pull request into the development branch.
4. A reviewer from a different model gives it one short review; the lead answers once; it merges if the gate passes.
5. Once a week the scout floor reads Reddit digest emails, Hacker News and official changelogs, writes a report and files at most two ideas as `spec` issues. *(Corrected 2026-12-21: this said "I approve them before anything is built". Since 2026-12-21 they go through method 3 like any other `spec` issue, so the reviewer agent's approval is enough unless the spec opens as a draft.)*
6. Anything that needs a person lands in an inbox: a merge GitHub refused, or a kind of change I've said I want to approve.

For one-off goals there's a mission box: one sentence in, and it plans, researches, designs, builds and checks without asking.

![The mission panel in AI Office with one finished mission marked as passing QA](/img/guides/ai-office-mission.png)

To see where every feature request is, the spec board lists them with their stage and an approve button (now only needed for the specs that still open as drafts).

![The spec board: one request with its stage, links to the spec, plan and pull request, and an approve button](/img/guides/ai-office-board.png)

**Checking it on a phone.** Web screenshots with test data missed problems that beta testing on a real phone found: a backend that was down, test accounts in the feed, contradictory screens. So a user-visible change is now checked on a virtual Android phone against the real backend before review, and I beta-test on a real phone. The daily [progress pages](/progress) show the merged work, the release checklist and, for four of the six projects, screenshots of the development build. *(Corrected 2026-12-18: this said "weekly screenshots of each app's development build". The screenshots are meant to be retaken weekly, but so far there is one set, taken on 2026-12-14.)* *(Corrected 2026-12-28: that set was replaced on 2026-12-21 in #26; the pages now show the 2026-12-21 screenshots, and no later set is in this repository.)* *(Corrected 2026-12-29: that went stale the same day. #34 replaced 22 of the 36 images on 2026-12-28 (TFT helper 8, Tile Floor Designer 10, Fishing Bucket 4); the other 14 are still the 2026-12-21 files.)* *(Added 2026-12-29: "is now checked on a virtual Android phone against the real backend" is the rule as intended. This site holds no record that every user-visible change went through it, and for Tile Floor Designer the AI render behind that build is still a mock and SingK's server runs only on my PC; see [the gate](/guides/architecture#the-gate).)*

**Where it stops working:** the computer has to be on, and a daily spending limit pauses automatic runs when it's reached.

---

## 5. Many agents at once

For the same job across many repositories, one agent per repository runs in parallel under one script that fixes the rules.

```mermaid
flowchart LR
  list[Repositories and<br/>what done means] --> rules[Shared rules plus<br/>per-repo rules]
  rules --> a1[Agent: repo A]
  rules --> a2[Agent: repo B]
  rules --> a3[Agent: repo C]
  a1 --> r1[Second agent<br/>reviews and fixes]
  a2 --> r2[Second agent<br/>reviews and fixes]
  a3 --> r3[Second agent<br/>reviews and fixes]
  r1 --> rep[One report:<br/>changed, verified,<br/>needs a decision]
  r2 --> rep
  r3 --> rep
  rep --> g{{Review gate,<br/>one PR each}}
```

**Start to finish**

1. List the work: which repositories, and what "done" means for each.
2. Write the rules every agent gets: work in a separate worktree, research current versions first, verify what you change, open one pull request, never merge.
3. Add the rules that are specific to a repository. "Don't change scoring." "Never place an order." "This site deploys on merge, so open a draft."
4. Run it. Each agent's pull request goes straight to a second agent that reviews the diff and fixes what it can.
5. Read one report: per repository, what changed, what was verified, what needs your decision.

**Two real runs**

| Run | Agents | Result |
|---|---|---|
| Overnight dependency and bug pass | 15 repositories, then 15 reviewers | 15 pull requests. Reviewers found and fixed real problems in three, including a merge conflict and an unmentioned major-version bump |
| Design pass | 14 apps, each then reviewed by a second model | 14 pull requests with before and after screenshots |

**What it costs:** a lot of usage at once. The design pass hit the plan's five-hour limit partway and had to be resumed.

---

## 6. The review gate (every method ends here)

Whatever wrote the change, it arrives as a pull request, and the same things have to be true before it merges.

```mermaid
flowchart TD
  pr([Pull request opened]) --> rv[A different model<br/>short review of the diff]
  rv -->|approves| ok{Checks green,<br/>no conflicts,<br/>target is develop?}
  rv -->|asks for changes| fx[Author fixes it<br/>or explains why not]
  fx --> rv
  ok -->|yes| m[Merged]
  ok -->|conflict or red checks| fx
  rv -->|cannot decide| me[Waits for me]
  fx -->|three rounds used| me
```

![A list of merged pull requests in one repository, each labelled as directed by the owner](/img/guides/pr-list.png)

**Start to finish**

1. A job runs every half hour and looks at open pull requests.
2. The reviewer is always a different model from the author (Gemini, through the Antigravity command-line tool). It gets the diff, the pull request text and the check results inline, not the author's summary. It explores no files and runs no tests, and it has a daily cap because its plan is shared. Claude does all the other work.
3. If it asks for changes, the author fixes it or explains why not, and the reviewer looks again. After three such rounds on one pull request it stops and waits for me. *(Corrected 2026-12-15: this said "one round". One review and one reply is the rule inside an AI Office run, in method 4; this half-hourly job allows three.)*
4. It merges only when: checks pass, the reviewer approved at the latest commit, there are no conflicts, and the target is the development branch. *(Added 2026-12-17: "checks pass" only protects a repository whose checks really run. The [progress pages](/progress) list CI as an open problem for Tile Floor Designer, SingK and Fishing Bucket, so there this condition guards less than it sounds.)*
5. Once a night, a separate audit (Claude Opus, read-only; "AGY Code Audit (nightly)") re-checks recent work for claims with nothing behind them and opens fix pull requests.
6. Promoting the development branch to main is mine to do.

The longer list of rules, with the problem each one fixes, is in [Rules that keep agents honest](/guides/agent-rules).

---

## Design first: AI mockups as the target

For anything people will see, a new screen, a redesign, an icon, I now start from pictures instead of a text plan. Judging four images takes seconds; judging a paragraph about layout takes a build.

```mermaid
flowchart LR
  ref[Current screen,<br/>app icon,<br/>design rules] --> gen[3-4 full-screen<br/>mockups, each a<br/>different style]
  gen --> pick{I pick one,<br/>or mix two}
  pick -->|mix| gen
  pick --> art[Clean artwork<br/>pieces, no UI<br/>or text]
  art --> spec[Chosen mockup linked<br/>in the spec and PR<br/>as the target]
  spec --> build[Build in small steps]
  build --> cmp[Virtual phone screenshot<br/>next to the mockup]
  cmp -->|still differs| build
  cmp -->|close enough| gate{{Review gate}}
```

**Start to finish**

1. Take a screenshot of the current screen on the virtual phone and grab the app icon.
2. Write a short brief: what the screen is for, who uses it, the colours, and every piece of text spelled exactly. Then three or four style lines that are genuinely different.
3. A small script sends the brief, the style and the two reference images to Gemini's image model (through the API, not the web app) and saves each mockup, a numbered contact sheet, and the exact prompts.
4. I look at the sheet and answer with numbers.
5. For the chosen design, the same script makes the clean artwork the app actually needs: a background or a hero illustration with no buttons and no text.
6. The chosen mockup goes into the spec as its `Target mockup`. When an issue changes something users see and nobody has picked one yet, the spec-writing agent makes "pick a mockup" the first open question.
7. The build goes in small steps. After each, a screenshot from the virtual phone goes next to the mockup in the pull request, and the next step closes the gap.

**A real run: a login screen.** Four concepts for the same screen, from the same brief:

![Four AI mockups of one login screen: an illustrated shoreline, a big centred icon, a photo of a pier, and a dark green pattern](/img/guides/mockup-login-concepts.webp)

My answer was "mix 1 and 3": the illustrated look of the first with the pier, bucket and net from the third. One more run with those two as references gave two mixes and the clean background on its own (right), which is the only piece that ships:

![Two mixed login mockups combining the illustration and the pier photo, and the clean background artwork without any buttons or text](/img/guides/mockup-login-mix.webp)

**Rules**

- A mockup is a target, never a screen. The app is built from real components, real fonts and the real strings in the code; only clean artwork goes in.
- Text and brand names are spelled out exactly in the brief, and any mockup that misspells them is thrown away.
- The prompts are saved next to the images, so any picture can be made again or changed on purpose.

**A whole app this way.** In December 2026 Fishing Bucket's icon, sign-in screen and four main tabs were all redesigned like this in one day, under one set of rules for its 40 to 60 year old users. The result, with target mockups next to the built screens, is on [its app page](/bucket) and its [docs site](https://kakwak123.github.io/fisherman/docs/app/redesign-2026-12).

---

## One feature, all the way through

Here is how the methods chain together for one real request.

| When | What happened | Method |
|---|---|---|
| 3:00 pm | Issue written and labelled `spec`: "Guide: tips for the conditions right now" | 3 |
| 3:06 pm | Cloud agent opened a draft pull request: spec, nine-task plan, six open questions | 3 |
| Later | I read it, answer the questions, press Ready for review | - |
| Then | A different model reviews the documents; it merges | 6 |
| Each run after | The project's team takes the next unticked task, builds it, opens a pull request | 4 |
| Each time | Review, one reply, merge | 6 |
| At the end | Plan marked done, issue closed | 4 |

The first two rows have happened. The rest is wired and was still in progress when this page was written.
