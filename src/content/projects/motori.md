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

If you buy a motorcycle, you want to know the mileage. If you buy a jacket, you need the size. If you buy an exhaust, you need to know which bikes it fits. A general marketplace has the same form for all three. And if the form is too long, the seller gives up.

## What I built

On Motori, motorcycles, gear, and parts have their own search and filters. There is also a map, saved searches, and messages between buyers and sellers. To sell something, you add the photos first and then fill in only what a buyer needs to know. New sellers confirm a code from an email and don't have to make an account first.

I also run the site. It is on a Hetzner server behind Cloudflare. The database gets an encrypted backup every night, and each automatic deploy checks which version is running.

## The result

The first commit was on 12 April 2026, and the site was online 15 days later.
