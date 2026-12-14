---
title: How the pieces fit together
slug: /guides/architecture
description: The architecture of a one-person, many-agent setup - where ideas enter, which agent does what, where it runs, and what has to be true before anything merges.
---

# How the pieces fit together

Everything meets in GitHub. Ideas go in as issues, every change comes out as a pull request, and nothing reaches a main branch without passing the same gate.

```mermaid
flowchart TB
  me(["Me<br/><small>ideas, approvals, decisions</small>"])

  subgraph gh["GitHub"]
    issue["Issue<br/><small>label: spec</small>"]
    specpr["Draft pull request<br/><small>spec + plan</small>"]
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
    review["Reviewer<br/><small>a different model</small>"]
    interactive["Claude Code session<br/><small>work I direct by hand</small>"]
  end

  me -- "writes" --> issue
  issue -- "label starts" --> specagent
  specagent -- "opens" --> specpr
  me -- "reads, approves" --> specpr
  specpr -- "merges into" --> plan
  office -- "runs" --> build
  plan -- "next unticked task" --> build
  build -- "opens" --> pr
  interactive -- "opens" --> pr
  review -- "reviews" --> pr
  pr -- "checks pass + approved" --> dev
  me -- "promotes" --> main
  dev --> main
```

## Who does what

| Part | Runs where | Job | Can it merge? |
|---|---|---|---|
| Spec agent | Claude cloud, started by a label on an issue | Reads the code, writes the spec and plan, opens a draft pull request | No |
| Build agents | My PC, started by AI Office on a schedule | Implement one task from an approved plan, in their own worktree | No |
| Interactive session | My PC, when I'm at the keyboard | Anything I direct by hand: investigations, one-off fixes, setup | No |
| Reviewer | My PC, every half hour | A different model reads each open pull request's diff and approves or asks for changes | Only when its conditions hold |
| Nightly audit | My PC, once a night | Re-checks recent agent work for claims with nothing behind them and opens fix pull requests | No |
| Me | Anywhere, phone included | Ideas, approvals, anything that costs money or can't be undone, promoting to main | Yes |

## The gate

A pull request merges only when all of these are true:

1. The automated checks pass.
2. A reviewer that is not the author approved it at the latest commit.
3. It has no conflicts.
4. It targets the development branch, not main.

Anything that deploys when merged is opened as a draft, so a person has to press the button.

:::note This site is an exception (added 2026-12-15)
The gate above is how the app repositories work. The repository behind this site has no development branch: its pull requests go straight to main and the site deploys on merge. Pull requests #1 to #8 were not drafts, ran no automated checks and had no reviewer approval before they merged. Since 2026-12-15 a pull request here has to pass a type check and a full site build, which also catches broken links.
:::

## Why it's shaped this way

- **Cloud for writing documents, PC for building.** The spec agent only needs the repository, so it can run anywhere and from my phone. Building needs installed dependencies, emulators and local services, which live on the PC.
- **Two models.** The model that wrote a change brings the same blind spots to reviewing it. A different model doesn't.
- **Plans as files.** A plan in the repository survives across sessions and across agents, and it gets reviewed like code.
- **One small task per run.** Small pull requests are easy to review and cheap to throw away.

Next: [how an idea becomes a feature](/guides/spec-pipeline), step by step.
