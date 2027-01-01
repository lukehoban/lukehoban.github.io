---
title: "When Agents Write the Code, the Hard Part Is Knowing What to Build"
date: 2027-01-01T09:00:00-08:00
description: "If agents can land more of the code, what should a team's velocity actually mean?"
tags: ["agents"]
draft: true
---

Suppose agents can land most of the code your team needs. What slows you down then?

I think it's mostly deciding what to build. Writing the code used to take long enough that product questions could be worked out while it was being written. When an implementation shows up the same afternoon you ask for it, those questions are suddenly first in line. Which problem is worth solving? What's the smallest version that would teach us something? Which metric would tell us it worked? A team without good answers can be stuck even with more engineering capacity than it has ever had.

> **[Luke: add an example here.]** A time the code was ready, or nearly free, and the team was still stuck on direction, an experiment or a metric. A side project would work if work examples are too specific.

That changes what I'd want "velocity" to mean. Merged pull requests and lines of code were always rough proxies, and they get worse when agents can produce as many of either as you like. I'd rather look at how long it takes to go from an idea to a change in front of users, and then to knowing whether the idea was any good. Small changes help a lot with that. They can be reviewed properly, shipped on their own, and backed out if they turn out to be wrong. A huge agent-written change that sits in review for a week hasn't made anyone faster.

The other half is ambition. If building gets much cheaper, one option is to work through the same roadmap sooner. The more interesting one is to go back to the ideas that were never worth the engineering time and ask which of them are worth trying now.

> **[Luke: how do you want to end this?]** One idea you've picked back up because agents made it cheap enough would make a good last line.
