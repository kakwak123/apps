---
title: From idea to shipped feature
slug: /guides/spec-pipeline
description: A label on a GitHub issue starts a cloud agent that writes a spec and a plan as a draft pull request. You approve it, and build agents implement it task by task.
---

# From idea to shipped feature

The usual way to use a coding agent is to describe a feature and let it write code. The trouble is that you only find out it misunderstood after the code exists. This pipeline moves the check to the front: the agent writes a **spec** and a **plan** first, you approve them, and only then does anything get built.

| Step | What happens | Who does it |
|---|---|---|
| 1. Idea | Write a GitHub issue and add the `spec` label (the weekly scout can file up to two a week; I still approve) | You |
| 2. Spec and plan | A cloud agent reads the code and opens a draft pull request with two documents | Agent |
| 3. Approval | Read it, answer its questions, mark it ready | You |
| 4. Build | Agents implement the plan one small task at a time, each as its own pull request | Agent |
| 5. Done | Every task in the plan is ticked | - |

You do steps 1 and 3. Everything else runs by itself.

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

The agent reads the repository and opens a draft pull request titled `Spec for #<issue number>` with two files:

- **The spec**: the problem, the goal, numbered acceptance criteria, what is out of scope, the design, the risks.
- **The plan**: checkbox tasks, each small enough to build and verify in one sitting, with the test written first.

No code changes at this stage. Documents only.

### 3. Read and approve

Start with the **open questions**. These are the decisions the agent made for you because the issue didn't say. Then:

| If | Do this |
|---|---|
| It's right | Press **Ready for review**. That is your approval |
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
7. Open a draft pull request and comment on the issue with the link.
8. Never merge, approve or mark the pull request ready.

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

Steps 1 and 2 have run on a real request: the label started the cloud agent and it opened a draft pull request with a spec, a nine-task plan and six open questions in about six minutes. Step 3, my approval, has not happened yet: that pull request is still a draft. Step 4, build agents picking up an approved plan, is wired but had not completed a full plan when this page was written.

*Corrected 2026-12-15: this used to say steps 1 to 3 had run. Only steps 1 and 2 had.*
