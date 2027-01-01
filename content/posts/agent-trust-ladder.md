---
title: "A Trust Ladder for Agents"
date: 2027-01-01T09:00:00-08:00
description: "How much should an agent do on its own? It depends on who approves, who can see, and how easily you can undo it."
tags: ["agents"]
draft: true
---

How much should you let an agent do without asking? It's tempting to answer with one setting for the whole agent, somewhere between "ask me about everything" and "go for it". I find it more useful to think of a ladder, and to ask which rung each kind of action belongs on:

| What the agent does | What makes that okay |
| --- | --- |
| Suggests a change, and a person makes it | **Approval**: nothing happens without you |
| Makes the change after a person says yes | **Approval**, for that specific action |
| Makes the change, and a person can see it | **Visibility**: you can find out what happened and why |
| Makes the change with nobody watching | **Reversibility**: you can put it back, plus a record for when you do look |

Take an agent that wants to change its own environment config, say to get access to another network host. That change affects what the agent can do next, so I'd keep it low on the ladder, with explicit human approval every time. Now take an agent merging its own pull request while nobody is supervising. The change is out in the open and there's a commit to revert, so a higher rung can be reasonable. It's still a different appetite for risk, though, and I'd expect individuals and small teams to get comfortable with it well before more cautious organizations do.

> **[Luke: where are you on this ladder?]** What do you let agents do unsupervised in your own repos, and what do you still approve by hand? Also check that the point about small teams matches what you've seen.

What moves an action up the ladder? A better model helps, but I think easy undo matters more. If reverting a bad change is one click, I can afford to let an agent be wrong sometimes. If the change deletes data or sends an email, there's no revert, and I want to be asked first however good the agent is. So if you want to give agents more autonomy, a good place to start might be making more of your system easy to undo.
