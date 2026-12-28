---
title: Swolemate
summary: A gym tracker for Apple Watch and iPhone. You log each set on the watch while a rest timer runs between sets.
order: 2
platforms: [Apple Watch, iPhone]
status: Personal project
---

## The problem

Mid-workout is a bad time to unlock a phone and type numbers into a form with wet or tired hands. Without logging the set, you end up guessing the weight next time.

## What I built

The whole workout runs on Apple Watch. It shows the exercise, the target, and what you lifted last time. If you complete the set as planned, one tap or a double tap logs it and starts the rest timer. The watch works without the phone and syncs later.

The iPhone app shows your live workout, history, and progress, and saves your logs as plain files in your own iCloud Drive. Claude can read those files and suggest program updates. Swolemate validates each suggestion and displays the old value next to the new one, and nothing changes until you tap Apply.

## The result

I started Swolemate in December 2026 and train with it myself. After each workout, the app asks what was annoying so I can decide what to fix next. In its first week it reached test build 22, adding a live workout view on iPhone, cardio on the watch, and progress charts. The code is not public yet.
