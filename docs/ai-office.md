---
title: AI Office
slug: /ai-office
description: A local control room for the AI agents that build Kakwak's apps - see who is working, give them tasks, and sign off their changes.
---

# AI Office

AI Office is the screen I use to run a group of AI coding agents. It runs on my own PC, and it isn't a product you can install. It's here because people ask how one person keeps several projects moving.

## What it does

- **Eleven team floors, 2F to 12F.** *(Corrected 2026-12-28: this said "Nine floors". The building grew to ten storeys on 2026-12-20 and twelve on 2026-12-22, AI Office #185 and #194; the team settings file read on 2026-12-28 lists eleven teams on floors 2F to 12F.)* One team per project, plus a community scout floor and a TFT helper floor. Each team has its own copy of a repository and the same standing order: approved plans first, then issues labelled "release prep" that need no decision from me, then the backlog. If a change is user-visible, the team updates the project's docs site in the same pull request. Teams run on a schedule or when I press a button. Leads and workers all run on Claude.
- **An office map.** Agents appear as people at desks. What you see is real state: who is running, on which task, and what they last did.
- **Every change is a pull request.** A team's work goes to a branch, gets one short review from a different model, one reply from the team lead, and then merges into the project's development branch. Anything GitHub refuses, and anything I've said needs my approval, lands in an inbox for me to decide. *(Added 2026-12-29: the review is the intended flow, not a guarantee. The reviewer has a daily cap, see "How it's built" below, and this page holds no record that every merged pull request was reviewed.)*
- **Spend.** An estimate of what each team, mission and call cost, by day, with a daily limit that pauses automatic runs.
- **Reports.** A short daily report per team: what was done and why that item was chosen. The merged work also feeds the daily [progress pages](/progress).
- **The weekly scout.** One floor reads Reddit digest emails, Hacker News and official changelogs, writes a report, and files at most two ideas as `spec` issues. *(Corrected 2026-12-21: this said "Nothing gets built until I approve one". Since 2026-12-21 a reviewer agent's approval of the spec counts as mine, except for specs that open as drafts; see [the pipeline](/guides/spec-pipeline).)*

## The spec board

The newest screen lists every feature request across the projects with its stage, links to its spec and plan, and an approve button. It is the last step of the [idea-to-feature pipeline](/guides/spec-pipeline).

![The spec board: one request with its stage, links to the spec, plan and pull request, and an approve button](/img/guides/ai-office-board.png)

## How it's built

A Next.js app with a small local database. Agents run through Claude Code using the login already on the PC, so there are no API keys in the app. Git and the GitHub command-line tool do the branching, pull requests and merges. A second model (Gemini, through the Antigravity command-line tool) does the reviews, and only the reviews. It gets the diff, the pull request text and the check results inline, with no file exploration and no test runs, and a daily cap, because that plan is shared. Claude does all the other work.

## Safeguards

- Agents never work in my own project folders. Each team has a separate worktree.
- Agents don't touch the main branch. Promoting the development branch is my decision.
- A run that would carry someone else's unmerged commits, or lose uncommitted files, is refused instead of started.
- The app only accepts requests from the same machine and rejects cross-site requests, because several endpoints can start agents.

The longer version of these rules is in [Rules that keep agents honest](/guides/agent-rules).
