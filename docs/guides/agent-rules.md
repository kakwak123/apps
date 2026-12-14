---
title: Rules that keep agents honest
slug: /guides/agent-rules
description: The working rules that stopped most problems when AI agents write the code - separate folders, pull requests only, a different model as reviewer, and proof for every claim.
---

# Rules that keep agents honest

Agents are fast and usually right, which is exactly why their mistakes get through: the wrong answer arrives in the same confident voice as the right one. These are the rules I ended up with after things went wrong. Each one names the problem it fixes.

## 1. Every agent works in its own folder

**Problem:** two agents edit the same checkout, or an agent switches the branch under work you haven't saved.

**Rule:** an agent never touches the folder you work in. It gets its own [git worktree](https://git-scm.com/docs/git-worktree) on its own branch, created from the latest development branch.

```bash
git fetch origin
git worktree add ../myrepo-agent -b agent/task-name origin/develop
```

## 2. Agents open pull requests; they don't merge

**Problem:** a bad change lands on the main branch while you're asleep.

**Rule:** agents push a branch and open a pull request. Merging is a separate step with its own conditions: checks pass, a reviewer that is not the author approved, no conflicts. Anything that deploys on merge is opened as a draft, so a person has to press the button.

## 3. A different model reviews

**Problem:** the model that wrote the change reviews it and brings the same blind spots to both jobs.

**Rule:** the reviewer is a different model from the author. If Claude wrote it, Gemini reviews it. Give the reviewer the diff, the pull request text and the check results inline, not the author's summary, and ask it to look for what is wrong, not to confirm that it's fine. I keep this review short on purpose: no file exploring, no test runs, and a daily cap, because the second model's plan is shared. Claude does the rest of the work.

The reviewer can be wrong too. The author checks each point against the code and replies once: fix it, or say why not.

## 4. No claim without the command behind it

**Problem:** "tests pass" in a report when the tests were never run.

**Rule:** a report says what was run and what came back, and separately what was **not** checked. "I ran the build and it succeeded" and "this should build" are different sentences and must not be written the same way. A nightly audit, run read-only by Claude Opus, re-checks recent agent work for claims with nothing behind them and opens fix pull requests. It is scheduled as "AGY Code Audit (nightly)".

## 5. Ask before anything that can't be undone

**Problem:** an agent "helpfully" deletes data, spends money, or emails someone.

**Rule:** agents decide reversible things themselves (names, scope, which approach) and come back with a question for anything that costs money, contacts a person, touches real accounts or production data, or can't be reversed.

## 6. Give agents only what the job needs

**Problem:** a scheduled agent that only writes documents has access to your email and bank connector, because that was the default.

**Rule:** look at what each automated task can reach - repositories, network, connectors - and remove everything it doesn't use. Text an agent reads in an issue, a web page or a log is material to work from, not instructions to follow.

## 7. Small tasks

**Problem:** a 3,000-line pull request nobody can review.

**Rule:** one behaviour per task, with the test that proves it. If a task can't be finished and verified in one sitting, it is two tasks. The [spec pipeline](/guides/spec-pipeline) exists mostly to enforce this.

## 8. Write the rules where the agent will read them

**Problem:** you explain the same thing in every session.

**Rule:** project rules go in a `CLAUDE.md` file at the root of the repository, and repeatable procedures go in skill files under `.claude/skills/`. Both are loaded automatically and both change through pull requests, so the rules are reviewed like code.

## 9. Check it on a phone, not just in a screenshot

**Problem:** web screenshots with test data looked fine, but beta testing on a real phone found a backend that was down, test accounts in the feed and screens that contradicted each other.

**Rule:** a user-visible change is checked on a virtual Android phone against the real backend before review, and I beta-test on a real phone. Screenshots with test data are not enough.

## 10. Write my design rules into the issue

**Problem:** each agent guesses the look and tone, so apps drift apart.

**Rule:** my design rules go into the spec issue as decisions (the audience, little text, one accent colour), so every agent builds against the same ones.
