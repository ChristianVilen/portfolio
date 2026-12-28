---
title: Motori
summary: A marketplace for motorcycles, riding gear, and parts in Finland, in Finnish and English.
order: 3
platforms: [Web]
status: Online and open source
links:
  site: https://motori.fi
  code: https://github.com/ChristianVilen/motori
---

## The problem

Buying a motorcycle means checking mileage. Buying a jacket means checking size. Buying an exhaust means checking which bikes it fits. General marketplaces force all three through the same generic form, and long forms make sellers give up.

## What I built

On Motori, motorcycles, gear, and parts each have their own search and filters, along with a map, saved searches, and buyer-seller messages. Sellers add photos first and fill in only what matters for that category. New sellers enter a code sent by email instead of creating an account up front.

The app is built with React 19, TanStack Start, and Postgres on a Hetzner server behind Cloudflare. The database gets an encrypted backup every night, and each automatic deploy verifies the running version.

## The result

The first commit was on 12 April 2026, and the site went online 15 days later.
