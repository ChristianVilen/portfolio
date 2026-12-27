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

A coding agent can work alone for a long time and then stop to ask one question. If you are not at your desk, it waits. You should be able to answer from your phone, but nobody else should be able to approve commands on your Mac.

## What I built

Rekku shows all your agents and marks the ones that need you in yellow. You can read the chat, allow or deny a command, or dictate the next prompt. The speech recognition runs on the phone. When you are away from the Mac, you get a push, and the lock screen shows how many agents are waiting.

The app is written in Swift and talks to a Go server on your own Mac through your private Tailscale network. There is no Rekku cloud service. The server checks the owner's Tailscale login and a token for each device.

When a new approval appears, its buttons ignore taps for half a second, so a fast second tap can't approve a command that you haven't read.

## The result

I went from a design document to an open source app in two weeks, in December 2026. The repository explains the design decisions and has a security policy. For now, you build the app yourself with your own Apple Developer account.
