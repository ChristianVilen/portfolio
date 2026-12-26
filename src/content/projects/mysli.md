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

It is hard to take good notes and take part in a meeting at the same time. An AI tool can write the notes, but then you have to trust it with the call. You need to know where the audio goes, who said what, and what the tool writes into your own notes.

## What I built

Mysli records a call and transcribes it on the Mac. The audio stays there. The AI tool that you choose writes the summary, with context from your own Markdown notes. You see the page before Mysli saves it to those notes.

You can also hold a key and dictate into any app. The rest of the bowl is small tools that I want on every Mac, such as screenshots, clipboard history, and window tiling.

The app is written in Swift. It uses Whisper for speech recognition and removes the echo of the speakers from the microphone recording.

## One hard decision

Mysli knows whose Mac it runs on, so it would be easy to put your name on everything that the microphone hears. I decided against it. In a meeting room, one Mac is often the microphone for everybody, so that voice can be anyone.

Mysli writes "Me" or a room label. For people on a Teams call, it uses a name only when there is enough evidence. An action item without a clear owner says "Unclear". A gap in the notes is easier to fix than a promise with the wrong name on it.

## The result

Mysli started in February 2026 as a small screenshot tool called Ku-Ka. Since then it has had more than 70 public releases. It is free and open source, and the app updates itself. You can install it from the website or with Homebrew.
