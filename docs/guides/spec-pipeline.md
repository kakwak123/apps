---
title: From idea to shipped feature
slug: /guides/spec-pipeline
description: A label on a GitHub issue starts a cloud agent that writes a spec and a plan as a pull request. A second AI reviews it, its approval counts as yours, and build agents implement it task by task.
---

# From idea to shipped feature

The usual way to use a coding agent is to describe a feature and let it write code. The trouble is that you only find out it misunderstood after the code exists. This pipeline moves the check to the front: the agent writes a **spec** and a **plan** first, they get approved, and only then does anything get built.

| Step | What happens | Who does it |
|---|---|---|
| 1. Idea | Write a GitHub issue and add the `spec` label (the weekly scout can file up to two a week; since 2026-12-21 those go through step 3 like any other) | You |
| 2. Spec and plan | A cloud agent reads the code and opens a pull request, ready for review, with two documents | Agent |
| 3. Approval | A second AI reviews it; its approval counts as yours and the pull request merges | Reviewer agent (you, if you want) |
| 4. Build | Agents implement the plan one small task at a time, each as its own pull request | Agent |
| 5. Done | Every task in the plan is ticked | - |

You do step 1. Since 2026-12-21 a review by a second AI (AGY) counts as my approval for specs, so step 3 runs by itself too. I can still read the questions and comment.

## Using it

### 1. Write the idea as an issue

Open a new issue with the `spec` label already applied by adding `?labels=spec` to your repository's new-issue link. It works from the GitHub phone app too.

![A new GitHub issue with the title field, the spec label and the Create button outlined](/img/guides/new-issue.png)

Three things are enough:

| Where | What to write | Example |
|---|---|---|
| Title | The thing you want, in one line | Guide: show tips for the conditions right now |
| First paragraph | Who needs it, when, and why | Just before going fishing I want tips that match the tide and weather now |
| Second paragraph | What to leave out this time | Making it a tab is not part of this |

Your design rules belong in the issue as decisions (mine: who the audience is, little text, one accent colour), so every agent builds against them.

One feature per issue. If you know the screen or file name, mention it; if not, don't worry, because the agent reads the code before it writes anything.

### 2. Wait a few minutes

The agent reads the repository and opens a pull request, ready for review (not a draft), titled `Spec for #<issue number>` with two files:

- **The spec**: the problem, the goal, numbered acceptance criteria, what is out of scope, the design, the risks.
- **The plan**: checkbox tasks, each small enough to build and verify in one sitting, with the test written first.

No code changes at this stage. Documents only.

### 3. Review and approve

A cross-review script runs every 30 minutes. It asks a second AI (AGY) to review open, ready pull requests. **An AGY approval counts as my approval** (my decision, 2026-12-21), and the script then merges the pull request. The body says so in one line: `AGY 리뷰 승인 = 대표 승인 (2026-12-21 결정). 승인되면 머지되어 승인된 계획이 됩니다.`

This covers specs, plans and normal agent pull requests only. A spec that needs money, an account, a live database migration, secrets or CI files, or a change to how SingTutor scores singing still opens as a draft, which the reviewer never sees, and waits for me. *(Added 2026-12-21: the skill files in AI Office and the trading bot keep a draft for a scoring change too; see the list of what was read below.)* Build pull requests of those kinds also wait for me.

If you want to look yourself, start with the **open questions**. These are the decisions the agent made for you because the issue didn't say. Then:

| If | Do this |
|---|---|
| It's right | Nothing to do: the reviewer's approval merges it (for a spec opened as a draft, press **Ready for review**) |
| Parts should change | Comment on the pull request: "use option B for question 3", "drop task 7" |
| It went the wrong way | Close the pull request, fix the issue text, remove the label and add it again |

Once the pull request is merged, the plan on your main development branch is the approved plan.

### 4. Let it build

Each build run takes the first unticked task from the approved plan, implements exactly that, ticks it, and opens a pull request. Small pull requests are the point: they are easy to review and easy to throw away.

If a task can't be done the way the plan says, the build agent doesn't improvise. It writes the reason at the bottom of the plan and stops, so you fix the plan and not a surprise in the code.

## Setting it up

The short version is below. For files and prompts you can copy, follow [Set up the spec pipeline yourself](/guides/setup).

You need a GitHub repository, a Claude plan that includes Claude Code cloud sessions, and the Claude GitHub App installed on the repository.

### A. Put the instructions in the repository

Create `.claude/skills/spec-from-issue/SKILL.md`. Cloud sessions load skills from the repository they clone, so the rules live next to the code and change through pull requests like everything else. The skill says, in plain steps:

1. Read the issue. Stop if it has no `spec` label or already has a spec pull request.
2. Read the project's rules and every file the change would touch before writing.
3. Check anything that depends on a library version against current documentation, and mark it verified or unverified.
4. Branch from the development branch as `spec/<number>-<slug>`.
5. Write the spec and the plan to fixed folders, with the open questions listed.
6. Write no feature code.
7. Open a pull request, ready for review (a draft only when it needs money, an account, a live database migration, secrets or CI files; in SingK, AI Office and the trading bot also a change to scoring), and comment on the issue with the link.
8. Never merge or approve the pull request itself.

### B. Create the cloud task

In Claude Code, run `/schedule` (or open the scheduled-tasks page on claude.ai) and create a task for the repository with a short prompt: find the issue that started this run, check the label, then follow the skill file exactly.

Add a **GitHub trigger**: event `issues.labeled`, filtered to the label `spec`.

Two things worth doing here:

- **Remove the connectors the task doesn't need.** A new task can start with every connector on your account attached, including email and banking ones. A spec writer needs none of them.
- **Keep the prompt self-contained.** The task starts with no memory of your conversations.

### C. Point your build agents at approved plans

Whatever runs your builds (another scheduled task, or a session you start yourself) gets one rule at the top of its instructions: *if an approved plan has an unticked task, do the first one and nothing else; tick it when it is verified.* Mine continues: then issues labelled "release prep" that need no owner decision, then the backlog; and if a change is user-visible, update the project's docs site in the same pull request.

### D. Make it easy to see

A list of spec requests with their stage (writing, waiting for you, merging, building, done) saves a lot of clicking between issues and pull requests. I built a small page for this that reads GitHub and has an approve button. A saved GitHub search for `label:spec` gets you most of the way.

## What I've checked and what I haven't

Steps 1 and 2 have run on a real request: the label started the cloud agent and it opened a draft pull request with a spec, a nine-task plan and six open questions in about six minutes. Step 3, my approval, had not happened yet: that pull request was still a draft. (Since 2026-12-21 an AGY review approves specs instead.) Step 4, build agents picking up an approved plan, is wired but had not completed a full plan when this page was written.

*Added 2026-12-21:* the new step 3 has not run on a real spec yet. No pull request titled `Spec for #...` has been opened in any of my repositories since the decision (GitHub search, 2026-12-21), so "the reviewer approves and the script merges" describes the rules as written, not something observed. What was read on 2026-12-21:

- The skill file `.claude/skills/spec-from-issue/SKILL.md` on the development branch of five repositories (Fishing Bucket, SingK, Tile Floor Designer, AI Office, the trading bot). Each opens the pull request without `--draft`, puts the `AGY 리뷰 승인 = 대표 승인` line in the body, and keeps a draft for money, an account, a live database migration, secrets or CI files. SingK, AI Office and the trading bot add scoring changes to that list; Fishing Bucket and Tile Floor Designer do not. TFT helper has no such skill file.
- The cross-review script, which is on my PC and not in any repository. It is scheduled every 30 minutes, lists only pull requests that are not drafts, and after an approval merges only when the checks pass and there are no conflicts. It also has a daily cap on reviews, so a spec can wait.
- Not checked: that build pull requests for money, accounts, live migrations, secrets or CI files "also wait for me". The skill files say this is set in AI Office's approval settings; those settings were not read.

*Corrected 2026-12-21:* step 1 in the table said of the scout's ideas "I still approve", and item 7 of the skill summary listed only "money, accounts or secrets" as the draft cases.

*Corrected 2026-12-15: this used to say steps 1 to 3 had run. Only steps 1 and 2 had.*
