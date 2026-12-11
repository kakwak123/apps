---
title: Every way I build, start to finish
slug: /guides/build-methods
description: Six ways of building with AI agents, each shown from the first step to the merged change, with screenshots - by hand in Claude Code, plan-first, label-triggered specs in the cloud, scheduled teams, many agents at once, and the review gate they all end at.
---

# Every way I build, start to finish

There isn't one workflow. There are six, and which one I use depends on how well I know what I want and whether I'm at the keyboard. They all end at the same place: a pull request that a different model reviews before it merges.

## Which one, when

| # | Method | Use it when | You do | Runs on |
|---|---|---|---|---|
| 1 | [By hand in Claude Code](#1-by-hand-in-claude-code) | You're exploring, fixing one thing, or setting something up | Direct every step | Your computer |
| 2 | [Plan first, then build](#2-plan-first-then-build) | The change touches several files and you want to agree on the approach | Approve a plan, then watch | Your computer |
| 3 | [Spec from an issue](#3-spec-from-an-issue-in-the-cloud) | You have an idea and no time, or only your phone | Write an issue, approve a draft | Claude cloud |
| 4 | [Scheduled teams](#4-scheduled-teams-in-ai-office) | There's an approved plan or a backlog to work through | Nothing until the inbox asks | Your computer |
| 5 | [Many agents at once](#5-many-agents-at-once) | The same job across many repositories or many angles | Set the rules once, read the report | Your computer |
| 6 | [The review gate](#6-the-review-gate-every-method-ends-here) | Always | Decide what the reviewer couldn't | GitHub |

---

## 1. By hand in Claude Code

The starting point, and still what I use most. You open a terminal in the repository and talk.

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

**Start to finish**

1. Write a GitHub issue and add the `spec` label. From a phone is fine.

   ![A new GitHub issue with the title field, the spec label and the Create button outlined](/img/guides/new-issue.png)

2. The label fires a scheduled task in Claude's cloud. The task is just a saved prompt, a repository and a trigger.

   ![A cloud scheduled task: its GitHub trigger on a labelled issue, its repository and model, and one run in its history](/img/guides/cloud-task.png)

3. The run is an ordinary cloud session you can open and read. This one read the code, found that part of the feature already existed, wrote the two documents and opened the pull request.

   ![The cloud session's own summary: it opened a draft pull request with a spec and a nine-task plan and wrote no feature code](/img/guides/cloud-session.png)

4. You get a draft pull request with the spec, the plan and a list of open questions. You read it and press **Ready for review**, or comment with what to change.
5. Once it merges, the plan is approved, and method 4 builds it.

**A real run:** label added at 3:00 pm, draft pull request open at 3:06 pm, with ten acceptance criteria, nine tasks and six open questions. No code changed.

---

## 4. Scheduled teams in AI Office

[AI Office](/ai-office) runs a team of agents per project on a schedule. Each team has one standing instruction.

**Start to finish**

1. Give a team its instruction once. Mine starts with: *if an approved plan has an unticked task, do the first one and nothing else.*

   ![A team's standing instruction in AI Office, telling it to take the first unfinished task from an approved plan](/img/guides/ai-office-team-prompt.png)

2. On each run, the team lead plans the one task, a builder implements it in the team's own worktree, and the checks run.
3. The system commits, pushes a branch and opens a pull request into the development branch.
4. A reviewer from a different model reviews it once; the lead answers once; it merges if the gate passes.
5. Anything that needs a person lands in an inbox: a merge GitHub refused, or a kind of change I've said I want to approve.

For one-off goals there's a mission box: one sentence in, and it plans, researches, designs, builds and checks without asking.

![The mission panel in AI Office with one finished mission marked as passing QA](/img/guides/ai-office-mission.png)

To see where every feature request is, the spec board lists them with their stage and an approve button.

![The spec board: one request with its stage, links to the spec, plan and pull request, and an approve button](/img/guides/ai-office-board.png)

**Where it stops working:** the computer has to be on, and a daily spending limit pauses automatic runs when it's reached.

---

## 5. Many agents at once

For the same job across many repositories, one agent per repository runs in parallel under one script that fixes the rules.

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

![A list of merged pull requests in one repository, each labelled as directed by the owner](/img/guides/pr-list.png)

**Start to finish**

1. A job runs every half hour and looks at open pull requests.
2. The reviewer is always a different model from the author. It reads the diff, not the author's summary.
3. If it asks for changes, the author gets one round to fix or to explain why not.
4. It merges only when: checks pass, the reviewer approved at the latest commit, there are no conflicts, and the target is the development branch.
5. Once a night, a separate audit re-checks recent work for claims with nothing behind them and opens fix pull requests.
6. Promoting the development branch to main is mine to do.

The longer list of rules, with the problem each one fixes, is in [Rules that keep agents honest](/guides/agent-rules).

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
