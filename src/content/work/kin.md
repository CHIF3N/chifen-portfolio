---
title: Kin website
summary: The public site for Kin, a menstrual cycle companion made in Buea. It explains consent by letting visitors try it.
role: Website developer
tags: ['health-tech', 'web', 'client work']
status: live
year: 2026
liveUrl: https://kin-site-five.vercel.app
cover: ../../assets/covers/kin.jpg
featured: false
order: 12
note: I built the website. Kin itself was founded by Emmanuel A. Sam and is in early access.
metrics: ['Every page in English and French', 'No trackers', 'Works offline after one visit']
---

## Problem

Kin lets a person track their cycle and, only if they choose, share a little of it with someone who cares about them. "Only if they choose" is the whole product, and it is hard to believe from a paragraph.

## Why it matters

Cycle data is about as private as data gets. A site asking for that trust has to earn it before the sign-up button.

## My role

Website developer. The product and the story belong to its founder, Emmanuel A. Sam. My part was the public site.

## Stack

Astro with static output, in English and French, with a small service worker for offline reading.

## Challenges

**Showing consent.** Visitors pick a person, switch things on and off, and watch the exact WhatsApp message that person would receive. Nothing they do is stored or sent.

**Showing offline.** A second demo turns the network off, lets you log an entry, then turns it back on so you can watch it sync.

**Saying what is not ready.** A "what's live" page separates features that work today from ones still in development.

## Screenshots

The cover shows the home page. The site is live at [kin-site-five.vercel.app](https://kin-site-five.vercel.app).

## Architecture

Each page exists twice, once per language, as a thin wrapper around one shared view. A layout change cannot reach English and miss French. Contact details, links and feature status sit in one config file.

## Outcome

Live, with Kin in early access. Sign-up figures belong to Kin, so they are not here.

## Lessons learned

A toggle you can press explains permission better than any privacy paragraph I could write.
