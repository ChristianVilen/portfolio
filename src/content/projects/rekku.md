---
title: Rekku
titleLine:
  em: 2.558
summary: An iPhone and iPad app that follows the coding agents that run on your Mac. You see which agent needs you, read its chat, and approve a command with a tap.
order: 4
platforms: [iPhone, iPad]
status: Early software, open source
links:
  code: https://github.com/ChristianVilen/rekku
---

## The problem

A coding agent can work alone for a long time and then stop to ask one question. If you are not at your desk, it waits. You need to see the question and answer it from the phone. But a phone that can approve commands on your Mac must also be safe.

## What I built

Rekku shows all your agents, with the ones that need you in yellow. You read the chat, allow or deny a command, or dictate the next prompt. The phone does the speech recognition. When you are away from the Mac, you get a push, and the lock screen shows how many agents wait.

The app is written in Swift and talks to a Go server on your own Mac through your private Tailscale network. There is no Rekku cloud service. The server checks both the owner's Tailscale login and a token for each device.

Small details matter here. When a new approval appears, its buttons ignore taps for half a second. A fast second tap can't approve a command that you haven't read.

## One hard decision

At first, my agents ran in a terminal on the Mac, and Rekku showed that terminal on the phone. After almost two weeks of work on it, I moved my agents to Chasm. There, each agent is a chat and has no terminal.

I could have supported both. Instead, I deleted the code for the terminal and rebuilt the app around the chat. The parts that did not depend on the terminal stayed, such as pairing, pushes, and dictation.

## The result

Rekku went from a design document to open source in two weeks in December 2026. The repository has the reason for each design decision and a security policy. It is early software, and you build it with your own Apple Developer account.
