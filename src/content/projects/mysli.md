---
title: Mysli
summary: A macOS menu bar app for AI meeting notes with local transcription and hold-to-talk dictation, with a launcher, screenshots, clipboard history, window tiling, and Keep Awake.
order: 1
platforms: [macOS]
status: Free and open source
links:
  site: https://getmysli.app
  code: https://github.com/ChristianVilen/mysli
---

## The problem

It is hard to take part in a meeting and write good notes at the same time. An AI tool can draft the notes, but you should know where the audio goes, and you should read the summary before anything is saved.

## What I built

Mysli records a call and transcribes it on the Mac using Whisper, while removing speaker echo from the microphone track. The audio stays on your machine. The AI tool you choose writes the summary using your own Markdown notes as context, and nothing is written to those notes until you approve it.

You can also hold a key and dictate into any app. The other tools in the same menu bar app are a launcher, screenshots, clipboard history, window tiling, and Keep Awake. Mysli is written in Swift for macOS 26 and later.

## The result

Mysli started in February 2026 as a small screenshot tool called Ku-Ka and has had more than 70 public releases since then. You can install it from the website or with Homebrew, and it updates itself.
