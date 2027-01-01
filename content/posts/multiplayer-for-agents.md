---
title: "Multiplayer for Agents Already Exists: It's Issues and PRs"
date: 2027-01-01T09:00:00-08:00
description: "Agents don't need a new kind of collaborative editor to work with us. They can use the one place we already work together."
tags: ["agents"]
draft: true
---

What should "multiplayer" look like for agents? One picture is a new kind of collaborative editor, with several people and several agents all typing into the same session. That could be fun, but I think the most important version is already here, and it's fairly ordinary: issues, pull requests, reviews, discussions and CI.

> **[Luke: confirm the thesis, and decide on a disclosure.]** Is "the most important version" as strong as you want to go? Since you work on Copilot agents at GitHub, you may want to say so here in your own words.

These are the tools that people who aren't in the same room, or even awake at the same time, already use to build software together. An issue says what someone wants. A pull request proposes a change, CI checks it, and a review argues about it. None of those steps cares much whether a person or an agent is on the other end. An agent can pick up an issue, open a pull request, read the failing check, push a fix and answer a review comment. Another agent can do the reviewing. It's the same collaboration we already had, at AI speed.

> **[Luke: add an example here.]** A public issue or pull request where people and agents passed work back and forth would show this better than my description does.

What I like most is that the work stays where everyone can see it. If an agent does something in a private chat session, the reasoning is easily lost to everyone else. If it happens in a pull request, a teammate can see what was tried, step in halfway through, or hand it to a different agent. Six months later you can still find out who asked for the change, who approved it and which checks passed. There's surely room for better live collaboration with agents too, but I'd start from the shared record we already have.
