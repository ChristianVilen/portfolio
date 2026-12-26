---
title: Swolemate
titleLine:
  em: 4.615
summary: A gym tracker for Apple Watch and iPhone. You log each set on the watch, so the phone can stay in the bag.
order: 2
platforms: [Apple Watch, iPhone]
status: Personal project
---

## The problem

During a workout, your hands shake, the screen is wet, and you have a few seconds of attention. That is a bad time to unlock a phone and type numbers into a form. But without a log, you have to guess the weight next time.

## What I built

The watch runs the whole workout. It shows the exercise, the target, and what you lifted last time. If you did what the plan says, one tap or a double tap of two fingers logs the set and starts the rest timer. It works with no phone near and syncs later.

The iPhone shows your history and progress. It also writes the data as plain files to your own iCloud Drive, where Claude can read them and suggest changes to the program. The app checks each suggestion and shows the old value next to the new one. Nothing changes until you tap Apply.

## One hard decision

The first version tapped your wrist to count the tempo of each repetition. It sounded useful, and it worked. Then I tested it on a real watch and removed it.

The countdown made it less clear what a tap on the wrist meant, and it got in the way of the Done button. Now Done is always one tap, and the watch taps you only when time is up. The rule for each new feature is the same. If you follow the plan, the app should ask for almost nothing.

## The result

I started Swolemate on 19 December 2026 and train with it myself. After each workout, the app asks what was annoying, and those notes decide what I fix next. In its first week it reached test build 22, with a live workout view on the iPhone, cardio on the watch, and progress charts.
