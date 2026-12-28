---
title: Rekku
summary: An iPhone and iPad app that follows coding agents running on your Mac. See which agent needs you, read its chat, and approve a command with a tap.
order: 4
platforms: [iPhone, iPad]
status: Early software, open source
links:
  code: https://github.com/ChristianVilen/rekku
---

## The problem

A coding agent can work alone for a long time and then pause to ask one question. Away from your desk, it sits idle. You want to answer from your phone without exposing command approval on your Mac to the public internet.

## What I built

Rekku is an unofficial companion to Chasm. It lists your agents and highlights the ones waiting on you in yellow. You can read the chat, allow or deny a command, or dictate the next prompt using on-device speech recognition. When you are away from the Mac, a push arrives and the lock screen shows how many agents are waiting.

The app is written in Swift and connects to a Go server on your Mac over your private Tailscale network. There is no Rekku cloud service. The server checks the owner’s Tailscale login and a per-device token. When a new approval appears, its buttons ignore taps for half a second so a fast second tap cannot approve an unread command.

## The result

I went from a design document to an open-source app in two weeks in December 2026. The repository documents the design decisions and includes a security policy. For now, you build the app with your own Apple Developer account.
