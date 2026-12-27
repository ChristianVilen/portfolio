---
title: Mysli
titleLine:
  em: 2.162
  # The place of the y.
  tails: { start: 0.88, end: 1.2 }
summary: A macOS menu bar app for AI meeting notes and hold-to-talk dictation, with a launcher, screenshots, clipboard history, window tiling, and Keep Awake.
order: 1
platforms: [macOS]
status: Free and open source
links:
  site: https://getmysli.app
  code: https://github.com/ChristianVilen/mysli
---

## The problem

It's hard to take part in a meeting and write good notes at the same time. An AI tool can write them for you. But you should know where the audio goes, and you should see the notes before they are saved.

## What I built

Mysli records a call and transcribes it on the Mac. The audio stays there. Then the AI tool you choose writes a summary, with your own Markdown notes as context. You read it before Mysli saves it.

You can also hold a key and dictate into any app. The other tools are a launcher, screenshots, clipboard history, window tiling, and Keep Awake.

Mysli is written in Swift and uses Whisper for speech recognition. It also removes the echo of the speakers from the microphone recording.

## The result

Mysli started in February 2026 as a small screenshot tool called Ku-Ka. It has had more than 70 public releases since then. You can install it from the website or with Homebrew, and it updates itself.
