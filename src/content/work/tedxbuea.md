---
title: TEDxBuea
summary: The website for the TEDx event I organise in Buea, with multi-step applications and a dashboard the team uses to review them.
role: Licensed organiser and developer
tags: ['community', 'web', 'content']
status: live
year: 2026
liveUrl: https://tedxbuea.com
cover: ../../assets/covers/tedxbuea.jpg
featured: false
order: 10
metrics: ['Theme: Who Writes the Script?', 'Speaker and volunteer applications in one dashboard', 'All site text in a single file']
---

## Problem

A volunteer-run event needs tickets, speaker nominations, volunteer applications, partners and announcements, all handled by people who have day jobs.

## Why it matters

The theme is "Who Writes the Script?", about power, pressure and being young in Buea. The application form is where someone decides whether that invitation includes them.

## My role

Licensed organiser, and the person who built the site. TEDxBuea is independently organised under licence from TED.

## Stack

Next.js, TypeScript and Tailwind, with a Neon Postgres database for applications. Tickets are sold on Reckot, a Cameroonian ticketing platform.

## Challenges

**A spam trap that caught real people.** Forms often hide a field that only bots fill in. Mine was called "website", and so was the question asking volunteers for a portfolio link. Anyone who shared one was silently treated as spam. Renaming the question fixed it. Every form is now saved to the database first, and a failed email can no longer lose an application.

**Reading applications fairly.** Long answers get a quiet check for signs of AI writing, such as text pasted in one go or phrases chatbots love. No detector can prove anything, so a high score only means "read this one closely and ask about it". It never rejects anyone.

**Handing it over.** Everything a visitor reads lives in one content file. Leave a value empty and the site hides that section, so it looks finished even while details are still being agreed.

## Screenshots

The cover shows the home page. The rest is live at [tedxbuea.com](https://tedxbuea.com).

## Architecture

The public pages read from the content file. Forms post to one endpoint that validates, saves, then sends the emails. The team signs in to a private dashboard to read applications and send decisions.

## Outcome

The site is live and taking applications, and tickets are sold through Reckot. Attendance figures will come after the event.

## Lessons learned

Never drop anything silently. A spam trap that keeps what it catches would have shown me that bug on the first day.
