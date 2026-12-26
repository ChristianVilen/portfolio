---
title: Motori
titleLine:
  em: 2.705
summary: A marketplace for motorcycles, riding gear, and parts in Finland, in Finnish and English.
order: 3
platforms: [Web]
status: Online and open source
links:
  site: https://motori.fi
  code: https://github.com/ChristianVilen/motori
---

## The problem

A motorcycle, a jacket, and an exhaust need different questions. A buyer wants the mileage of the first, the size of the second, and to know which bikes the third one fits. A general marketplace gives them all the same form. For the seller, a long form is a reason to stop.

## What I built

Motori has its own search and filters for motorcycles, gear, and parts, with a map, saved searches, and messages between buyers and sellers. The seller starts with the photos and fills in only the details that a buyer needs. A new seller confirms a code from an email and does not have to make an account first.

I also run it. The site is on a server at Hetzner behind Cloudflare, with encrypted database backups each night and automatic deploys that check the running version.

## One hard decision

Motori grew. It got motorcycle rentals with a booking calendar, user reviews, and a separate app for the owner's garage. All of them worked.

In December 2026 I removed them, together with their database tables. Motori is now only a marketplace for motorcycles, gear, and parts. On the same day, I added a listing form that takes about two minutes.

## The result

The first commit was on 12 April 2026, and the site was online 15 days later. It is in Finnish and English, and the code is open source.
